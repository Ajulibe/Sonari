import type { ButtonProps } from './sonari-button';
import React from 'react';
import { SonariButton } from './sonari-button';
import { View } from 'react-native';
import { cn } from '@/lib/utils';
import { wp } from '@/utils/responsive';

interface SonariSplashButtonProps extends Omit<ButtonProps, 'variant'> {
  variant?: 'default' | 'outline';
}

function SonariSplashButton({
  className,
  variant = 'default',
  children,
  ...props
}: SonariSplashButtonProps) {
  return (
    <View
      className={cn('flex-col items-center justify-center rounded-[100px] bg-primary/20 p-1')}
      style={{
        width: wp(40, 158, 200),
        height: wp(17, 68, 85),
        shadowColor: '#000',
        shadowOffset: {
          width: 0,
          height: 4,
        },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 8,
      }}>
      <SonariButton
        variant={variant === 'outline' ? 'brandOutline' : 'splash'}
        size="xl"
        className={cn('rounded-[100px]', className)}
        style={{
          width: wp(38, 150, 190),
          height: wp(15, 60, 75),
        }}
        {...props}>
        {children}
      </SonariButton>
    </View>
  );
}

export { SonariSplashButton };
export type { SonariSplashButtonProps };
