import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { Image, View } from 'react-native';
import React, { useEffect } from 'react';

import { BlurView } from 'expo-blur';
import { splashImages } from '@/assets/sonari';
import { wp } from '@/utils/responsive';

interface SonariAnimatedImageGridProps {
  shouldAnimate?: boolean;
}

const imageData = [
  [splashImages.imgImage, splashImages.imgImage1, splashImages.imgImage2, splashImages.imgImage3],
  [splashImages.imgImage4, splashImages.imgImage5, splashImages.imgImage6],
  [splashImages.imgImage7, splashImages.imgImage8],
];

function AnimatedImage({
  imageSource,
  shouldAnimate,
  rowIndex,
  colIndex,
  shouldUnblur,
}: {
  imageSource: any;
  shouldAnimate: boolean;
  rowIndex: number;
  colIndex: number;
  shouldUnblur: boolean;
}) {
  const progress = useSharedValue(0);
  const blurProgress = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ translateX: (1 - progress.value) * -30 }, { scale: 0.8 + progress.value * 0.2 }],
  }));

  const blurAnimatedStyle = useAnimatedStyle(() => ({
    opacity: blurProgress.value,
  }));

  useEffect(() => {
    if (shouldAnimate) {
      progress.value = 0;
      const delay = rowIndex * 200 + colIndex * 150;
      progress.value = withDelay(
        delay,
        withTiming(1, {
          duration: 400,
          easing: Easing.out(Easing.cubic),
        })
      );
    } else {
      progress.value = 0;
    }
  }, [shouldAnimate, progress, rowIndex, colIndex]);

  useEffect(() => {
    if (shouldUnblur) {
      blurProgress.value = 1;
      const unblurDelay = rowIndex * 100 + colIndex * 80;
      blurProgress.value = withDelay(
        unblurDelay,
        withTiming(0, {
          duration: 500,
          easing: Easing.in(Easing.cubic),
        })
      );
    } else {
      blurProgress.value = 1;
    }
  }, [shouldUnblur, blurProgress, rowIndex, colIndex]);

  return (
    <Animated.View style={animatedStyle}>
      <View
        className="bg-grey-900 relative rounded-[14px] shadow-sm"
        style={{ width: wp(17), height: wp(17) }}>
        <Image
          key={`main-${rowIndex}-${colIndex}`}
          source={imageSource}
          className="rounded-[14px]"
          style={{ width: wp(17), height: wp(17) }}
        />

        <Animated.View
          style={[
            {
              position: 'absolute',
              top: 0,
              left: 0,
              width: wp(17),
              height: wp(17),
              borderRadius: 14,
              overflow: 'hidden',
            },
            blurAnimatedStyle,
          ]}>
          <BlurView
            intensity={20}
            tint="light"
            style={{
              width: wp(17),
              height: wp(17),
            }}
          />
        </Animated.View>
      </View>
    </Animated.View>
  );
}

function SonariAnimatedImageGrid({ shouldAnimate = false }: SonariAnimatedImageGridProps) {
  const containerOpacity = useSharedValue(0);
  const [shouldUnblur, setShouldUnblur] = React.useState(false);

  useEffect(() => {
    if (shouldAnimate) {
      containerOpacity.value = 0;
      containerOpacity.value = withTiming(1, {
        duration: 400,
        easing: Easing.out(Easing.cubic),
      });

      setTimeout(() => {
        setShouldUnblur(true);
      }, 400);
    } else {
      containerOpacity.value = 0;
      setShouldUnblur(false);
    }
  }, [shouldAnimate, containerOpacity]);

  const containerAnimatedStyle = useAnimatedStyle(() => ({
    opacity: containerOpacity.value,
  }));

  return (
    <Animated.View
      className="relative flex flex-col items-center justify-start p-[10px]"
      style={[{ width: wp(85) }, containerAnimatedStyle]}>
      {imageData.map((row, rowIndex) => (
        <View
          key={rowIndex}
          className="z-20 flex flex-row items-center justify-start gap-2.5 p-[10px]">
          {row.map((imageSource, colIndex) => (
            <AnimatedImage
              key={`${rowIndex}-${colIndex}`}
              imageSource={imageSource}
              shouldAnimate={shouldAnimate}
              rowIndex={rowIndex}
              colIndex={colIndex}
              shouldUnblur={shouldUnblur}
            />
          ))}
        </View>
      ))}
    </Animated.View>
  );
}

export { SonariAnimatedImageGrid };
export type { SonariAnimatedImageGridProps };
