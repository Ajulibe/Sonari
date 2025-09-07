import React from 'react';
import { SonariBackgroundLines } from './sonari-background-lines';
import { Text } from 'react-native';

export default function SonariBackgroundLinesDemo() {
  return (
    <SonariBackgroundLines className="flex w-full flex-col items-center justify-center px-4">
      <Text className="relative z-20 bg-gradient-to-b from-neutral-900 to-neutral-700 bg-clip-text py-2 text-center font-sans text-2xl font-bold tracking-tight text-transparent dark:from-neutral-600 dark:to-white md:py-10 md:text-4xl lg:text-7xl">
        Sanjana Airlines,{'\n'}Sajana Textiles.
      </Text>
      <Text className="mx-auto max-w-xl text-center text-sm text-neutral-700 dark:text-neutral-400 md:text-lg">
        Get the best advices from our experts, including expert artists, painters, marathon
        enthusiasts and RDX, totally free.
      </Text>
    </SonariBackgroundLines>
  );
}
