import { useSignIn } from '@clerk/expo';
import { router } from 'expo-router';
import { usePostHog } from 'posthog-react-native';

import { AuthScreen, type AuthFormValues } from '@/components/auth-screen';
import { getAuthErrorMessage } from '@/lib/clerk';

export default function SignIn() {
  const { signIn } = useSignIn();
  const posthog = usePostHog();

  // Users sign in with a code sent by email, so this screen has no password.
  async function handleSubmit({ email }: AuthFormValues) {
    const { error } = await signIn.emailCode.sendCode({ emailAddress: email });
    if (error) {
      return getAuthErrorMessage(error);
    }

    posthog?.capture('sign_in_code_sent');
    router.push({ pathname: '/verify-code', params: { email, mode: 'sign-in' } });
    return null;
  }

  return (
    <AuthScreen
      title="Selamat datang kembali"
      subtitle="Lanjutkan perjalanan belajar bahasamu ✨"
      submitLabel="Masuk"
      switchPrompt="Belum memiliki akun?"
      switchLabel="Daftar"
      switchHref="/sign-up"
      onSubmit={handleSubmit}
    />
  );
}
