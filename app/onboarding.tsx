import { useApp } from '@/contexts/app-context';
import { useTheme } from '@/contexts/theme-context';
import { LinearGradient } from 'expo-linear-gradient';
import { ChevronRight, Moon, Sparkles, Wind } from 'lucide-react-native';
import React, { useState } from 'react';
import {
    Dimensions,
    Pressable,
    StatusBar,
    StyleSheet,
    View,
} from 'react-native';
import Animated, {
    FadeIn,
    SlideInRight,
    SlideOutLeft,
    useAnimatedStyle,
    useSharedValue,
    withSpring
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

interface OnboardingStep {
    icon: React.ReactNode;
    title: string;
    subtitle: string;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function OnboardingScreen() {
    const { isDark } = useTheme();
    const { setHasCompletedOnboarding } = useApp();
    const [currentStep, setCurrentStep] = useState(0);
    const buttonScale = useSharedValue(1);

    const steps: OnboardingStep[] = [
        {
            icon: <Wind size={48} color={isDark ? 'rgba(255,255,255,0.9)' : 'rgba(0,0,0,0.8)'} strokeWidth={1} />,
            title: 'Breathe Better',
            subtitle: 'The 4-7-8 technique calms your nervous system and helps you fall asleep faster',
        },
        {
            icon: <Moon size={48} color={isDark ? 'rgba(255,255,255,0.9)' : 'rgba(0,0,0,0.8)'} strokeWidth={1} />,
            title: 'Sleep Deeper',
            subtitle: 'Practice before bed to activate your body\'s natural relaxation response',
        },
        {
            icon: <Sparkles size={48} color={isDark ? 'rgba(255,255,255,0.9)' : 'rgba(0,0,0,0.8)'} strokeWidth={1} />,
            title: 'Feel Amazing',
            subtitle: 'Build a daily habit and watch your stress melt away',
        },
    ];

    const handleNext = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
        } else {
            setHasCompletedOnboarding(true);
        }
    };

    const handlePressIn = () => {
        buttonScale.value = withSpring(0.96);
    };

    const handlePressOut = () => {
        buttonScale.value = withSpring(1);
    };

    const buttonAnimatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: buttonScale.value }],
    }));

    const currentStepData = steps[currentStep];
    const isLastStep = currentStep === steps.length - 1;

    return (
        <View style={[styles.container, { backgroundColor: isDark ? '#0a0f0d' : '#f8faf9' }]}>
            <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

            <LinearGradient
                colors={isDark
                    ? ['rgba(122, 143, 96, 0.1)', 'transparent', 'transparent']
                    : ['rgba(122, 143, 96, 0.05)', 'transparent', 'transparent']
                }
                style={StyleSheet.absoluteFill}
            />

            {/* Logo */}
            <Animated.View style={styles.logoContainer} entering={FadeIn.delay(200).duration(800)}>
                <Animated.Text style={[styles.logo, { color: isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.08)' }]}>
                    478
                </Animated.Text>
            </Animated.View>

            {/* Content */}
            <View style={styles.content}>
                <Animated.View
                    key={currentStep}
                    style={styles.stepContent}
                    entering={SlideInRight.duration(400)}
                    exiting={SlideOutLeft.duration(300)}
                >
                    <View style={styles.iconContainer}>
                        {currentStepData.icon}
                    </View>

                    <Animated.Text style={[styles.title, { color: isDark ? 'rgba(255,255,255,0.9)' : 'rgba(0,0,0,0.85)' }]}>
                        {currentStepData.title}
                    </Animated.Text>

                    <Animated.Text style={[styles.subtitle, { color: isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.45)' }]}>
                        {currentStepData.subtitle}
                    </Animated.Text>
                </Animated.View>
            </View>

            {/* Progress dots */}
            <View style={styles.dotsContainer}>
                {steps.map((_, index) => (
                    <View
                        key={index}
                        style={[
                            styles.dot,
                            {
                                backgroundColor: index === currentStep
                                    ? '#7a8f60'
                                    : (isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.1)'),
                                width: index === currentStep ? 24 : 8,
                            }
                        ]}
                    />
                ))}
            </View>

            {/* Button */}
            <Animated.View style={styles.buttonContainer} entering={FadeIn.delay(400).duration(600)}>
                <AnimatedPressable
                    style={[styles.button, buttonAnimatedStyle]}
                    onPress={handleNext}
                    onPressIn={handlePressIn}
                    onPressOut={handlePressOut}
                >
                    <LinearGradient
                        colors={['rgba(122, 143, 96, 0.9)', 'rgba(122, 143, 96, 0.7)']}
                        style={styles.buttonGradient}
                    >
                        <Animated.Text style={styles.buttonText}>
                            {isLastStep ? 'Get Started' : 'Continue'}
                        </Animated.Text>
                        {!isLastStep && <ChevronRight size={20} color="#ffffff" strokeWidth={2} />}
                    </LinearGradient>
                </AnimatedPressable>

                {currentStep > 0 && (
                    <Pressable style={styles.skipButton} onPress={() => setHasCompletedOnboarding(true)}>
                        <Animated.Text style={[styles.skipText, { color: isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.35)' }]}>
                            Skip
                        </Animated.Text>
                    </Pressable>
                )}
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    logoContainer: {
        position: 'absolute',
        top: height * 0.12,
        left: 0,
        right: 0,
        alignItems: 'center',
    },
    logo: {
        fontSize: 72,
        fontWeight: '100',
        letterSpacing: 16,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
    },
    stepContent: {
        alignItems: 'center',
    },
    iconContainer: {
        marginBottom: 32,
    },
    title: {
        fontSize: 28,
        fontWeight: '300',
        letterSpacing: 1,
        marginBottom: 16,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        fontWeight: '400',
        lineHeight: 24,
        textAlign: 'center',
        maxWidth: 280,
    },
    dotsContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
        marginBottom: 40,
    },
    dot: {
        height: 8,
        borderRadius: 4,
    },
    buttonContainer: {
        paddingHorizontal: 24,
        paddingBottom: 60,
        alignItems: 'center',
    },
    button: {
        width: '100%',
        borderRadius: 20,
        overflow: 'hidden',
    },
    buttonGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 18,
        gap: 8,
    },
    buttonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '600',
        letterSpacing: 1,
    },
    skipButton: {
        marginTop: 20,
        padding: 10,
    },
    skipText: {
        fontSize: 14,
        fontWeight: '500',
    },
});
