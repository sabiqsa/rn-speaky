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
  const status = isCompleted ? 'Completed' : isSelected ? 'In progress' : 'Not started';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Lesson ${number}, ${lesson.title}, ${status}`}
      aria-selected={isSelected}
      className={`flex-row items-center rounded-2xl border-[1.5px] pl-4.5 pr-5 active:opacity-60 ${
        isSelected ? 'min-h-24 border-lingua-purple bg-lesson-active' : 'border-surface bg-background'
      } ${isCompleted ? 'min-h-20' : 'min-h-22'}`}
      onPress={onPress}
    >
      <View className="mr-3 flex-1 gap-0.5 py-2">
        <Text
          className={`body-small ${isSelected ? 'text-lingua-deep-purple' : 'text-text-secondary'}`}
        >
          Lesson {number}
        </Text>
        <Text numberOfLines={1} className="h4 text-text-primary">
          {lesson.title}
        </Text>
        {isSelected ? (
          <Text className="body-small text-lingua-deep-purple">{status}</Text>
        ) : (
          !isCompleted && (
            <Text className="font-poppins text-xs text-text-secondary">
              0 / {lesson.activities.length} activities
            </Text>
          )
        )}
      </View>

      {isSelected ? (
        <Image source={lesson.image} className="-mr-1 size-12 rounded-xl" contentFit="contain" />
      ) : isCompleted ? (
        <View className="size-5.5 items-center justify-center rounded-full bg-lesson-done">
          <SymbolView
            name={{ ios: 'checkmark', android: 'check', web: 'check' }}
            // Material glyphs have more built-in padding than SF Symbols.
            size={Platform.OS === 'ios' ? 11 : 15}
            weight={{ ios: 'bold', android: bold }}
            tintColor={colors.background}
          />
        </View>
      ) : (
        // Only shows that the lesson has not been started. Every lesson can be opened.
        <SymbolView
          name={{ ios: 'lock', android: 'lock', web: 'lock' }}
          size={22}
          tintColor={colors.textSecondary}
        />
      )}
    </Pressable>
  );
}
