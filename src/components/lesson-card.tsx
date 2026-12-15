import { SymbolView } from 'expo-symbols';
import bold from 'expo-symbols/androidWeights/bold';
import { Platform, Pressable, Text, View } from 'react-native';

import { Image } from '@/components/image';
import { colors } from '@/theme';
import type { Lesson } from '@/types/learning';

type LessonCardProps = {
  lesson: Lesson;
  /** Position within the language, starting at 1. */
  number: number;
  isCompleted: boolean;
  isSelected: boolean;
  onPress: () => void;
};

export function LessonCard({ lesson, number, isCompleted, isSelected, onPress }: LessonCardProps) {
  const status = isCompleted ? 'Selesai' : isSelected ? 'Berlangsung' : 'Belum dimulai';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Pelajaran ${number}, ${lesson.title}, ${status}`}
      aria-selected={isSelected}
      className={`min-h-22 flex-row items-center rounded-2xl border-[1.5px] px-4 active:opacity-60 ${
        isSelected ? 'border-lesson-border bg-lesson-active' : 'border-surface bg-background'
      }`}
      onPress={onPress}
    >
      <View className="mr-3 flex-1 gap-0.5 py-3">
        <View className="flex-row items-center gap-2">
          <Text className="body-small text-text-secondary">Pelajaran {number}</Text>
          {isSelected && (
            <View className="rounded-full bg-lesson-badge px-2 py-0.5">
              <Text className="font-poppins-medium text-caption text-lingua-deep-purple">
                {status}
              </Text>
            </View>
          )}
        </View>
        <Text numberOfLines={1} className="font-poppins-semibold text-body-medium text-text-primary">
          {lesson.title}
        </Text>
        <Text className="body-small text-text-secondary">
          {lesson.activities.length} aktivitas · {lesson.xp} XP
        </Text>
      </View>

      {isSelected ? (
        <Image
          source={lesson.image}
          className="h-14 w-18 rounded-[10px]"
          // Photos fill the frame. Drawings would lose their edges, so they stay whole.
          contentFit={typeof lesson.image === 'string' ? 'cover' : 'contain'}
        />
      ) : (
        isCompleted && (
          <View className="size-5.5 items-center justify-center rounded-full bg-lesson-done">
            <SymbolView
              name={{ ios: 'checkmark', android: 'check', web: 'check' }}
              // Material glyphs have more built-in padding than SF Symbols.
              size={Platform.OS === 'ios' ? 11 : 15}
              weight={{ ios: 'bold', android: bold }}
              tintColor={colors.background}
            />
          </View>
        )
      )}
    </Pressable>
  );
}
