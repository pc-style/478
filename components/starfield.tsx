import { useColors, useTheme } from '@/contexts/theme-context';
import React, { useEffect, useMemo } from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withRepeat,
    withSequence,
    withTiming
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');
const NUM_STARS = 60;
const NUM_SHOOTING_STARS = 3;

interface StarfieldProps {
    isActive: boolean;
}

function Star({
    star,
    isActive,
    colors,
}: {
    star: { x: number; y: number; size: number; delay: number; duration: number };
    isActive: boolean;
    colors: ReturnType<typeof useColors>;
}) {
    const opacity = useSharedValue(0);
    const scale = useSharedValue(0.5);

    useEffect(() => {
        opacity.value = withDelay(
            star.delay,
            withRepeat(
                withSequence(
                    withTiming(0.8, { duration: star.duration, easing: Easing.inOut(Easing.sin) }),
                    withTiming(0.2, { duration: star.duration, easing: Easing.inOut(Easing.sin) })
                ),
                -1,
                true
            )
        );
        scale.value = withDelay(
            star.delay,
            withRepeat(
                withSequence(
                    withTiming(1.2, { duration: star.duration * 1.2, easing: Easing.inOut(Easing.sin) }),
                    withTiming(0.8, { duration: star.duration * 1.2, easing: Easing.inOut(Easing.sin) })
                ),
                -1,
                true
            )
        );
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: isActive ? opacity.value : opacity.value * 0.3,
        transform: [{ scale: scale.value }],
    }));

    return (
        <Animated.View
            style={[
                styles.star,
                {
                    left: star.x,
                    top: star.y,
                    width: star.size,
                    height: star.size,
                    borderRadius: star.size / 2,
                    backgroundColor: colors.primary,
                },
                animatedStyle,
            ]}
        />
    );
}

function ShootingStar({
    delay,
    colors,
}: {
    delay: number;
    colors: ReturnType<typeof useColors>;
}) {
    const translateX = useSharedValue(-100);
    const translateY = useSharedValue(-100);
    const opacity = useSharedValue(0);

    useEffect(() => {
        const animate = () => {
            const startX = Math.random() * width * 0.5;
            const startY = Math.random() * height * 0.3;

            translateX.value = startX;
            translateY.value = startY;

            translateX.value = withDelay(
                delay,
                withRepeat(
                    withSequence(
                        withTiming(startX + 200, { duration: 1500, easing: Easing.out(Easing.quad) }),
                        withTiming(startX, { duration: 0 })
                    ),
                    -1,
                    false
                )
            );

            translateY.value = withDelay(
                delay,
                withRepeat(
                    withSequence(
                        withTiming(startY + 200, { duration: 1500, easing: Easing.out(Easing.quad) }),
                        withTiming(startY, { duration: 0 })
                    ),
                    -1,
                    false
                )
            );

            opacity.value = withDelay(
                delay,
                withRepeat(
                    withSequence(
                        withTiming(0.8, { duration: 200 }),
                        withTiming(0.8, { duration: 800 }),
                        withTiming(0, { duration: 500 }),
                        withTiming(0, { duration: 8000 + Math.random() * 5000 })
                    ),
                    -1,
                    false
                )
            );
        };

        animate();
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [
            { translateX: translateX.value },
            { translateY: translateY.value },
            { rotate: '45deg' },
        ],
        opacity: opacity.value,
    }));

    return (
        <Animated.View
            style={[
                styles.shootingStar,
                { backgroundColor: colors.primary },
                animatedStyle,
            ]}
        />
    );
}

export function Starfield({ isActive }: StarfieldProps) {
    const colors = useColors();
    const { isDark } = useTheme();

    const stars = useMemo(() =>
        Array.from({ length: NUM_STARS }, (_, i) => ({
            id: i,
            x: Math.random() * width,
            y: Math.random() * height,
            size: 1.5 + Math.random() * 2.5,
            delay: Math.random() * 3000,
            duration: 2000 + Math.random() * 3000,
        })),
        []
    );

    const shootingStars = useMemo(() =>
        Array.from({ length: NUM_SHOOTING_STARS }, (_, i) => ({
            id: i,
            delay: i * 5000 + Math.random() * 3000,
        })),
        []
    );

    return (
        <View style={[styles.container, { opacity: isDark ? 1 : 0.4, pointerEvents: 'none' }]}>
            {stars.map((star) => (
                <Star
                    key={star.id}
                    star={star}
                    isActive={isActive}
                    colors={colors}
                />
            ))}
            {shootingStars.map((star) => (
                <ShootingStar
                    key={star.id}
                    delay={star.delay}
                    colors={colors}
                />
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
        overflow: 'hidden',
    },
    star: {
        position: 'absolute',
    },
    shootingStar: {
        position: 'absolute',
        width: 60,
        height: 2,
        borderRadius: 1,
    },
});
