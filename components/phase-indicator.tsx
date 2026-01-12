import { useColors } from '@/contexts/theme-context';
import React from 'react';
import { StyleSheet, View } from 'react-native';

interface PhaseIndicatorProps {
    currentPhase: 'idle' | 'inhale' | 'hold' | 'exhale';
    isActive: boolean;
}

const PHASES = ['inhale', 'hold', 'exhale'] as const;

export function PhaseIndicator({ currentPhase, isActive }: PhaseIndicatorProps) {
    const colors = useColors();

    return (
        <View style={styles.container}>
            {PHASES.map((phase, index) => {
                const isCurrentPhase = isActive && currentPhase === phase;
                const isPastPhase = isActive && PHASES.indexOf(currentPhase as typeof PHASES[number]) > index;

                return (
                    <React.Fragment key={phase}>
                        <View
                            style={[
                                styles.dot,
                                {
                                    backgroundColor: isCurrentPhase
                                        ? colors.primary
                                        : isPastPhase
                                            ? colors.primaryMuted
                                            : colors.borderMuted,
                                    transform: [{ scale: isCurrentPhase ? 1.3 : 1 }],
                                },
                            ]}
                        />
                        {index < PHASES.length - 1 && (
                            <View
                                style={[
                                    styles.connector,
                                    {
                                        backgroundColor: isPastPhase
                                            ? colors.primaryMuted
                                            : colors.borderMuted
                                    }
                                ]}
                            />
                        )}
                    </React.Fragment>
                );
            })}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 24,
    },
    dot: {
        width: 10,
        height: 10,
        borderRadius: 5,
    },
    connector: {
        width: 32,
        height: 2,
        marginHorizontal: 8,
    },
});
