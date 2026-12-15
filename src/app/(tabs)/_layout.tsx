import { Tabs } from 'expo-router/js-tabs';

import { TabBar } from '@/components/tab-bar';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }} tabBar={(props) => <TabBar {...props} />}>
      <Tabs.Screen name="index" options={{ title: 'Beranda' }} />
      <Tabs.Screen name="learn" options={{ title: 'Belajar' }} />
      <Tabs.Screen name="ai-teacher" options={{ title: 'Guru AI' }} />
      <Tabs.Screen name="chat" options={{ title: 'Obrolan' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profil' }} />
    </Tabs>
  );
}
