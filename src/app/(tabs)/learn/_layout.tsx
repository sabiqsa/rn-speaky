import { Stack } from 'expo-router';

// Keeps the lesson list under a lesson that was opened directly by its link.
export const unstable_settings = { initialRouteName: 'index' };

// A stack inside the tab, so the tab bar stays visible during a lesson.
export default function LearnLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
