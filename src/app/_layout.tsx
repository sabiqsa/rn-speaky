import '../global.css';

import { ClerkProvider, useAuth, useUser } from '@clerk/expo';
import { tokenCache } from '@clerk/expo/token-cache';
import { useFonts } from 'expo-font';
import { Stack, usePathname } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { PostHogProvider } from 'posthog-react-native';
import { useEffect, useRef, useState } from 'react';

import { posthog } from '@/lib/posthog';
import { disconnectStream } from '@/lib/stream';
import { useLanguageStore } from '@/store/language-store';
import { fontAssets } from '@/theme';

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY;

if (!publishableKey) {
  throw new Error('Add EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY to the .env file');
}

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const pathname = usePathname();
  const previousPathname = useRef<string | undefined>(undefined);

  // Manual screen tracking for Expo Router, without raw route params that could contain PII.
  useEffect(() => {
    if (previousPathname.current !== pathname) {
      posthog?.screen(pathname, {
        previous_screen: previousPathname.current ?? null,
      });
      previousPathname.current = pathname;
    }
  }, [pathname]);

  const appTree = (
    <ClerkProvider publishableKey={publishableKey!} tokenCache={tokenCache}>
      <RootNavigator />
    </ClerkProvider>
  );

  return posthog ? (
    <PostHogProvider client={posthog} autocapture={{ captureScreens: false, captureTouches: true }}>
      {appTree}
    </PostHogProvider>
  ) : (
    appTree
  );
}

function RootNavigator() {
  // Native builds embed these fonts through app.json; this covers web and Expo Go.
  const [fontsLoaded, fontError] = useFonts(fontAssets);
  const { isLoaded: isAuthLoaded, isSignedIn, userId } = useAuth();
  const { user } = useUser();
  const identifiedUserId = useRef<string | null>(null);
  const [isLanguageLoaded, setIsLanguageLoaded] = useState(false);
  const hasLanguage = useLanguageStore((state) => state.selectedLanguage !== null);

  // Waiting for Clerk and the saved language avoids a flash of the wrong screen.
  const isReady = (fontsLoaded || fontError !== null) && isAuthLoaded && isLanguageLoaded;

  useEffect(() => {
    // This also finishes when reading fails. The user then picks a language again.
    async function loadLanguage() {
      await useLanguageStore.persist.rehydrate();
      setIsLanguageLoaded(true);
    }
    loadLanguage();
  }, []);

  // Identify with the stable Clerk user id once the user is known (sign-in, sign-up or restored session),
  // and reset on sign-out so the next user starts clean. PII goes on the person, never on events.
  useEffect(() => {
    if (!isAuthLoaded || !posthog) {
      return;
    }
    if (isSignedIn && userId) {
      if (identifiedUserId.current !== userId) {
        posthog.identify(userId);
        posthog.logger.info('user session started');
        identifiedUserId.current = userId;
      }
    } else if (identifiedUserId.current !== null) {
      posthog.logger.info('user session ended');
      posthog.reset();
      identifiedUserId.current = null;
    }
  }, [isAuthLoaded, isSignedIn, userId]);

  // Person properties arrive when Clerk's user object loads, so they are set separately from identify.
  const primaryEmail = user?.primaryEmailAddress?.emailAddress;
  const fullName = user?.fullName;
  useEffect(() => {
    if (!posthog || !userId || user?.id !== userId) {
      return;
    }
    const properties: Record<string, string> = {};
    if (primaryEmail) {
      properties.email = primaryEmail;
    }
    if (fullName) {
      properties.name = fullName;
    }
    if (Object.keys(properties).length > 0) {
      posthog.identify(userId, properties);
    }
  }, [userId, user?.id, primaryEmail, fullName]);

  // The next user must not reuse the Stream connection of the previous one.
  useEffect(() => {
    if (isAuthLoaded && !isSignedIn) {
      disconnectStream().catch((error) => console.warn('Could not disconnect from Stream', error));
    }
  }, [isAuthLoaded, isSignedIn]);

  useEffect(() => {
    if (isReady) {
      SplashScreen.hideAsync();
    }
  }, [isReady]);

  if (!isReady) {
    return null;
  }

  // When the user signs in or out, or the language changes, the router leaves the screens that are no longer allowed.
  return (
    <Stack>
      <Stack.Protected guard={isSignedIn} redirectTo="onboarding">
        <Stack.Protected guard={hasLanguage} redirectTo="language-selection">
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        </Stack.Protected>
        <Stack.Screen name="language-selection" options={{ headerShown: false }} />
      </Stack.Protected>
      <Stack.Protected guard={!isSignedIn} redirectTo="(tabs)">
        <Stack.Screen name="onboarding" options={{ headerShown: false }} />
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  );
}
