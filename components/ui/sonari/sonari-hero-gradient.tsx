import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { Dimensions, View } from 'react-native';
import React, { useEffect } from 'react';

import { BlurView } from 'expo-blur';

interface SonariHeroGradientProps {
  style?: any;
  children?: React.ReactNode;
}

function SonariHeroGradient({ style, children }: SonariHeroGradientProps) {
  const animationProgress = useSharedValue(0);
  const { width, height } = Dimensions.get('window');

  useEffect(() => {
    animationProgress.value = withRepeat(
      withTiming(1, { duration: 10000, easing: Easing.linear }),
      -1,
      true
    );
  }, [animationProgress]);

  const gradientStyle0 = useAnimatedStyle(() => {
    const progress = animationProgress.value;
    const x = interpolate(progress, [0, 1], [93, 7]);
    const y = interpolate(progress, [0, 1], [93, 9]);
    const size = interpolate(progress, [0, 1], [72, 43.9]);
    const opacity = interpolate(progress, [0, 1], [0.3, 0.1]);
    return {
      position: 'absolute',
      left: (x / 100) * width - ((size / 100) * width) / 2,
      top: (y / 100) * height - ((size / 100) * width) / 2,
      width: (size / 100) * width,
      height: (size / 100) * width,
      borderRadius: ((size / 100) * width) / 2,
      opacity: opacity,
    };
  });

  const gradientStyle1 = useAnimatedStyle(() => {
    const progress = animationProgress.value;
    const x = interpolate(progress, [0, 1], [26, 96]);
    const y = interpolate(progress, [0, 1], [9, 93]);
    const size = interpolate(progress, [0, 1], [45, 54.81]);
    const opacity = interpolate(progress, [0, 1], [0.2, 0.15]);
    return {
      position: 'absolute',
      left: (x / 100) * width - ((size / 100) * width) / 2,
      top: (y / 100) * height - ((size / 100) * width) / 2,
      width: (size / 100) * width,
      height: (size / 100) * width,
      borderRadius: ((size / 100) * width) / 2,
      opacity: opacity,
    };
  });

  const gradientStyle2 = useAnimatedStyle(() => {
    const progress = animationProgress.value;
    const x = interpolate(progress, [0, 1], [15, -2]);
    const y = interpolate(progress, [0, 1], [79, 103]);
    const size = interpolate(progress, [0, 1], [35, 45]);
    const opacity = interpolate(progress, [0, 1], [0.6, 0.4]);
    return {
      position: 'absolute',
      left: (x / 100) * width - ((size / 100) * width) / 2,
      top: (y / 100) * height - ((size / 100) * width) / 2,
      width: (size / 100) * width,
      height: (size / 100) * width,
      borderRadius: ((size / 100) * width) / 2,
      opacity: opacity,
    };
  });

  const gradientStyle3 = useAnimatedStyle(() => {
    const progress = animationProgress.value;
    const x = interpolate(progress, [0, 1], [40, 33]);
    const y = interpolate(progress, [0, 1], [104, 82]);
    const size = interpolate(progress, [0, 1], [60, 50]);
    const opacity = interpolate(progress, [0, 1], [0.5, 0.45]);
    return {
      position: 'absolute',
      left: (x / 100) * width - ((size / 100) * width) / 2,
      top: (y / 100) * height - ((size / 100) * width) / 2,
      width: (size / 100) * width,
      height: (size / 100) * width,
      borderRadius: ((size / 100) * width) / 2,
      opacity: opacity,
    };
  });

  const gradientStyle4 = useAnimatedStyle(() => {
    const progress = animationProgress.value;
    const x = interpolate(progress, [0, 1], [0, 37]);
    const y = interpolate(progress, [0, 1], [60, 81]);
    const size = interpolate(progress, [0, 1], [45, 55]);
    const opacity = interpolate(progress, [0, 1], [0.55, 0.4]);
    return {
      position: 'absolute',
      left: (x / 100) * width - ((size / 100) * width) / 2,
      top: (y / 100) * height - ((size / 100) * width) / 2,
      width: (size / 100) * width,
      height: (size / 100) * width,
      borderRadius: ((size / 100) * width) / 2,
      opacity: opacity,
    };
  });

  const gradientStyle5 = useAnimatedStyle(() => {
    const progress = animationProgress.value;
    const x = interpolate(progress, [0, 1], [92, 54]);
    const y = interpolate(progress, [0, 1], [37, 99]);
    const size = interpolate(progress, [0, 1], [35, 50]);
    const opacity = interpolate(progress, [0, 1], [0.5, 0.35]);
    return {
      position: 'absolute',
      left: (x / 100) * width - ((size / 100) * width) / 2,
      top: (y / 100) * height - ((size / 100) * width) / 2,
      width: (size / 100) * width,
      height: (size / 100) * width,
      borderRadius: ((size / 100) * width) / 2,
      opacity: opacity,
    };
  });

  const gradientStyle6 = useAnimatedStyle(() => {
    const progress = animationProgress.value;
    const x = interpolate(progress, [0, 1], [101, 104]);
    const y = interpolate(progress, [0, 1], [16, 43]);
    const size = interpolate(progress, [0, 1], [50, 65]);
    const opacity = interpolate(progress, [0, 1], [0.45, 0.5]);
    return {
      position: 'absolute',
      left: (x / 100) * width - ((size / 100) * width) / 2,
      top: (y / 100) * height - ((size / 100) * width) / 2,
      width: (size / 100) * width,
      height: (size / 100) * width,
      borderRadius: ((size / 100) * width) / 2,
      opacity: opacity,
    };
  });

  const gradientStyle7 = useAnimatedStyle(() => {
    const progress = animationProgress.value;
    const x = interpolate(progress, [0, 1], [90, 104]);
    const y = interpolate(progress, [0, 1], [13, -16]);
    const size = interpolate(progress, [0, 1], [40, 25]);
    const opacity = interpolate(progress, [0, 1], [0.4, 0.6]);
    return {
      position: 'absolute',
      left: (x / 100) * width - ((size / 100) * width) / 2,
      top: (y / 100) * height - ((size / 100) * width) / 2,
      width: (size / 100) * width,
      height: (size / 100) * width,
      borderRadius: ((size / 100) * width) / 2,
      opacity: opacity,
    };
  });

  const gradientStyle8 = useAnimatedStyle(() => {
    const progress = animationProgress.value;
    const x = interpolate(progress, [0, 1], [104, 97]);
    const y = interpolate(progress, [0, 1], [56, 30]);
    const size = interpolate(progress, [0, 1], [25, 40]);
    const opacity = interpolate(progress, [0, 1], [0.55, 0.4]);
    return {
      position: 'absolute',
      left: (x / 100) * width - ((size / 100) * width) / 2,
      top: (y / 100) * height - ((size / 100) * width) / 2,
      width: (size / 100) * width,
      height: (size / 100) * width,
      borderRadius: ((size / 100) * width) / 2,
      opacity: opacity,
    };
  });

  const gradientStyle9 = useAnimatedStyle(() => {
    const progress = animationProgress.value;
    const x = interpolate(progress, [0, 1], [97, 78]);
    const y = interpolate(progress, [0, 1], [19, 4]);
    const size = interpolate(progress, [0, 1], [31, 21.32]);
    const opacity = interpolate(progress, [0, 1], [0.3, 0.15]);
    return {
      position: 'absolute',
      left: (x / 100) * width - ((size / 100) * width) / 2,
      top: (y / 100) * height - ((size / 100) * width) / 2,
      width: (size / 100) * width,
      height: (size / 100) * width,
      borderRadius: ((size / 100) * width) / 2,
      opacity: opacity,
    };
  });

  const gradientColor0 = useAnimatedStyle(() => {
    const progress = animationProgress.value;
    const color = progress < 0.5 ? 'hsla(212, 0%, 0%, 1)' : 'hsla(306, 0%, 0%, 1)';
    return { backgroundColor: color };
  });

  const gradientColor1 = useAnimatedStyle(() => {
    const progress = animationProgress.value;
    const color = progress < 0.5 ? 'hsla(212, 0%, 0%, 1)' : 'hsla(306, 0%, 0%, 1)';
    return { backgroundColor: color };
  });

  const gradientColor2 = useAnimatedStyle(() => {
    return { backgroundColor: 'hsla(166, 94%, 19%, 1)' };
  });

  const gradientColor3 = useAnimatedStyle(() => {
    return { backgroundColor: 'hsla(166, 94%, 19%, 1)' };
  });

  const gradientColor4 = useAnimatedStyle(() => {
    return { backgroundColor: 'hsla(166, 94%, 19%, 1)' };
  });

  const gradientColor5 = useAnimatedStyle(() => {
    return { backgroundColor: 'hsla(166, 94%, 19%, 1)' };
  });

  const gradientColor6 = useAnimatedStyle(() => {
    return { backgroundColor: 'hsla(166, 94%, 19%, 1)' };
  });

  const gradientColor7 = useAnimatedStyle(() => {
    return { backgroundColor: 'hsla(166, 94%, 19%, 1)' };
  });

  const gradientColor8 = useAnimatedStyle(() => {
    return { backgroundColor: 'hsla(166, 94%, 19%, 1)' };
  });

  const gradientColor9 = useAnimatedStyle(() => {
    const progress = animationProgress.value;
    const color = progress < 0.5 ? 'hsla(166, 94%, 19%, 1)' : 'hsla(219, 83%, 23%, 0.59)';
    return { backgroundColor: color };
  });

  const gradientStyles = [
    gradientStyle0,
    gradientStyle1,
    gradientStyle2,
    gradientStyle3,
    gradientStyle4,
    gradientStyle5,
    gradientStyle6,
    gradientStyle7,
    gradientStyle8,
    gradientStyle9,
  ];

  const gradientColors = [
    gradientColor0,
    gradientColor1,
    gradientColor2,
    gradientColor3,
    gradientColor4,
    gradientColor5,
    gradientColor6,
    gradientColor7,
    gradientColor8,
    gradientColor9,
  ];

  return (
    <View style={[{ flex: 1, backgroundColor: 'hsla(305, 0%, 0%, 1)' }, style]}>
      <View style={{ flex: 1, position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
        {Array.from({ length: 10 }, (_, index) => (
          <Animated.View key={index} style={gradientStyles[index]}>
            <Animated.View
              style={[
                gradientColors[index],
                {
                  width: '100%',
                  height: '100%',
                  borderRadius: 9999,
                  position: 'absolute',
                  top: 0,
                  left: 0,
                },
              ]}
            />
            <Animated.View
              style={[
                gradientColors[index],
                {
                  width: '150%',
                  height: '150%',
                  borderRadius: 9999,
                  position: 'absolute',
                  top: '-25%',
                  left: '-25%',
                  opacity: 0.5,
                },
              ]}
            />
            <Animated.View
              style={[
                gradientColors[index],
                {
                  width: '70%',
                  height: '70%',
                  borderRadius: 9999,
                  position: 'absolute',
                  top: '15%',
                  left: '15%',
                  opacity: 0.9,
                },
              ]}
            />
          </Animated.View>
        ))}
      </View>

      <BlurView
        intensity={100}
        style={{ flex: 1, position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
      />

      <View style={{ flex: 1, zIndex: 10 }}>{children}</View>
    </View>
  );
}

export { SonariHeroGradient };
export type { SonariHeroGradientProps };
