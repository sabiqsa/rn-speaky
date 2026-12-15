import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { ActivityIndicator, Pressable, Text, View, type PressableProps } from 'react-native';

import { colors } from '@/theme';

type CallButtonProps = Pick<
  PressableProps,
  | 'onPress'
  | 'onPressIn'
  | 'onPressOut'
  | 'accessibilityHint'
  | 'accessibilityActions'
  | 'onAccessibilityAction'
> & {
  label: string;
  icon: SymbolViewProps['name'];
  tone: 'start' | 'talk';
  /** Draws a ring around the button, such as while the student talks. */
  isActive?: boolean;
  /** Shows a spinner, and the button does nothing. */
  isLoading?: boolean;
};

/** The big round button below the teacher, with a label below it. */
export function CallButton({
  label,
  icon,
  tone,
  isActive = false,
  isLoading = false,
  ...pressableProps
}: CallButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={isLoading}
      aria-busy={isLoading}
      className="items-center gap-2"
      // A finger moves a little during a long hold. That must not let go of the button.
      pressRetentionOffset={80}
      {...pressableProps}
    >
      <View
        className={`rounded-full border-2 p-1.5 ${
          isActive ? 'border-lingua-purple/50 bg-lingua-purple/15' : 'border-transparent'
        }`}
      >
        <View
          className={`size-20 items-center justify-center rounded-full ${
            isLoading ? 'bg-surface' : tone === 'start' ? 'bg-lesson-done' : 'bg-lingua-deep-purple'
          }`}
        >
          {isLoading ? (
            <ActivityIndicator color={colors.linguaDeepPurple} />
          ) : (
            <SymbolView name={icon} size={36} tintColor={colors.background} />
          )}
        </View>
      </View>
      <Text
        numberOfLines={1}
        className={`font-poppins-medium text-body-medium ${
          isActive ? 'text-lingua-deep-purple' : 'text-text-secondary'
        }`}
      >
        {label}
      </Text>
    </Pressable>
  );
}
