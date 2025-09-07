import { Text, View } from 'react-native';

import React from 'react';
import { SonariButton } from './sonari-button';

interface SonariAnimationTriggerProps {
  onTrigger: () => void;
}

function SonariAnimationTrigger({ onTrigger }: SonariAnimationTriggerProps) {
  const handleTrigger = () => {
    onTrigger();
  };

  return (
    <View className="absolute right-4 top-16 z-50">
      <SonariButton variant="outline" size="sm" onPress={handleTrigger}>
        <Text className="text-xs font-medium">Animate</Text>
      </SonariButton>
    </View>
  );
}

export { SonariAnimationTrigger };
export type { SonariAnimationTriggerProps };
