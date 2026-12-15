import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SymbolView } from 'expo-symbols';
import medium from 'expo-symbols/androidWeights/medium';
import { usePostHog } from 'posthog-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Image } from '@/components/image';
import { LanguageCard } from '@/components/language-card';
import { images } from '@/constants/images';
import { languages } from '@/data/languages';
import { useLanguageStore } from '@/store/language-store';
import { colors } from '@/theme';
import type { LanguageCode } from '@/types/learning';

export default function LanguageSelection() {
  const [search, setSearch] = useState('');
  const { selectedLanguage, setSelectedLanguage } = useLanguageStore();
  const posthog = usePostHog();
  // The choice is only saved when the user confirms it.
  const [selectedCode, setSelectedCode] = useState<LanguageCode>(selectedLanguage ?? 'en');

  const query = search.trim().toLowerCase();
  const visibleLanguages = languages.filter(
    ({ name, englishName, nativeName }) =>
      [name, englishName, nativeName].some((text) => text.toLowerCase().includes(query)),
  );
  // Prevents confirming a language that the search has hidden.
  const canConfirm = visibleLanguages.some(({ code }) => code === selectedCode);

  function goHome() {
    // There is nothing to go back to when the screen was opened from a deep link.
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  function confirmLanguage() {
    posthog?.capture('language_selected', {
      language_code: selectedCode,
      previous_language: selectedLanguage,
    });
    setSelectedLanguage(selectedCode);
    goHome();
  }

  return (
    // SafeAreaView does not support className. The bottom edge is left out so the earth
    // reaches the end of the screen.
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={{ flex: 1, backgroundColor: colors.background }}
    >
      <StatusBar style="dark" />

      <ScrollView
        contentContainerClassName="w-full max-w-[480px] grow self-center"
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="px-4.5">
          <View className="mt-3 h-11 flex-row items-center">
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Kembali"
              className="-ml-2 size-11 items-center justify-center active:opacity-60"
              onPress={goHome}
            >
              <SymbolView
                name={{ ios: 'chevron.left', android: 'arrow_back_ios_new', web: 'arrow_back_ios_new' }}
                size={20}
                weight={{ ios: 'semibold', android: medium }}
                tintColor={colors.textPrimary}
              />
            </Pressable>
            <Text
              accessibilityRole="header"
              className="flex-1 text-center font-poppins-semibold text-lg text-text-primary"
            >
              Pilih bahasa
            </Text>
            {/* Same width as the back button, so the title stays centered. */}
            <View className="-mr-2 w-11" />
          </View>

          <View className="search-field mt-4">
            <SymbolView
              name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }}
              size={22}
              tintColor={colors.textSecondary}
            />
            <TextInput
              accessibilityLabel="Cari bahasa"
              autoCapitalize="none"
              autoCorrect={false}
              className="auth-input ml-4 flex-1"
              onChangeText={setSearch}
              placeholder="Cari bahasa"
              placeholderTextColor={colors.textSecondary}
              returnKeyType="search"
              value={search}
            />
          </View>

          <Text className="mt-6 font-poppins-semibold text-h4 text-text-primary">Populer</Text>

          <View accessibilityRole="radiogroup" className="mt-4">
            {visibleLanguages.map((language) => (
              <LanguageCard
                key={language.code}
                language={language}
                isSelected={language.code === selectedCode}
                onPress={() => setSelectedCode(language.code)}
              />
            ))}
          </View>

          {visibleLanguages.length === 0 && (
            <Text className="body-medium py-8 text-center text-text-secondary">
              Bahasa tidak ditemukan. Coba nama lain.
            </Text>
          )}

          <Pressable
            testID="language-confirm-button"
            accessibilityRole="button"
            disabled={!canConfirm}
            className={`mt-4.5 h-14 items-center justify-center rounded-[20px] bg-lingua-deep-purple active:opacity-85 ${
              canConfirm ? '' : 'opacity-40'
            }`}
            onPress={confirmLanguage}
          >
            <Text className="h4 text-white">Konfirmasi</Text>
          </Pressable>
        </View>

        {/* The earth file has transparent padding and a curved bottom. This window crops both,
            so the earth fills the width and ends flat at the bottom of the screen. */}
        <View className="mt-auto w-full pt-5">
          <View className="aspect-[1125/732] w-full overflow-hidden">
            <Image
              source={images.earth}
              className="absolute -left-[6%] -top-[29.1%] aspect-square w-[111.5%]"
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
