import { useColors } from '@/contexts/theme-context';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
} from 'react-native-reanimated';

interface GradientOrbProps {
    isActive: boolean;
}

export function GradientOrb({ isActive }: GradientOrbProps) {
    const colors = useColors();
    const rotation = useSharedValue(0);

    React.useEffect(() => {
        rotation.value = withRepeat(
            withTiming(360, { duration: 20000, easing: Easing.linear }),
            -1,
            false
        );
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ rotate: `${rotation.value}deg` }],
        opacity: isActive ? 0.3 : 0.15,
    }));

    return (
        <View style={[styles.container, { pointerEvents: 'none' }]}>
            <Animated.View
                style={[
                    styles.orb,
                    { backgroundColor: colors.primary },
                    animatedStyle,
                ]}
            />
            <Animated.View
                style={[
                    styles.orbSecondary,
                    { backgroundColor: colors.accent },
                    animatedStyle,
                ]}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    orb: {
        position: 'absolute',
        width: 400,
        height: 400,
        borderRadius: 200,
        transform: [{ translateX: -100 }, { translateY: -150 }],
    },
    orbSecondary: {
        position: 'absolute',
        width: 300,
        height: 300,
        borderRadius: 150,
        transform: [{ translateX: 80 }, { translateY: 100 }],
    },
});
