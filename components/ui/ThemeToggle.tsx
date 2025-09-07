import { Moon, Sun } from 'lucide-react-native';
import { Text, TouchableOpacity, View } from 'react-native';

import { useTheme } from '@/context/ThemeContext';

export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <View className="absolute bottom-4 right-4 z-50">
      <TouchableOpacity
        onPress={toggleTheme}
        className="flex h-14 w-14 flex-row items-center justify-center rounded-full border-2 border-background bg-primary shadow-lg"
        style={{
          shadowColor: '#000',
          shadowOffset: {
            width: 0,
            height: 4,
          },
          shadowOpacity: 0.3,
          shadowRadius: 4.65,
          elevation: 8,
        }}>
        <View className="flex flex-col items-center justify-center">
          {isDark ? (
            <Sun size={18} className="text-primary-foreground" />
          ) : (
            <Moon size={18} className="text-primary-foreground" />
          )}
          <Text className="mt-0.5 text-xs font-medium text-primary-foreground">
            {isDark ? 'L' : 'D'}
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}
