import { Typography } from '@/constants/theme';
import { useColors } from '@/contexts/theme-context';
import React, { useEffect, useMemo } from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import Animated, {
    Easing,
    interpolate,
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withRepeat,
    withSequence,
    withTiming
} from 'react-native-reanimated';

interface BreathingCircleProps {
    phase: 'idle' | 'inhale' | 'hold' | 'exhale';
    isActive: boolean;
    countdown: number;
}

const { width, height } = Dimensions.get('window');
const CIRCLE_SIZE = Math.min(width, height) * 0.55;
const MIN_SCALE = 0.55;
const MAX_SCALE = 1.0;
const NUM_RINGS = 5;
const NUM_PARTICLES = 24;
const NUM_WAVES = 3;

// Floating particles that orbit around the breathing circle
function FloatingParticles({
    progress,
    isActive,
    colors
}: {
    progress: any; // SharedValue<number>
    isActive: boolean;
    colors: ReturnType<typeof useColors>;
}) {
    const particles = useMemo(() =>
        Array.from({ length: NUM_PARTICLES }, (_, i) => ({
            id: i,
            angle: (i / NUM_PARTICLES) * Math.PI * 2,
            distance: CIRCLE_SIZE * 0.5 + Math.random() * 40 + 20,
            size: 3 + Math.random() * 4,
            speed: 0.5 + Math.random() * 0.5,
            delay: Math.random() * 2000,
        })),
        []
    );

    return (
        <>
            {particles.map((particle) => (
                <Particle
                    key={particle.id}
                    particle={particle}
                    progress={progress}
                    isActive={isActive}
                    colors={colors}
                />
            ))}
        </>
    );
}

function Particle({
    particle,
    progress,
    isActive,
    colors,
}: {
    particle: { angle: number; distance: number; size: number; speed: number; delay: number };
    progress: any; // SharedValue<number>
    isActive: boolean;
    colors: ReturnType<typeof useColors>;
}) {
    const opacity = useSharedValue(0);
    const floatOffset = useSharedValue(0);

    useEffect(() => {
        if (isActive) {
            opacity.value = withDelay(
                particle.delay,
                withTiming(0.6, { duration: 1000 })
            );
            floatOffset.value = withRepeat(
                withSequence(
                    withTiming(10, { duration: 2000 + Math.random() * 1000, easing: Easing.inOut(Easing.sin) }),
                    withTiming(-10, { duration: 2000 + Math.random() * 1000, easing: Easing.inOut(Easing.sin) })
                ),
                -1,
                true
            );
        } else {
            opacity.value = withTiming(0, { duration: 500 });
        }
    }, [isActive]);

    const animatedStyle = useAnimatedStyle(() => {
        const scale = interpolate(progress.value, [0, 1], [MIN_SCALE, MAX_SCALE]);
        const dynamicDistance = particle.distance * scale + floatOffset.value;
        const rotation = particle.angle + progress.value * particle.speed * Math.PI * 0.5;

        const x = Math.cos(rotation) * dynamicDistance;
        const y = Math.sin(rotation) * dynamicDistance;

        return {
            transform: [
                { translateX: x },
                { translateY: y },
                { scale: interpolate(progress.value, [0, 0.5, 1], [0.8, 1.2, 0.8]) },
            ],
            opacity: opacity.value * interpolate(progress.value, [0, 0.5, 1], [0.4, 1, 0.4]),
        };
    });

    return (
        <Animated.View
            style={[
                styles.particle,
                {
                    width: particle.size,
                    height: particle.size,
                    borderRadius: particle.size / 2,
                    backgroundColor: colors.primary,
                },
                animatedStyle,
            ]}
        />
    );
}

// Concentric pulsing rings
function PulsingRings({
    progress,
    isActive,
    colors,
}: {
    progress: any; // SharedValue<number>
    isActive: boolean;
    colors: ReturnType<typeof useColors>;
}) {
    const rings = useMemo(() =>
        Array.from({ length: NUM_RINGS }, (_, i) => ({
            id: i,
            delay: i * 150,
            baseScale: 1 + i * 0.15,
        })),
        []
    );

    return (
        <>
            {rings.map((ring) => (
                <Ring
                    key={ring.id}
                    ring={ring}
                    progress={progress}
                    isActive={isActive}
                    colors={colors}
                />
            ))}
        </>
    );
}

function Ring({
    ring,
    progress,
    isActive,
    colors,
}: {
    ring: { delay: number; baseScale: number };
    progress: any; // SharedValue<number>
    isActive: boolean;
    colors: ReturnType<typeof useColors>;
}) {
    const pulse = useSharedValue(0);
    const opacity = useSharedValue(0);

    useEffect(() => {
        if (isActive) {
            opacity.value = withDelay(ring.delay, withTiming(1, { duration: 800 }));
            pulse.value = withDelay(
                ring.delay,
                withRepeat(
                    withSequence(
                        withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.sin) }),
                        withTiming(0, { duration: 2000, easing: Easing.inOut(Easing.sin) })
                    ),
                    -1,
                    true
                )
            );
        } else {
            opacity.value = withTiming(0, { duration: 500 });
            pulse.value = withTiming(0, { duration: 500 });
        }
    }, [isActive]);

    const animatedStyle = useAnimatedStyle(() => {
        const baseScale = interpolate(progress.value, [0, 1], [MIN_SCALE, MAX_SCALE]);
        const pulseScale = interpolate(pulse.value, [0, 1], [0.98, 1.02]);
        const scale = ring.baseScale * baseScale * pulseScale;

        return {
            transform: [{ scale }],
            opacity: opacity.value * interpolate(ring.baseScale, [1, 1.6], [0.3, 0.05]),
            borderColor: colors.circleStroke,
        };
    });

    return (
        <Animated.View
            style={[
                styles.ring,
                {
                    width: CIRCLE_SIZE,
                    height: CIRCLE_SIZE,
                    borderRadius: CIRCLE_SIZE / 2,
                },
                animatedStyle,
            ]}
        />
    );
}

// Organic morphing blob background
function OrganicBlob({
    progress,
    isActive,
    colors,
}: {
    progress: any; // SharedValue<number>
    isActive: boolean;
    colors: ReturnType<typeof useColors>;
}) {
    const morph = useSharedValue(0);
    const opacity = useSharedValue(0);

    useEffect(() => {
        if (isActive) {
            opacity.value = withTiming(1, { duration: 1000 });
            morph.value = withRepeat(
                withSequence(
                    withTiming(1, { duration: 4000, easing: Easing.inOut(Easing.cubic) }),
                    withTiming(0, { duration: 4000, easing: Easing.inOut(Easing.cubic) })
                ),
                -1,
                true
            );
        } else {
            opacity.value = withTiming(0, { duration: 500 });
        }
    }, [isActive]);

    const blobStyle = useAnimatedStyle(() => {
        const scale = interpolate(progress.value, [0, 1], [MIN_SCALE * 0.9, MAX_SCALE * 1.1]);
        const borderRadius1 = interpolate(morph.value, [0, 1], [45, 55]);
        const borderRadius2 = interpolate(morph.value, [0, 1], [55, 45]);

        return {
            transform: [
                { scale },
                { rotate: `${morph.value * 10}deg` },
            ],
            borderTopLeftRadius: `${borderRadius1}%`,
            borderTopRightRadius: `${borderRadius2}%`,
            borderBottomLeftRadius: `${borderRadius2}%`,
            borderBottomRightRadius: `${borderRadius1}%`,
            opacity: opacity.value * 0.15,
        };
    });

    return (
        <Animated.View
            style={[
                styles.blob,
                {
                    width: CIRCLE_SIZE * 1.2,
                    height: CIRCLE_SIZE * 1.2,
                    backgroundColor: colors.primary,
                },
                blobStyle,
            ]}
        />
    );
}

// Ambient wave background
function AmbientWaves({
    progress,
    isActive,
    colors,
}: {
    progress: any; // SharedValue<number>
    isActive: boolean;
    colors: ReturnType<typeof useColors>;
}) {
    const waves = useMemo(() =>
        Array.from({ length: NUM_WAVES }, (_, i) => ({
            id: i,
            size: CIRCLE_SIZE * (1.5 + i * 0.3),
            delay: i * 600,
            duration: 8000 + i * 2000,
        })),
        []
    );

    return (
        <>
            {waves.map((wave) => (
                <Wave
                    key={wave.id}
                    wave={wave}
                    isActive={isActive}
                    colors={colors}
                />
            ))}
        </>
    );
}

function Wave({
    wave,
    isActive,
    colors,
}: {
    wave: { size: number; delay: number; duration: number };
    isActive: boolean;
    colors: ReturnType<typeof useColors>;
}) {
    const scale = useSharedValue(0.8);
    const opacity = useSharedValue(0);

    useEffect(() => {
        if (isActive) {
            scale.value = withDelay(
                wave.delay,
                withRepeat(
                    withSequence(
                        withTiming(1.2, { duration: wave.duration, easing: Easing.inOut(Easing.sin) }),
                        withTiming(0.8, { duration: wave.duration, easing: Easing.inOut(Easing.sin) })
                    ),
                    -1,
                    true
                )
            );
            opacity.value = withDelay(wave.delay, withTiming(0.08, { duration: 1500 }));
        } else {
            scale.value = withTiming(0.8, { duration: 500 });
            opacity.value = withTiming(0, { duration: 500 });
        }
    }, [isActive]);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
        opacity: opacity.value,
    }));

    return (
        <Animated.View
            style={[
                styles.wave,
                {
                    width: wave.size,
                    height: wave.size,
                    borderRadius: wave.size / 2,
                    borderColor: colors.primary,
                },
                animatedStyle,
            ]}
        />
    );
}

// Main component
export function BreathingCircle({ phase, isActive, countdown }: BreathingCircleProps) {
    const colors = useColors();
    const progress = useSharedValue(0);
    const innerGlow = useSharedValue(0.3);
    const textOpacity = useSharedValue(1);

    useEffect(() => {
        if (!isActive) {
            progress.value = withTiming(0, { duration: 800, easing: Easing.out(Easing.cubic) });
            innerGlow.value = withTiming(0.3, { duration: 800 });
            return;
        }

        switch (phase) {
            case 'inhale':
                progress.value = withTiming(1, { duration: 4000, easing: Easing.inOut(Easing.cubic) });
                innerGlow.value = withTiming(0.8, { duration: 4000 });
                break;
            case 'hold':
                innerGlow.value = withRepeat(
                    withSequence(
                        withTiming(0.9, { duration: 1000, easing: Easing.inOut(Easing.sin) }),
                        withTiming(0.7, { duration: 1000, easing: Easing.inOut(Easing.sin) })
                    ),
                    -1,
                    true
                );
                break;
            case 'exhale':
                progress.value = withTiming(0, { duration: 8000, easing: Easing.inOut(Easing.cubic) });
                innerGlow.value = withTiming(0.3, { duration: 8000 });
                break;
        }
    }, [phase, isActive]);

    // Animate text on phase change
    useEffect(() => {
        textOpacity.value = withSequence(
            withTiming(0, { duration: 150 }),
            withTiming(1, { duration: 300 })
        );
    }, [phase]);

    const mainCircleStyle = useAnimatedStyle(() => {
        const scale = interpolate(progress.value, [0, 1], [MIN_SCALE, MAX_SCALE]);

        return {
            transform: [{ scale }],
        };
    });

    const innerGlowStyle = useAnimatedStyle(() => ({
        opacity: innerGlow.value,
        transform: [
            { scale: interpolate(innerGlow.value, [0.3, 0.9], [0.85, 0.95]) },
        ],
    }));

    const textStyle = useAnimatedStyle(() => ({
        opacity: textOpacity.value,
        transform: [{ scale: interpolate(textOpacity.value, [0, 1], [0.9, 1]) }],
    }));

    const getPhaseText = () => {
        switch (phase) {
            case 'inhale': return 'breathe in';
            case 'hold': return 'hold';
            case 'exhale': return 'release';
            default: return 'ready';
        }
    };

    return (
        <View style={styles.container}>
            {/* Background waves */}
            <AmbientWaves progress={progress} isActive={isActive} colors={colors} />

            {/* Organic blob */}
            <OrganicBlob progress={progress} isActive={isActive} colors={colors} />

            {/* Pulsing rings */}
            <PulsingRings progress={progress} isActive={isActive} colors={colors} />

            {/* Floating particles */}
            <FloatingParticles progress={progress} isActive={isActive} colors={colors} />

            {/* Main circle */}
            <Animated.View
                style={[
                    styles.circle,
                    {
                        backgroundColor: colors.circleFill,
                        borderColor: colors.circleStroke,
                        shadowColor: colors.primary,
                    },
                    mainCircleStyle,
                ]}
            >
                {/* Inner glow */}
                <Animated.View
                    style={[
                        styles.innerGlow,
                        { backgroundColor: colors.circleGlow },
                        innerGlowStyle,
                    ]}
                />

                {/* Text content */}
                <Animated.View style={[styles.textContainer, textStyle]}>
                    <Animated.Text
                        style={[
                            styles.phaseText,
                            { color: colors.text },
                            Typography.title2,
                        ]}
                    >
                        {getPhaseText()}
                    </Animated.Text>

                    {isActive && (
                        <Animated.Text
                            style={[
                                styles.countdown,
                                { color: colors.textSecondary },
                            ]}
                        >
                            {countdown}
                        </Animated.Text>
                    )}
                </Animated.View>
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: CIRCLE_SIZE * 2,
        height: CIRCLE_SIZE * 2,
        justifyContent: 'center',
        alignItems: 'center',
    },
    circle: {
        width: CIRCLE_SIZE,
        height: CIRCLE_SIZE,
        borderRadius: CIRCLE_SIZE / 2,
        borderWidth: 1.5,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    innerGlow: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        borderRadius: CIRCLE_SIZE / 2,
    },
    textContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    phaseText: {
        textAlign: 'center',
        letterSpacing: 3,
        textTransform: 'lowercase',
        fontWeight: '300',
    },
    countdown: {
        marginTop: 12,
        fontSize: 56,
        fontWeight: '200',
        fontVariant: ['tabular-nums'],
        letterSpacing: -2,
    },
    particle: {
        position: 'absolute',
    },
    ring: {
        position: 'absolute',
        borderWidth: 1,
    },
    blob: {
        position: 'absolute',
    },
    wave: {
        position: 'absolute',
        borderWidth: 1,
    },
});
