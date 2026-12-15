import { SymbolView } from 'expo-symbols';
import bold from 'expo-symbols/androidWeights/bold';
import type { ReactNode } from 'react';
import { Platform, Pressable, Text, View } from 'react-native';

import { colors } from '@/theme';

type PlanItemProps = {
  title: string;
  subtitle: string;
  icon: ReactNode;
  /** Background class of the icon tile, such as "bg-plan-purple". */
  iconClassName: string;
  isDone?: boolean;
  onPress: () => void;
};

export function PlanItem({
  title,
  subtitle,
  icon,
  iconClassName,
  isDone = false,
  onPress,
}: PlanItemProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${subtitle}, ${isDone ? 'selesai' : 'belum selesai'}`}
      className="h-[67px] flex-row items-center pl-0.5 pr-3 active:opacity-60"
      onPress={onPress}
    >
      <View className={`size-10 items-center justify-center rounded-[10px] ${iconClassName}`}>
        {icon}
      </View>

      <View className="ml-4.5 mr-3 flex-1 gap-0.5">
        <Text numberOfLines={1} className="font-poppins-medium text-body-medium text-text-primary">
          {title}
        </Text>
        <Text numberOfLines={1} className="body-small text-text-secondary">
          {subtitle}
        </Text>
      </View>

      {isDone ? (
        <View className="size-5.5 items-center justify-center rounded-full bg-lingua-deep-purple">
          <SymbolView
            name={{ ios: 'checkmark', android: 'check', web: 'check' }}
            // Material glyphs have more built-in padding than SF Symbols.
            size={Platform.OS === 'ios' ? 11 : 15}
            weight={{ ios: 'bold', android: bold }}
            tintColor={colors.background}
          />
        </View>
      ) : (
        <View className="size-5.5 rounded-full border-[1.5px] border-plan-ring" />
      )}
    </Pressable>
  );
}
