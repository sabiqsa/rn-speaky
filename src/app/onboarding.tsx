import { router } from 'expo-router';
import { usePostHog } from 'posthog-react-native';
import { StatusBar } from 'expo-status-bar';
import { SymbolView } from 'expo-symbols';
import light from 'expo-symbols/androidWeights/light';
import { Image, Platform, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { OnboardingHero } from '@/components/onboarding-hero';
import { images } from '@/constants/images';
import { colors } from '@/theme';

export default function Onboarding() {
  const posthog = usePostHog();

  return (
    // SafeAreaView does not support className. The mascot file reaches past the screen edge,
    // so the overflow is hidden.
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background, overflow: 'hidden' }}>
      <StatusBar style="dark" />

      <View className="mt-5 flex-row items-center justify-center gap-3">
        {/* Negative margins trim the transparent padding inside the image file.
            The size needs "!" because on web the file's own size is set inline. */}
        <Image
          source={images.mascotLogo}
          className="-mx-[11px] -mb-[14px] -mt-[11px] size-[70px]!"
        />
        <Text className="font-poppins-semibold text-h1 text-text-primary">Speaky</Text>
      </View>

      <View className="mt-10 px-9">
        <Text className="font-poppins-semibold text-h1 leading-[49px] text-text-primary">
          {'Guru bahasa\n'}
          <Text className="text-lingua-deep-purple">AI-mu</Text>.
        </Text>
        <Text className="body-large mt-2 leading-[30px] text-text-secondary">
          Percakapan nyata dan pelajaran sesuai{'\n'}kebutuhanmu, kapan saja, di mana saja.
        </Text>
      </View>

      <View className="my-4 flex-1">
        <OnboardingHero />
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={() => {
          posthog?.capture('onboarding_get_started_tapped');
          router.push('/sign-up');
        }}
        className="mx-[25px] mb-6 h-[76px] justify-center rounded-[20px] bg-lingua-deep-purple active:opacity-85"
      >
        {/* The design centers the label in the space left of the chevron. */}
        <Text className="pr-9 text-center font-poppins-medium text-h3 text-white">
          Mulai
        </Text>
        <View className="absolute inset-y-0 right-5 w-9 items-center justify-center">
          <SymbolView
            name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }}
            // Material glyphs have more built-in padding than SF Symbols.
            size={Platform.OS === 'ios' ? 20 : 36}
            weight={{ ios: 'medium', android: light }}
            tintColor={colors.background}
          />
        </View>
      </Pressable>
    </SafeAreaView>
  );
}
