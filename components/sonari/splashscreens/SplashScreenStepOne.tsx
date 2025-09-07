import Animated, {
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import React, { useEffect, useState } from 'react';
import { Text, View } from 'react-native';

import { Circle } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SonariAnimatedImageGrid } from '@/components/ui/sonari/sonari-animated-image-grid';
import { SonariAnimationTrigger } from '@/components/ui/sonari/sonari-animation-trigger';
import SonariIcon from '@/components/ui/sonari/sonari-icons';
import { SonariSplashButton } from '@/components/ui/sonari/sonari-splash-button';
import { wp } from '@/utils/responsive';

// Content data for different screens
const screenContent = [
  {
    title: 'Save time, everytime',
    subtitle: 'Let your AI assistant craft soundtracks that match your mood, style, and life.',
    progressIndex: 0,
  },
  {
    title: 'Everywhere you go.',
    subtitle: "Choose the genres, moods, and artists you love — we'll build the soundtrack.",
    progressIndex: 1,
  },
];

export default function SplashScreenOne() {
  const [shouldAnimate, setShouldAnimate] = useState(false);
  const [currentScreenIndex, setCurrentScreenIndex] = useState(1);

  // Animation values for text morphing
  const morphProgress = useSharedValue(1);
  const wordAnimationProgress = useSharedValue(0);

  // Simple animation for blue "you" text
  const blueYouProgress = useSharedValue(0);
  const greenYouProgress = useSharedValue(0);

  // Calculate translation distance outside of animated style
  const translationDistance = wp(12, 32, 64);

  const handleAnimationTrigger = () => {
    setShouldAnimate(false);
    setTimeout(() => {
      setShouldAnimate(true);
    }, 50);
  };

  // Cycle through content every 3 seconds
  useEffect(() => {
    const updateScreenIndex = () => {
      setCurrentScreenIndex((prev) => (prev + 1) % screenContent.length);
    };

    const interval = setInterval(() => {
      // animateText();
      // Start main text fade out
      morphProgress.value = withTiming(
        0,
        {
          duration: 400,
          easing: Easing.sin,
        },
        () => {
          // Update content
          runOnJS(updateScreenIndex)();

          // Reset calendar animation to start from blue
          blueYouProgress.value = 0;
          greenYouProgress.value = 0;

          // Start main text fade in
          morphProgress.value = withTiming(1, {
            duration: 400,
            easing: Easing.sin,
          });
          runOnJS(animateText)();
        }
      );
    }, 6000);

    return () => clearInterval(interval);
  }, [morphProgress]);

  // Animated styles for text morphing
  const textAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: morphProgress.value,
    };
  });

  // Animated styles for word containers (calendar effect)
  const wordContainerAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: wordAnimationProgress.value * 30 }],
    };
  });

  const nextWordContainerAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: wordAnimationProgress.value * 30 }],
    };
  });

  // Simple animation style for blue "you" text
  const blueYouAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: blueYouProgress.value * translationDistance }],
      opacity: blueYouProgress.value > 0 ? 0 : 1,
    };
  });

  const greenYouAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: greenYouProgress.value * translationDistance }],
      opacity: greenYouProgress.value < 0.3 ? 0 : (greenYouProgress.value - 0.3) / 0.7, // Slower fade in
    };
  });

  const currentContent = screenContent[currentScreenIndex];

  const animateText = () => {
    // Reset animation first
    blueYouProgress.value = 0;
    greenYouProgress.value = 0;
    // Then animate
    blueYouProgress.value = withTiming(1, {
      duration: 600,
      easing: Easing.out(Easing.cubic),
    });

    greenYouProgress.value = withTiming(1, {
      duration: 600,
      easing: Easing.out(Easing.cubic),
    });
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <SonariAnimationTrigger onTrigger={handleAnimationTrigger} />
      <View className="w-full flex-1 flex-col items-center justify-between p-2">
        <View className="h-auto w-full flex-col items-center justify-start gap-3">
          <SonariAnimatedImageGrid shouldAnimate={shouldAnimate} />

          <View className="mt-3 flex-row items-center justify-start gap-1">
            {screenContent.map((_, index) => (
              <>
                <SonariIcon
                  key={index}
                  name="Circle"
                  size={index === currentScreenIndex ? 10 : 8}
                  className={`border-none ${index === currentScreenIndex ? 'text-primary' : 'text-grey-400'}`}
                  fill="bg-red-900"
                />
              </>
              // <Circle
              //   key={index}

              //   fill="currentColor"
              // />
            ))}
          </View>
        </View>

        <View className="w-full flex-col items-center justify-start gap-8">
          <View className="flex-col items-center justify-start gap-1 text-center">
            <View
              className="flex flex-col items-center overflow-hidden"
              style={{
                width: wp(68),
                height: wp(24, 64, 128), // Fixed height for both screens
              }}>
              {currentScreenIndex === 0 ? (
                // First screen: "Save time, everytime"
                <View className="flex h-full flex-col items-center justify-center">
                  <Text
                    className="font-inter-semibold font-semibold leading-[48px] tracking-[-1.92px] text-foreground"
                    style={{ fontSize: wp(12, 32, 64) }}>
                    Save time,
                  </Text>
                  <View
                    className="relative overflow-hidden"
                    style={{
                      height: wp(12, 32, 64),
                      width: 200,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                    <Animated.View
                      style={[
                        greenYouAnimatedStyle,
                        {
                          position: 'absolute',
                          top: -wp(12, 32, 64),
                          width: '100%',
                          height: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        },
                      ]}>
                      <Text
                        className="text-brand-cream font-inter-semibold font-semibold leading-[48px] tracking-[-1.92px]"
                        style={{ fontSize: wp(12, 32, 64) }}>
                        everytime
                      </Text>
                    </Animated.View>
                    <Animated.View style={blueYouAnimatedStyle}>
                      <Text
                        className="font-inter-semibold font-semibold leading-[48px] tracking-[-1.92px] text-primary"
                        style={{ fontSize: wp(12, 32, 64), opacity: 0 }}>
                        everytime
                      </Text>
                    </Animated.View>
                  </View>
                </View>
              ) : (
                // Second screen: "Everywhere you go."
                <View className="flex h-full flex-col items-center justify-center">
                  <Text
                    className="font-inter-semibold font-semibold leading-[48px] tracking-[-1.92px] text-foreground"
                    style={{ fontSize: wp(12, 32, 64) }}>
                    Everywhere
                  </Text>
                  <View className="flex flex-row items-center">
                    <View
                      className="relative flex flex-col"
                      style={{
                        height: wp(12, 32, 64),
                      }}>
                      <Animated.View style={greenYouAnimatedStyle}>
                        <Text
                          className="text-brand-green font-inter-semibold font-semibold leading-[48px] tracking-[-1.92px]"
                          style={{
                            fontSize: wp(12, 32, 64),
                            position: 'absolute',
                            top: -wp(12, 32, 64),
                          }}>
                          you
                        </Text>
                      </Animated.View>
                      <Animated.View style={blueYouAnimatedStyle}>
                        <Text
                          className="font-inter-semibold font-semibold leading-[48px] tracking-[-1.92px] text-primary"
                          style={{ fontSize: wp(12, 32, 64), opacity: 0 }}>
                          you
                        </Text>
                      </Animated.View>
                    </View>
                    <Text
                      className="font-inter-semibold font-semibold leading-[48px] tracking-[-1.92px] text-foreground"
                      style={{ fontSize: wp(12, 32, 64) }}>
                      {' '}
                      go.
                    </Text>
                  </View>
                </View>
              )}
            </View>

            <Animated.View style={textAnimatedStyle}>
              <Text
                className="text-center font-inter-medium font-medium leading-normal tracking-[-0.64px] text-muted-foreground"
                style={{
                  fontSize: wp(4, 14, 20),
                  width: wp(68),
                }}>
                {currentContent.subtitle}
              </Text>
            </Animated.View>
          </View>

          <View className="w-full flex-col items-center justify-end rounded-[40px] px-6 pt-4">
            <SonariSplashButton>
              <SonariIcon name="ArrowRight" className="size-5.5 text-white" />
            </SonariSplashButton>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
