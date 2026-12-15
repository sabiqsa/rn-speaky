import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';

import { Image } from '@/components/image';
import { images } from '@/constants/images';
import { colors, typography } from '@/theme';

const CIRCLE_SIZE = 52;
const ICON_SIZE = 24;
/** How far an inactive icon sits above the center, to leave room for its label. */
const ICON_OFFSET = 10;

type TabSymbol = { outline: SymbolViewProps['name']; filled: SymbolViewProps['name'] };

/** Symbols by route name. The AI Teacher tab uses its own SVG instead. */
const tabSymbols: Record<string, TabSymbol> = {
  index: {
    outline: { ios: 'house', android: 'home', web: 'home' },
    filled: { ios: 'house.fill', android: 'home', web: 'home' },
  },
  learn: {
    outline: { ios: 'book', android: 'menu_book', web: 'menu_book' },
    filled: { ios: 'book.fill', android: 'menu_book', web: 'menu_book' },
  },
  chat: {
    outline: { ios: 'bubble.left', android: 'chat_bubble', web: 'chat_bubble' },
    filled: { ios: 'bubble.left.fill', android: 'chat_bubble', web: 'chat_bubble' },
  },
  profile: {
    outline: { ios: 'person', android: 'person', web: 'person' },
    filled: { ios: 'person.fill', android: 'person', web: 'person' },
  },
};

export function TabBar({ state, descriptors, emitter, navigateToTab, insets }: BottomTabBarProps) {
  // The tab index the circle is at. It has decimals while the circle moves between tabs.
  const position = useSharedValue(state.index);

  useEffect(() => {
    position.set(withTiming(state.index, { duration: 250, easing: Easing.linear }));
  }, [position, state.index]);

  // The circle's slot is as wide as one tab, so 100% moves it by exactly one tab.
  const circleSlotStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: `${position.get() * 100}%` }],
  }));

  function handlePress(routeKey: string, isFocused: boolean) {
    const event = emitter.emit({ type: 'tabPress', target: routeKey, canPreventDefault: true });

    if (!isFocused && !event.defaultPrevented) {
      navigateToTab(routeKey);
    }
  }

  return (
    <View className="tab-bar" style={{ paddingBottom: insets.bottom }}>
      <View role="tablist" className="mx-auto h-18 w-full max-w-[480px] flex-row">
        <Animated.View
          style={[styles.circleSlot, { width: `${100 / state.routes.length}%` }, circleSlotStyle]}
        >
          <View style={styles.circle} />
        </Animated.View>

        {state.routes.map((route, index) => {
          const isFocused = index === state.index;

          return (
            <TabItem
              key={route.key}
              index={index}
              isFocused={isFocused}
              label={descriptors[route.key].options.title ?? route.name}
              onLongPress={() => emitter.emit({ type: 'tabLongPress', target: route.key })}
              onPress={() => handlePress(route.key, isFocused)}
              position={position}
              routeName={route.name}
            />
          );
        })}
      </View>
    </View>
  );
}

type TabItemProps = {
  index: number;
  isFocused: boolean;
  label: string;
  onLongPress: () => void;
  onPress: () => void;
  position: SharedValue<number>;
  routeName: string;
};

function TabItem({
  index,
  isFocused,
  label,
  onLongPress,
  onPress,
  position,
  routeName,
}: TabItemProps) {
  // Every style follows the circle: 1 when it is on this tab, 0 when it is a full tab away.
  const iconStyle = useAnimatedStyle(() => {
    const progress = Math.max(0, 1 - Math.abs(position.get() - index));
    return { transform: [{ translateY: -ICON_OFFSET * (1 - progress) }] };
  });
  const activeStyle = useAnimatedStyle(() => ({
    opacity: Math.max(0, 1 - Math.abs(position.get() - index)),
  }));
  const inactiveStyle = useAnimatedStyle(() => ({
    opacity: Math.min(1, Math.abs(position.get() - index)),
  }));

  return (
    <Pressable
      role="tab"
      aria-label={label}
      aria-selected={isFocused}
      className="h-full flex-1 items-center justify-center"
      onLongPress={onLongPress}
      onPress={onPress}
    >
      <Animated.View style={[styles.icon, iconStyle]}>
        <Animated.View style={[StyleSheet.absoluteFill, inactiveStyle]}>
          <TabIcon routeName={routeName} isActive={false} />
        </Animated.View>
        <Animated.View style={[StyleSheet.absoluteFill, activeStyle]}>
          <TabIcon routeName={routeName} isActive />
        </Animated.View>
      </Animated.View>

      <Animated.Text
        maxFontSizeMultiplier={1.2}
        numberOfLines={1}
        style={[styles.label, inactiveStyle]}
      >
        {label}
      </Animated.Text>
    </Pressable>
  );
}

function TabIcon({ routeName, isActive }: { routeName: string; isActive: boolean }) {
  const tintColor = isActive ? colors.background : colors.textSecondary;
  const symbol = tabSymbols[routeName];

  if (!symbol) {
    return <Image source={images.aiTeacher} className="size-6" tintColor={tintColor} />;
  }

  return (
    <SymbolView
      name={isActive ? symbol.filled : symbol.outline}
      size={ICON_SIZE}
      tintColor={tintColor}
    />
  );
}

// Animated components do not support className.
const styles = StyleSheet.create({
  circleSlot: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    backgroundColor: colors.linguaDeepPurple,
  },
  icon: {
    width: ICON_SIZE,
    height: ICON_SIZE,
  },
  label: {
    ...typography.caption,
    position: 'absolute',
    bottom: 12,
    fontFamily: 'Poppins-Medium',
    color: colors.textSecondary,
  },
});
