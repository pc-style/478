import { DarkTheme, DefaultTheme, ThemeProvider as NavigationThemeProvider } from '@react-navigation/native';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import 'react-native-reanimated';

import { AppProvider, useApp } from '@/contexts/app-context';
import { ThemeProvider, useTheme } from '@/contexts/theme-context';

const LightNavTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#f8faf9',
    card: '#ffffff',
    text: '#2a3531',
    border: '#d1d9c7',
    primary: '#7a8f60',
  },
};

const DarkNavTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: '#0a0f0d',
    card: '#2a3531',
    text: '#faf5eb',
    border: '#32403a',
    primary: '#96a87d',
  },
};

function RootLayoutNav() {
  const { isDark } = useTheme();
  const { hasCompletedOnboarding, isLoading } = useApp();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    const inOnboarding = segments[0] as string === 'onboarding';

    if (!hasCompletedOnboarding && !inOnboarding) {
      router.replace('/onboarding' as any);
    } else if (hasCompletedOnboarding && inOnboarding) {
      router.replace('/(tabs)' as any);
    }
  }, [hasCompletedOnboarding, segments, isLoading]);

  if (isLoading) {
    return (
      <View style={[styles.loading, { backgroundColor: isDark ? '#0a0f0d' : '#f8faf9' }]}>
        <ActivityIndicator size="small" color="#7a8f60" />
      </View>
    );
  }

  return (
    <NavigationThemeProvider value={isDark ? DarkNavTheme : LightNavTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="modal"
          options={{
            presentation: 'modal',
            title: 'Info',
            headerShown: true,
          }}
        />
      </Stack>
      <StatusBar style={isDark ? 'light' : 'dark'} />
    </NavigationThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <AppProvider>
        <RootLayoutNav />
      </AppProvider>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
