import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withRepeat,
    withSequence,
    withTiming
} from 'react-native-reanimated';

interface GlitchTextProps {
    text: string;
    style?: any;
}

export const GlitchText: React.FC<GlitchTextProps> = ({ text, style }) => {
    const translateX1 = useSharedValue(0);
    const translateX2 = useSharedValue(0);
    const opacity = useSharedValue(1);

    useEffect(() => {
        translateX1.value = withRepeat(
            withSequence(
                withDelay(Math.random() * 2000, withTiming(-2, { duration: 50 })),
                withTiming(2, { duration: 50 }),
                withTiming(0, { duration: 50 })
            ),
            -1,
            true
        );
        translateX2.value = withRepeat(
            withSequence(
                withDelay(Math.random() * 2000 + 100, withTiming(2, { duration: 50 })),
                withTiming(-2, { duration: 50 }),
                withTiming(0, { duration: 50 })
            ),
            -1,
            true
        );
        opacity.value = withRepeat(
            withSequence(
                withDelay(Math.random() * 3000, withTiming(0.8, { duration: 50 })),
                withTiming(1, { duration: 50 })
            ),
            -1,
            true
        );
    }, []);

    const glitchStyle1 = useAnimatedStyle(() => ({
        transform: [{ translateX: translateX1.value }],
        opacity: opacity.value,
        position: 'absolute',
        color: '#ff00ff',
        left: -1,
        top: 0,
    }));

    const glitchStyle2 = useAnimatedStyle(() => ({
        transform: [{ translateX: translateX2.value }],
        opacity: opacity.value,
        position: 'absolute',
        color: '#00ffff',
        left: 1,
        top: 0,
    }));

    return (
        <View>
            <Animated.Text style={[style, glitchStyle1]}>{text}</Animated.Text>
            <Animated.Text style={[style, glitchStyle2]}>{text}</Animated.Text>
            <Text style={[style, { color: '#ffffff' }]}>{text}</Text>
        </View>
    );
};

const styles = StyleSheet.create({});
