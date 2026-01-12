import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

interface AppContextType {
    hasCompletedOnboarding: boolean;
    setHasCompletedOnboarding: (value: boolean) => void;
    totalSessions: number;
    totalMinutes: number;
    currentStreak: number;
    longestStreak: number;
    lastSessionDate: string | null;
    recordSession: (durationSeconds: number) => void;
    isLoading: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEYS = {
    ONBOARDING: '@478:onboarding',
    STATS: '@478:stats',
};

interface Stats {
    totalSessions: number;
    totalMinutes: number;
    currentStreak: number;
    longestStreak: number;
    lastSessionDate: string | null;
}

const DEFAULT_STATS: Stats = {
    totalSessions: 0,
    totalMinutes: 0,
    currentStreak: 0,
    longestStreak: 0,
    lastSessionDate: null,
};

export function AppProvider({ children }: { children: ReactNode }) {
    const [hasCompletedOnboarding, setOnboarding] = useState(false);
    const [stats, setStats] = useState<Stats>(DEFAULT_STATS);
    const [isLoading, setIsLoading] = useState(true);

    // Load persisted data
    useEffect(() => {
        const load = async () => {
            try {
                const [onboardingStr, statsStr] = await Promise.all([
                    AsyncStorage.getItem(STORAGE_KEYS.ONBOARDING),
                    AsyncStorage.getItem(STORAGE_KEYS.STATS),
                ]);

                if (onboardingStr === 'true') {
                    setOnboarding(true);
                }

                if (statsStr) {
                    setStats(JSON.parse(statsStr));
                }
            } catch (e) {
                console.log('Error loading data:', e);
            } finally {
                setIsLoading(false);
            }
        };
        load();
    }, []);

    const setHasCompletedOnboarding = async (value: boolean) => {
        setOnboarding(value);
        try {
            await AsyncStorage.setItem(STORAGE_KEYS.ONBOARDING, value ? 'true' : 'false');
        } catch (e) { }
    };

    const recordSession = async (durationSeconds: number) => {
        const today = new Date().toISOString().split('T')[0];
        const minutes = Math.round(durationSeconds / 60);

        setStats(prev => {
            const isNewDay = prev.lastSessionDate !== today;
            const isConsecutiveDay = prev.lastSessionDate && isConsecutiveDate(prev.lastSessionDate, today);

            const newStreak = isNewDay
                ? (isConsecutiveDay ? prev.currentStreak + 1 : 1)
                : prev.currentStreak;

            const newStats: Stats = {
                totalSessions: prev.totalSessions + 1,
                totalMinutes: prev.totalMinutes + minutes,
                currentStreak: newStreak,
                longestStreak: Math.max(prev.longestStreak, newStreak),
                lastSessionDate: today,
            };

            // Persist
            AsyncStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(newStats)).catch(() => { });

            return newStats;
        });
    };

    return (
        <AppContext.Provider value={{
            hasCompletedOnboarding,
            setHasCompletedOnboarding,
            ...stats,
            recordSession,
            isLoading,
        }}>
            {children}
        </AppContext.Provider>
    );
}

function isConsecutiveDate(prev: string, current: string): boolean {
    const prevDate = new Date(prev);
    const currDate = new Date(current);
    const diffTime = currDate.getTime() - prevDate.getTime();
    const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
    return diffDays === 1;
}

export function useApp() {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useApp must be used within an AppProvider');
    }
    return context;
}
