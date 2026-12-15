import { useState } from 'react';
import { Image, Text, View, type LayoutChangeEvent } from 'react-native';

import { images } from '@/constants/images';

// The artwork is laid out at the size of the design, then scaled to fit the free space.
const STAGE_WIDTH = 390;
const STAGE_HEIGHT = 396;
const MAX_SCALE = 1.4;

export function OnboardingHero() {
  const [scale, setScale] = useState(0);

  function handleLayout({ nativeEvent }: LayoutChangeEvent) {
    const { width, height } = nativeEvent.layout;
    setScale(Math.min(width / STAGE_WIDTH, height / STAGE_HEIGHT, MAX_SCALE));
  }

  return (
    <View
      className="flex-1 items-center justify-center"
      onLayout={handleLayout}
    >
      {/* The scale is measured at runtime, so it cannot be a class name. */}
      <View
        className="h-[396px] w-[390px]"
        style={{ opacity: scale ? 1 : 0, transform: [{ scale }] }}
      >
        {/* This view stays hidden behind the mascot; only its offset shadow shows. */}
        <View className="mascot-shadow absolute left-[120px] top-[300px] h-px w-[150px]" />
        {/* The artwork sits off-center inside its file; -17px centers the visible cat.
            The size needs "!" because on web the file's own size is set inline. */}
        <Image
          source={images.mascotWelcome}
          className="absolute -left-[17px] -top-[3px] size-[431px]!"
        />

        <View className="absolute left-[41px] top-[27px] h-[54px] w-[94px] items-center justify-center rounded-2xl bg-bubble-blue -rotate-[8.5deg]">
          <Text allowFontScaling={false} className="font-poppins-medium text-h3 text-text-primary">
            Hello!
          </Text>
          <View className="absolute -bottom-3 right-[19px] size-0 border-l-[20px] border-t-[13px] border-l-transparent border-t-bubble-blue" />
        </View>

        <View className="absolute left-[245px] top-[8px] h-[52px] w-[94px] items-center justify-center rounded-2xl bg-bubble-purple rotate-[11deg]">
          <Text allowFontScaling={false} className="font-poppins-medium text-h3 text-lingua-deep-purple">
            مرحبًا!
          </Text>
          <View className="absolute -bottom-3 left-[21px] size-0 border-r-[20px] border-t-[13px] border-r-transparent border-t-bubble-purple" />
        </View>

        <View className="absolute left-[278px] top-[105px] h-[50px] w-[84px] items-center justify-center rounded-2xl bg-bubble-red rotate-[11deg]">
          <Text allowFontScaling={false} className="font-poppins-medium text-h3 text-bubble-red-text">
            안녕!
          </Text>
          <View className="absolute -bottom-3 left-[19px] size-0 border-r-[20px] border-t-[13px] border-r-transparent border-t-bubble-red" />
        </View>
      </View>
    </View>
  );
}
