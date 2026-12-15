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
      title="Welcome back"
      subtitle="Continue your language journey ✨"
      submitLabel="Sign In"
      switchPrompt="Don't have an account?"
      switchLabel="Sign up"
      switchHref="/sign-up"
      onSubmit={handleSubmit}
    />
  );
}
