import { useSSO } from '@clerk/expo';
import { Link, router, type Href } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SymbolView } from 'expo-symbols';
import medium from 'expo-symbols/androidWeights/medium';
import { usePostHog } from 'posthog-react-native';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Image } from '@/components/image';
import { images } from '@/constants/images';
import { getAuthErrorMessage } from '@/lib/clerk';
import { colors } from '@/theme';

const SOCIAL_PROVIDERS = [
  { name: 'Google', icon: images.google, strategy: 'oauth_google' },
  { name: 'Facebook', icon: images.facebook, strategy: 'oauth_facebook' },
  { name: 'Apple', icon: images.apple, strategy: 'oauth_apple' },
] as const;

type SocialStrategy = (typeof SOCIAL_PROVIDERS)[number]['strategy'];

export type AuthFormValues = {
  email: string;
  password: string;
};

type AuthScreenProps = {
  title: string;
  subtitle: string;
  submitLabel: string;
  showPassword?: boolean;
  switchPrompt: string;
  switchLabel: string;
  switchHref: Href;
  /** Starts the Clerk flow. Returns the error to show, or null when it worked. */
  onSubmit: (values: AuthFormValues) => Promise<string | null>;
};

/** Shared layout of the Sign Up and Sign In screens. */
export function AuthScreen({
  title,
  subtitle,
  submitLabel,
  showPassword = false,
  switchPrompt,
  switchLabel,
  switchHref,
  onSubmit,
}: AuthScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const { startSSOFlow } = useSSO();
  const posthog = usePostHog();

  function handleBack() {
    // There is nothing to go back to when the screen was opened from a deep link.
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/onboarding');
    }
  }

  async function handleSubmit() {
    setIsSubmitting(true);
    setErrorMessage(null);
    setErrorMessage(await onSubmit({ email: email.trim(), password }));
    setIsSubmitting(false);
  }

  async function handleSocialSignIn(strategy: SocialStrategy) {
    setIsSubmitting(true);
    setErrorMessage(null);
    try {
      const { createdSessionId, setActive, signUp } = await startSSOFlow({ strategy });
      if (createdSessionId && setActive) {
        // The root layout opens the home screen once the session is active.
        await setActive({ session: createdSessionId });
        posthog?.capture('social_sign_in_completed', { strategy });
      } else if (signUp?.status === 'missing_requirements') {
        setErrorMessage('Akunmu memerlukan data tambahan sebelum kamu dapat melanjutkan.');
      }
      // Otherwise the user closed the browser, which is not an error.
    } catch (error) {
      setErrorMessage(getAuthErrorMessage(error));
    }
    setIsSubmitting(false);
  }

  return (
    // SafeAreaView does not support className.
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar style="dark" />

      <KeyboardAvoidingView behavior="padding" className="flex-1">
        <ScrollView
          contentContainerClassName="w-full max-w-[480px] grow self-center px-6 pb-6"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Kembali"
            className="-ml-4 mt-3 size-11 items-center justify-center active:opacity-60"
            onPress={handleBack}
          >
            <SymbolView
              name={{ ios: 'chevron.left', android: 'arrow_back_ios_new', web: 'arrow_back_ios_new' }}
              size={20}
              weight={{ ios: 'semibold', android: medium }}
              tintColor={colors.textPrimary}
            />
          </Pressable>

          <Text className="h2 mt-6 text-text-primary">{title}</Text>
          <Text className="body-large mt-3 text-text-secondary">{subtitle}</Text>

          {/* The mascot file has transparent padding, so this window crops it at the desk line. */}
          <View className="mt-6 h-30 w-48 self-center overflow-hidden">
            <Image source={images.mascotAuth} className="absolute -left-1 -top-9 size-48" />
            <Image source={images.sparkle} className="absolute left-1 top-5 size-3.5" tintColor="#F9A72B" />
            <Image source={images.sparkle} className="absolute right-1 top-6 size-3.5" tintColor="#6FA8FF" />
            <Image source={images.sparkle} className="absolute right-0.5 top-15 size-3.5" tintColor="#FFD35C" />
          </View>

          <View className="outline-card h-20 justify-center px-4">
            <Text className="body-small text-text-secondary">Email</Text>
            <TextInput
              accessibilityLabel="Email"
              autoCapitalize="none"
              autoComplete="email"
              autoCorrect={false}
              keyboardType="email-address"
              onChangeText={setEmail}
              placeholder="alex@gmail.com"
              placeholderTextColor={colors.textSecondary}
              className="auth-input"
              textContentType="emailAddress"
              value={email}
            />
          </View>

          {showPassword && (
            <View className="outline-card mt-4 h-20 flex-row items-center pl-4 pr-1">
              <View className="flex-1">
                <Text className="body-small text-text-secondary">Kata sandi</Text>
                <TextInput
                  accessibilityLabel="Kata sandi"
                  autoCapitalize="none"
                  autoComplete="new-password"
                  autoCorrect={false}
                  onChangeText={setPassword}
                  placeholder="•••••••••"
                  placeholderTextColor={colors.textSecondary}
                  secureTextEntry={!isPasswordVisible}
                  className="auth-input"
                  textContentType="newPassword"
                  value={password}
                />
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={isPasswordVisible ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                className="size-11 items-center justify-center active:opacity-60"
                onPress={() => setIsPasswordVisible(!isPasswordVisible)}
              >
                <SymbolView
                  name={
                    isPasswordVisible
                      ? { ios: 'eye.slash', android: 'visibility_off', web: 'visibility_off' }
                      : { ios: 'eye', android: 'visibility', web: 'visibility' }
                  }
                  size={24}
                  tintColor={colors.textSecondary}
                />
              </Pressable>
            </View>
          )}

          {errorMessage && (
            <Text accessibilityRole="alert" className="body-small mt-3 text-error">
              {errorMessage}
            </Text>
          )}

          {/* Clerk shows its bot check here on web. It stays empty on iOS and Android. */}
          <View nativeID="clerk-captcha" />

          <Pressable
            accessibilityRole="button"
            disabled={isSubmitting}
            className="mt-5 h-15 items-center justify-center rounded-2xl bg-lingua-deep-purple bg-button-gradient active:opacity-85"
            onPress={handleSubmit}
          >
            <Text className="font-poppins-medium text-lg text-white">{submitLabel}</Text>
          </Pressable>

          <View className="h-15 flex-row items-center gap-4 pt-3">
            <View className="h-px flex-1 bg-border" />
            <Text className="body-large text-text-secondary">atau lanjutkan dengan</Text>
            <View className="h-px flex-1 bg-border" />
          </View>

          <View className="gap-2">
            {SOCIAL_PROVIDERS.map(({ name, icon, strategy }) => (
              <Pressable
                key={name}
                accessibilityRole="button"
                disabled={isSubmitting}
                className="outline-card h-14 flex-row items-center pl-10 active:bg-surface"
                onPress={() => handleSocialSignIn(strategy)}
              >
                <Image source={icon} className="size-6.5" contentFit="contain" />
                <Text className="body-large ml-8 text-text-primary">
                  Lanjutkan dengan {name}
                </Text>
              </Pressable>
            ))}
          </View>

          <View className="mt-auto flex-row flex-wrap items-center justify-center pt-6">
            <Text className="body-large text-text-secondary">{switchPrompt} </Text>
            <Link
              replace
              href={switchHref}
              className="py-2.5 h4 text-lingua-deep-purple"
            >
              {switchLabel}
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
