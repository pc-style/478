import { Colors } from '@/constants/theme';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { Appearance, useColorScheme as useSystemColorScheme } from 'react-native';

type ThemeMode = 'light' | 'dark' | 'system';
type ColorScheme = 'light' | 'dark';

interface ThemeContextType {
    mode: ThemeMode;
    colorScheme: ColorScheme;
    colors: typeof Colors.light;
    setMode: (mode: ThemeMode) => void;
    isDark: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
    children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
    const systemColorScheme = useSystemColorScheme();
    const [mode, setMode] = useState<ThemeMode>('system');

    const colorScheme: ColorScheme =
        mode === 'system'
            ? (systemColorScheme ?? 'light')
            : mode;

    const colors = Colors[colorScheme];
    const isDark = colorScheme === 'dark';

    useEffect(() => {
        const subscription = Appearance.addChangeListener(({ colorScheme }) => {
            // Re-render when system theme changes (only matters if mode is 'system')
        });
        return () => subscription.remove();
    }, []);

    return (
        <ThemeContext.Provider value={{ mode, colorScheme, colors, setMode, isDark }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
}

export function useColors() {
    const { colors } = useTheme();
    return colors;
}
