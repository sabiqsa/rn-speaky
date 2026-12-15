import '../global.css';

import { ClerkProvider, useAuth } from '@clerk/expo';
import { tokenCache } from '@clerk/expo/token-cache';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';

import { useLanguageStore } from '@/store/language-store';
import { fontAssets } from '@/theme';

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY;

if (!publishableKey) {
  throw new Error('Add EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY to the .env file');
}

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  return (
    <ClerkProvider publishableKey={publishableKey!} tokenCache={tokenCache}>
      <RootNavigator />
    </ClerkProvider>
  );
}

function RootNavigator() {
  // Native builds embed these fonts through app.json; this covers web and Expo Go.
  const [fontsLoaded, fontError] = useFonts(fontAssets);
  const { isLoaded: isAuthLoaded, isSignedIn } = useAuth();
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
