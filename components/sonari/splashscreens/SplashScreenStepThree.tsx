import React, { useState } from 'react';
import { Text, View } from 'react-native';

import { Circle } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SonariAnimatedImageGrid } from '@/components/ui/sonari/sonari-animated-image-grid';
import { SonariAnimationTrigger } from '@/components/ui/sonari/sonari-animation-trigger';
import SonariIcon from '@/components/ui/sonari/sonari-icons';
import { SonariSplashButton } from '@/components/ui/sonari/sonari-splash-button';
import { wp } from '@/utils/responsive';

export default function SplashScreenThree() {
  const [shouldAnimate, setShouldAnimate] = useState(false);

  const handleAnimationTrigger = () => {
    setShouldAnimate(false);
    setTimeout(() => {
      setShouldAnimate(true);
    }, 50);
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <SonariAnimationTrigger onTrigger={handleAnimationTrigger} />
      <View className="w-full flex-1 flex-col items-center justify-between p-2">
        <View className="w-full flex-1 flex-col items-center justify-start gap-6">
          <SonariAnimatedImageGrid shouldAnimate={shouldAnimate} />

          <View className="flex flex-row items-center justify-start gap-1">
            <Circle size={10} className="text-foreground" fill="currentColor" />
            <Circle size={8} className="text-foreground" fill="currentColor" />
            <Circle size={8} className="text-muted-foreground" />
          </View>
        </View>

        <View className="flex w-full flex-col items-center justify-start gap-8">
          <View className="flex flex-col items-center justify-start gap-4 text-center">
            <Text
              className="text-center font-inter-semibold font-semibold leading-[48px] tracking-[-1.92px]"
              style={{
                fontSize: wp(12, 32, 64),
              }}>
              <Text className="text-foreground">Simply </Text>
              <Text className="text-primary">music</Text>
              <Text className="text-foreground">, no effort.</Text>
            </Text>

            <Text
              className="text-center font-inter-medium font-medium leading-normal tracking-[-0.64px] text-muted-foreground"
              style={{
                fontSize: wp(4, 14, 20),
                width: wp(65),
              }}>
              Whether you&apos;re on the move or winding down, your music adapts in real-time.
            </Text>
          </View>

          <View className="w-full flex-col items-center justify-end gap-2 rounded-[40px] px-6 pb-14 pt-0">
            <SonariSplashButton>
              <SonariIcon name="ArrowRight" className="size-5.5 text-white" />
            </SonariSplashButton>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
