import { useSignIn, useSignUp } from '@clerk/expo';
import { router, useLocalSearchParams } from 'expo-router';
import { usePostHog } from 'posthog-react-native';
import { useState } from 'react';
import { KeyboardAvoidingView, Pressable, Text, TextInput, View } from 'react-native';

import { GENERIC_AUTH_ERROR, getAuthErrorMessage } from '@/lib/clerk';

const CODE_LENGTH = 6;

export default function VerifyCode() {
  const { email, mode } = useLocalSearchParams<{ email?: string; mode?: 'sign-in' | 'sign-up' }>();
  const { signIn } = useSignIn();
  const { signUp } = useSignUp();
  const posthog = usePostHog();
  const [code, setCode] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  /** Returns the error to show, or null when the user is signed in. */
  async function verifyCode(completeCode: string) {
    const { error } =
      mode === 'sign-up'
        ? await signUp.verifications.verifyEmailCode({ code: completeCode })
        : await signIn.emailCode.verifyCode({ code: completeCode });
    if (error) {
      posthog?.capture('auth_code_verification_failed', { mode: mode ?? null, reason: 'invalid_code' });
      posthog?.logger.warn('auth code verification failed', { mode, reason: 'invalid_code' });
      return getAuthErrorMessage(error);
    }

    const attempt = mode === 'sign-up' ? signUp : signIn;
    if (attempt.status !== 'complete') {
      // Clerk asks for something this app has no screen for, such as a username.
      console.warn('Clerk needs another step:', attempt.status);
      posthog?.capture('auth_code_verification_failed', { mode: mode ?? null, reason: attempt.status });
      posthog?.logger.warn('auth requires an unsupported extra step', { mode, status: attempt.status });
      return GENERIC_AUTH_ERROR;
    }

    // The root layout opens the home screen once the session is active.
    const { error: finalizeError } = await attempt.finalize();
    if (!finalizeError) {
      posthog?.capture('auth_code_verified', { mode: mode ?? null });
      posthog?.logger.info('auth code verified', { mode });
    } else {
      posthog?.logger.error('auth session finalize failed', { mode });
    }
    return finalizeError ? getAuthErrorMessage(finalizeError) : null;
  }

  async function handleChangeCode(text: string) {
    if (isVerifying) {
      return;
    }

    const digits = text.replace(/\D/g, '').slice(0, CODE_LENGTH);
    setCode(digits);
    setErrorMessage(null);

    if (digits.length === CODE_LENGTH) {
      setIsVerifying(true);
      const message = await verifyCode(digits);
      setIsVerifying(false);

      if (message) {
        setErrorMessage(message);
        setCode('');
      }
    }
  }

  return (
    <KeyboardAvoidingView behavior="padding" className="flex-1 items-center justify-center px-6">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Tutup"
        className="absolute inset-0 bg-text-primary/50"
        onPress={() => router.back()}
      />

      <View accessibilityViewIsModal className="w-full max-w-sm rounded-3xl bg-background p-6">
        <Text className="h2 text-center text-text-primary">Periksa emailmu</Text>
        <Text className="body-medium mt-2 text-center text-text-secondary">
          Kami telah mengirim kode verifikasi ke{' '}
          <Text className="font-poppins-medium text-text-primary">{email || 'emailmu'}</Text>.
          Masukkan kode tersebut di bawah ini untuk melanjutkan.
        </Text>

        <View className="mt-6 h-14">
          <View className="flex-1 flex-row gap-2">
            {Array.from({ length: CODE_LENGTH }, (_, index) => (
              <View
                key={index}
                className={`flex-1 items-center justify-center rounded-xl border-2 ${
                  index === code.length ? 'border-lingua-deep-purple' : 'border-border'
                }`}
              >
                <Text allowFontScaling={false} className="h2 text-text-primary">
                  {code[index]}
                </Text>
              </View>
            ))}
          </View>

          {/* One invisible input covers the boxes, so paste and autofill work.
              It is not fully transparent, because iOS ignores touches on invisible views. */}
          <TextInput
            accessibilityLabel="Kode verifikasi 6 digit"
            autoComplete="one-time-code"
            autoFocus
            caretHidden
            inputMode="numeric"
            keyboardType="number-pad"
            maxLength={CODE_LENGTH}
            onChangeText={handleChangeCode}
            className="absolute inset-0 text-transparent opacity-[0.02]"
            textContentType="oneTimeCode"
            value={code}
          />
        </View>

        {errorMessage && (
          <Text accessibilityRole="alert" className="body-small mt-3 text-center text-error">
            {errorMessage}
          </Text>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}
