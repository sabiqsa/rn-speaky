import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';

export default function AiTeacher() {
  return (
    <View className="flex-1 items-center justify-center bg-surface px-6">
      <StatusBar style="dark" />
      <Text className="h2 text-text-primary">AI Teacher</Text>
      <Text className="body-medium mt-2 text-text-secondary">Coming soon</Text>
    </View>
  );
}
