import { ScrollView, TouchableOpacity, View } from 'react-native';

import { EmailLoginToggle } from '@/components/auth/EmailLoginToggle';
import { Feather } from '@expo/vector-icons';
import { Link } from 'expo-router';
import React from 'react';
import { Separator } from '@/components/auth/Separator';
import { SocialLoginButtons } from '@/components/auth/SocialLoginButtons';
import SplashScreenStepOne from '@/components/sonari/splashscreens/SplashScreenStepOne';
import { Text } from '@/components/ui/text';
import { useIconColors } from '@/hooks/useIconColors';
import { useTranslation } from '@/hooks/useTranslation';

export default function WelcomeScreen() {
  const { t } = useTranslation();
  const iconColors = useIconColors();

  return (
    <View className="flex-1 bg-background">
      <SplashScreenStepOne />
      {/* <ScrollView
        className="flex-1"
        contentContainerStyle={{ minHeight: '100%' }}
        showsVerticalScrollIndicator={false}>
        <View className="flex-1 px-6 pb-8 pt-20">
          <View className="mb-16 items-center">
            <View className="bg-primary/10 mb-8 h-20 w-20 items-center justify-center rounded-3xl">
              <Feather name="smartphone" size={36} color={iconColors.primary} />
            </View>

            <Text className="text-foreground mb-3 text-center text-3xl font-bold tracking-tight">
              {t('welcome.title') || 'Bienvenue'}
            </Text>

            <Text className="text-muted-foreground max-w-xs text-center text-base">
              {t('welcome.subtitle')}
            </Text>
          </View>
        </View>

        <View className="gap-6 px-6 pb-8">
          <SocialLoginButtons />

          <Separator />

          <EmailLoginToggle />

          <View className="mt-3 items-center">
            <Text className="text-muted-foreground mb-2 text-sm">{t('welcome.noAccount')}</Text>
            <Link href="/sign-up" asChild>
              <TouchableOpacity className="px-4 py-2">
                <Text className="text-primary text-base font-semibold">{t('welcome.signUp')}</Text>
              </TouchableOpacity>
            </Link>
          </View>
        </View>
      </ScrollView> */}
    </View>
  );
}
