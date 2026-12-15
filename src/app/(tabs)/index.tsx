import { useClerk } from '@clerk/expo';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, Text, View } from 'react-native';

import { Image } from '@/components/image';
import { languages } from '@/data/languages';
import { useLanguageStore } from '@/store/language-store';

export default function Index() {
  const { signOut } = useClerk();
  const { selectedLanguage, setSelectedLanguage } = useLanguageStore();
  const language = languages.find(({ code }) => code === selectedLanguage);

  // For testing only. The store keeps its own copy in memory, so it is reset too.
  async function clearStorage() {
    setSelectedLanguage(null);
    await AsyncStorage.clear();
  }

  return (
    <View className="flex-1 items-center justify-center bg-surface px-6">
      <StatusBar style="dark" />

      <Text className="font-poppins-semibold text-h1 text-lingua-purple">Speakly</Text>

      {language && (
        <>
          <View className="mt-5.5 size-19 overflow-hidden rounded-full">
            <Image
              source={language.flag}
              className="size-full"
              contentFit="cover"
              // The stars of the Chinese flag are on the left, so a centered crop would cut them off.
              contentPosition={language.code === 'zh' ? 'left' : 'center'}
            />
          </View>
          <Text className="h2 mt-2.5 text-text-primary">{language.name}</Text>
          <Text className="body-large mt-2.5 text-text-secondary">{language.nativeName}</Text>
        </>
      )}

      <Pressable
        accessibilityRole="button"
        className="mt-4 h-14 items-center justify-center rounded-[20px] bg-lingua-purple px-7 active:opacity-85"
        onPress={() => router.push('/language-selection')}
      >
        <Text className="font-poppins-semibold text-lg text-white">Choose a Language</Text>
      </Pressable>

      <Pressable
        accessibilityRole="button"
        className="mt-5.5 p-3 active:opacity-60"
        onPress={() => signOut()}
      >
        <Text className="h4 text-text-secondary">Sign Out</Text>
      </Pressable>

      <Pressable
        accessibilityRole="button"
        className="mt-6 p-3 active:opacity-60"
        onPress={clearStorage}
      >
        <Text className="h4 text-error">Clear Language (Test)</Text>
      </Pressable>
    </View>
  );
}
