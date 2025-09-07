import type { ButtonProps } from './sonari-button';
import React from 'react';
import { SonariButton } from './sonari-button';
import { View } from 'react-native';
import { cn } from '@/lib/utils';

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
      className={cn(
        'flex-col items-center justify-center rounded-[100px] bg-primary/10',
        'h-[68px] w-[158px] p-1' // Exact Figma dimensions: 158x68 container
      )}>
      <SonariButton
        variant={variant === 'outline' ? 'brandOutline' : 'splash'}
        size="xl"
        className={cn(
          'h-[60px] w-[150px] rounded-[100px]', // Exact Figma dimensions: 150x60 button
          className
        )}
        {...props}>
        {children}
      </SonariButton>
    </View>
  );
}

export { SonariSplashButton };
export type { SonariSplashButtonProps };
