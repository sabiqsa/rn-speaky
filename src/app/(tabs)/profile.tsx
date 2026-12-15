import { useClerk } from '@clerk/expo';
import { StatusBar } from 'expo-status-bar';
import { usePostHog } from 'posthog-react-native';
import { Pressable, Text, View } from 'react-native';

export default function Profile() {
  const { signOut } = useClerk();
  const posthog = usePostHog();

  return (
    <View className="flex-1 items-center justify-center bg-surface px-6">
      <StatusBar style="dark" />
      <Text className="h2 text-text-primary">Profile</Text>
      <Text className="body-medium mt-2 text-text-secondary">Coming soon</Text>
      <Pressable
        accessibilityRole="button"
        className="mt-5.5 p-3 active:opacity-60"
        onPress={() => {
          posthog?.capture('user_signed_out');
          signOut();
        }}
      >
        <Text className="h4 text-text-secondary">Sign Out</Text>
      </Pressable>
    </View>
  );
}
