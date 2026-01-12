/**
 * Breathe 478 - Eco-Themed Color Palette
 * Ultra calm, nature-inspired design system
 */

import { Platform } from 'react-native';

// Eco-themed colors
const sage = {
  50: '#f6f7f4',
  100: '#e8ebe3',
  200: '#d1d9c7',
  300: '#b4c2a3',
  400: '#96a87d',
  500: '#7a8f60',
  600: '#5f724a',
  700: '#4a593c',
  800: '#3d4833',
  900: '#343d2d',
};

const forest = {
  50: '#f3f5f4',
  100: '#e0e6e3',
  200: '#c3cfc8',
  300: '#9eb3a6',
  400: '#769382',
  500: '#5a7768',
  600: '#475f54',
  700: '#3b4d45',
  800: '#32403a',
  900: '#2a3531',
  950: '#1a2420',
};

const warmWhite = {
  50: '#fefdfb',
  100: '#fdfaf5',
  200: '#faf5eb',
  300: '#f5ede0',
  400: '#ede0cc',
};

const charcoal = {
  50: '#f6f6f6',
  100: '#e7e7e7',
  200: '#d1d1d1',
  300: '#b0b0b0',
  400: '#888888',
  500: '#6d6d6d',
  600: '#5d5d5d',
  700: '#4f4f4f',
  800: '#454545',
  900: '#3d3d3d',
  950: '#1a1a1a',
};

export const Colors = {
  light: {
    // Core
    background: warmWhite[100],
    surface: '#ffffff',
    surfaceElevated: warmWhite[50],

    // Text
    text: forest[900],
    textSecondary: forest[600],
    textMuted: forest[400],

    // Accent
    primary: sage[500],
    primaryMuted: sage[200],
    accent: forest[500],

    // UI
    border: sage[200],
    borderMuted: sage[100],
    icon: forest[500],
    iconMuted: forest[300],

    // Tab bar
    tabBar: 'rgba(255, 255, 255, 0.92)',
    tabIconDefault: forest[400],
    tabIconSelected: sage[600],

    // Breathing circle
    circleGlow: 'rgba(122, 143, 96, 0.15)',
    circleStroke: sage[400],
    circleFill: 'rgba(122, 143, 96, 0.08)',
  },
  dark: {
    // Core
    background: forest[950],
    surface: forest[900],
    surfaceElevated: forest[800],

    // Text
    text: warmWhite[200],
    textSecondary: warmWhite[300],
    textMuted: charcoal[400],

    // Accent
    primary: sage[400],
    primaryMuted: forest[700],
    accent: sage[300],

    // UI
    border: forest[800],
    borderMuted: forest[900],
    icon: sage[400],
    iconMuted: forest[600],

    // Tab bar
    tabBar: 'rgba(26, 36, 32, 0.95)',
    tabIconDefault: charcoal[500],
    tabIconSelected: sage[400],

    // Breathing circle
    circleGlow: 'rgba(150, 168, 125, 0.12)',
    circleStroke: sage[500],
    circleFill: 'rgba(150, 168, 125, 0.06)',
  },
};

export const Fonts = Platform.select({
  ios: {
    regular: 'System',
    medium: 'System',
    semibold: 'System',
    light: 'System',
    thin: 'System',
    mono: 'SF Mono',
  },
  default: {
    regular: 'System',
    medium: 'System',
    semibold: 'System',
    light: 'System',
    thin: 'System',
    mono: 'monospace',
  },
});

export const Typography = {
  largeTitle: {
    fontSize: 34,
    lineHeight: 41,
    fontWeight: '700' as const,
    letterSpacing: 0.37,
  },
  title1: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '600' as const,
    letterSpacing: 0.36,
  },
  title2: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '600' as const,
    letterSpacing: 0.35,
  },
  title3: {
    fontSize: 20,
    lineHeight: 25,
    fontWeight: '600' as const,
    letterSpacing: 0.38,
  },
  headline: {
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '600' as const,
    letterSpacing: -0.41,
  },
  body: {
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '400' as const,
    letterSpacing: -0.41,
  },
  callout: {
    fontSize: 16,
    lineHeight: 21,
    fontWeight: '400' as const,
    letterSpacing: -0.32,
  },
  subheadline: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '400' as const,
    letterSpacing: -0.24,
  },
  footnote: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '400' as const,
    letterSpacing: -0.08,
  },
  caption1: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '400' as const,
    letterSpacing: 0,
  },
  caption2: {
    fontSize: 11,
    lineHeight: 13,
    fontWeight: '400' as const,
    letterSpacing: 0.07,
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};
