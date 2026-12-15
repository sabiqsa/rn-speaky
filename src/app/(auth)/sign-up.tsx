import { useSignUp } from '@clerk/expo';
import { router } from 'expo-router';
import { usePostHog } from 'posthog-react-native';

import { AuthScreen, type AuthFormValues } from '@/components/auth-screen';
import { getAuthErrorMessage } from '@/lib/clerk';

export default function SignUp() {
  const { signUp } = useSignUp();
  const posthog = usePostHog();

  async function handleSubmit({ email, password }: AuthFormValues) {
    const { error } = await signUp.password({ emailAddress: email, password });
    if (error) {
      return getAuthErrorMessage(error);
    }

    const { error: sendError } = await signUp.verifications.sendEmailCode();
    if (sendError) {
      return getAuthErrorMessage(sendError);
    }

    posthog?.capture('sign_up_code_sent');
    router.push({ pathname: '/verify-code', params: { email, mode: 'sign-up' } });
    return null;
  }

  return (
    <AuthScreen
      title="Buat akunmu"
      subtitle="Mulai belajar bahasa baru hari ini ✨"
      submitLabel="Daftar"
      showPassword
      switchPrompt="Sudah memiliki akun?"
      switchLabel="Masuk"
      switchHref="/sign-in"
      onSubmit={handleSubmit}
    />
  );
}
