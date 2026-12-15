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
      title="Create your account"
      subtitle="Start your language journey today ✨"
      submitLabel="Sign Up"
      showPassword
      switchPrompt="Already have an account?"
      switchLabel="Log in"
      switchHref="/sign-in"
      onSubmit={handleSubmit}
    />
  );
}
