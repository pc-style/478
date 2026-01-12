import { HapticTab } from '@/components/haptic-tab';
import { useTheme } from '@/contexts/theme-context';
import { BlurView } from 'expo-blur';
import { Tabs } from 'expo-router';
import { Settings, Wind } from 'lucide-react-native';
import React from 'react';
import { StyleSheet } from 'react-native';

export default function TabLayout() {
  const { isDark } = useTheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: isDark ? 'rgba(255,255,255,0.9)' : 'rgba(0,0,0,0.8)',
        tabBarInactiveTintColor: isDark ? 'rgba(255,255,255,0.35)' : 'rgba(0,0,0,0.3)',
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: {
          position: 'absolute',
          backgroundColor: 'transparent',
          borderTopWidth: 0,
          elevation: 0,
          height: 85,
          paddingBottom: 30,
        },
        tabBarBackground: () => (
          <BlurView
            intensity={isDark ? 40 : 70}
            tint={isDark ? 'dark' : 'light'}
            style={StyleSheet.absoluteFill}
          />
        ),
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '500',
          letterSpacing: 1,
          marginTop: 2,
        },
        tabBarIconStyle: {
          marginTop: 8,
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'breathe',
          tabBarIcon: ({ color }) => (
            <Wind size={22} color={color} strokeWidth={1.5} />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'settings',
          tabBarIcon: ({ color }) => (
            <Settings size={22} color={color} strokeWidth={1.5} />
          ),
        }}
      />
    </Tabs>
  );
}
