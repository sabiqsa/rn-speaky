import { SymbolView } from 'expo-symbols';
import bold from 'expo-symbols/androidWeights/bold';
import { Platform, Pressable, Text, View } from 'react-native';

import { Image } from '@/components/image';
import { colors } from '@/theme';
import type { Language } from '@/types/learning';

type LanguageCardProps = {
  language: Language;
  isSelected: boolean;
  onPress: () => void;
};

export function LanguageCard({ language, isSelected, onPress }: LanguageCardProps) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityLabel={`${language.name}, ${language.learners} learners`}
      aria-checked={isSelected}
      className={`h-21 flex-row items-center rounded-[20px] border-[1.5px] pl-3 pr-4.5 active:opacity-60 ${
        isSelected ? 'border-lingua-purple bg-bubble-purple' : 'border-surface bg-background'
      }`}
      onPress={onPress}
    >
      <View className="size-9 overflow-hidden rounded-full border border-border">
        <Image
          source={language.flag}
          className="size-full"
          contentFit="cover"
          // The stars of the Chinese flag are on the left, so a centered crop would cut them off.
          contentPosition={language.code === 'zh' ? 'left' : 'center'}
        />
      </View>

      <View className="ml-5 flex-1 gap-0.5">
        <Text className="h4 text-text-primary">{language.name}</Text>
        <Text className="body-small text-text-secondary">{language.learners} learners</Text>
      </View>

      {isSelected ? (
        <View className="size-6.5 items-center justify-center rounded-full bg-lingua-deep-purple">
          <SymbolView
            name={{ ios: 'checkmark', android: 'check', web: 'check' }}
            // Material glyphs have more built-in padding than SF Symbols.
            size={Platform.OS === 'ios' ? 13 : 18}
            weight={{ ios: 'bold', android: bold }}
            tintColor={colors.background}
          />
        </View>
      ) : (
        <View className="size-6.5 items-center justify-center">
          <SymbolView
            name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }}
            size={Platform.OS === 'ios' ? 14 : 24}
            weight="medium"
            tintColor={colors.textSecondary}
          />
        </View>
      )}
    </Pressable>
  );
}
