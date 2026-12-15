import { Text, View } from 'react-native';

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center gap-2 bg-background px-6">
      <Text className="h1 text-lingua-deep-purple">lingua</Text>
      <Text className="body-medium text-text-secondary">
        Your AI language teacher.
      </Text>
    </View>
  );
}
