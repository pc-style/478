import { BreathingCircle } from '@/components/breathing-circle';
import { PhaseIndicator } from '@/components/phase-indicator';
import { Starfield } from '@/components/starfield';
import { useApp } from '@/contexts/app-context';
import { useColors, useTheme } from '@/contexts/theme-context';
import { useBreathingTimer } from '@/hooks/use-breathing-timer';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import {
  Dimensions,
  Pressable,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import Animated, {
  FadeIn,
  FadeOut,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function BreatheScreen() {
  const colors = useColors();
  const { isDark } = useTheme();
  const { recordSession, currentStreak, totalSessions } = useApp();
  const breathing = useBreathingTimer();

  const buttonScale = useSharedValue(1);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handlePressIn = () => {
    buttonScale.value = withSpring(0.96, { damping: 15 });
  };

  const handlePressOut = () => {
    buttonScale.value = withSpring(1, { damping: 15 });
  };

  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#0a0f0d' : '#f8faf9' }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      {/* Animated background */}
      <Starfield isActive={breathing.isActive} />

      {/* Subtle gradient overlay */}
      <LinearGradient
        colors={isDark
          ? ['transparent', 'rgba(10, 15, 13, 0.3)', 'rgba(10, 15, 13, 0.7)']
          : ['transparent', 'rgba(248, 250, 249, 0.2)', 'rgba(248, 250, 249, 0.5)']
        }
        style={[StyleSheet.absoluteFill, { pointerEvents: 'none' }]}
      />

      {/* Header - Minimal */}
      <Animated.View
        style={styles.header}
        entering={FadeIn.delay(100).duration(600)}
      >
        <Animated.Text style={[styles.logo, { color: isDark ? 'rgba(255,255,255,0.9)' : 'rgba(0,0,0,0.85)' }]}>
          478
        </Animated.Text>
      </Animated.View>

      {/* Main content */}
      <View style={styles.main}>
        <BreathingCircle
          phase={breathing.phase}
          isActive={breathing.isActive}
          countdown={breathing.countdown}
        />

        <Animated.View
          style={styles.indicatorContainer}
          entering={FadeIn.delay(200).duration(400)}
        >
          <PhaseIndicator
            currentPhase={breathing.phase}
            isActive={breathing.isActive}
          />
        </Animated.View>

        {breathing.isActive && (
          <Animated.View
            entering={FadeIn.duration(300)}
            exiting={FadeOut.duration(200)}
            style={styles.statsContainer}
          >
            <BlurView
              intensity={isDark ? 40 : 60}
              tint={isDark ? 'dark' : 'light'}
              style={styles.statsBlur}
            >
              <Animated.Text style={[styles.statsText, { color: isDark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.6)' }]}>
                {breathing.cycle} · {formatTime(breathing.totalSeconds)}
              </Animated.Text>
            </BlurView>
          </Animated.View>
        )}
      </View>

      {/* Glass Controls */}
      <Animated.View
        style={styles.controls}
        entering={FadeIn.delay(300).duration(500)}
      >
        {!breathing.isActive && breathing.phase === 'idle' ? (
          <AnimatedPressable
            style={[styles.glassButton, styles.primaryGlass, buttonAnimatedStyle]}
            onPress={breathing.start}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
          >
            <BlurView intensity={isDark ? 30 : 50} tint={isDark ? 'dark' : 'light'} style={styles.buttonBlur}>
              <LinearGradient
                colors={isDark
                  ? ['rgba(122, 143, 96, 0.4)', 'rgba(122, 143, 96, 0.2)']
                  : ['rgba(122, 143, 96, 0.6)', 'rgba(122, 143, 96, 0.3)']
                }
                style={styles.buttonGradient}
              >
                <Animated.Text style={styles.primaryButtonText}>
                  begin
                </Animated.Text>
              </LinearGradient>
            </BlurView>
          </AnimatedPressable>
        ) : breathing.isActive ? (
          <View style={styles.buttonRow}>
            <AnimatedPressable
              style={[styles.glassButton, styles.secondaryGlass, buttonAnimatedStyle]}
              onPress={breathing.pause}
              onPressIn={handlePressIn}
              onPressOut={handlePressOut}
            >
              <BlurView intensity={isDark ? 25 : 40} tint={isDark ? 'dark' : 'light'} style={styles.buttonBlur}>
                <Animated.Text style={[styles.secondaryButtonText, { color: isDark ? 'rgba(255,255,255,0.8)' : 'rgba(0,0,0,0.7)' }]}>
                  pause
                </Animated.Text>
              </BlurView>
            </AnimatedPressable>
            <AnimatedPressable
              style={[styles.glassButton, styles.tertiaryGlass, buttonAnimatedStyle]}
              onPress={breathing.reset}
              onPressIn={handlePressIn}
              onPressOut={handlePressOut}
            >
              <BlurView intensity={isDark ? 20 : 30} tint={isDark ? 'dark' : 'light'} style={styles.buttonBlur}>
                <Animated.Text style={[styles.tertiaryButtonText, { color: isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.4)' }]}>
                  end
                </Animated.Text>
              </BlurView>
            </AnimatedPressable>
          </View>
        ) : (
          <View style={styles.buttonRow}>
            <AnimatedPressable
              style={[styles.glassButton, styles.primaryGlass, buttonAnimatedStyle]}
              onPress={breathing.resume}
              onPressIn={handlePressIn}
              onPressOut={handlePressOut}
            >
              <BlurView intensity={isDark ? 30 : 50} tint={isDark ? 'dark' : 'light'} style={styles.buttonBlur}>
                <LinearGradient
                  colors={isDark
                    ? ['rgba(122, 143, 96, 0.4)', 'rgba(122, 143, 96, 0.2)']
                    : ['rgba(122, 143, 96, 0.6)', 'rgba(122, 143, 96, 0.3)']
                  }
                  style={styles.buttonGradient}
                >
                  <Animated.Text style={styles.primaryButtonText}>
                    resume
                  </Animated.Text>
                </LinearGradient>
              </BlurView>
            </AnimatedPressable>
            <AnimatedPressable
              style={[styles.glassButton, styles.tertiaryGlass, buttonAnimatedStyle]}
              onPress={breathing.reset}
              onPressIn={handlePressIn}
              onPressOut={handlePressOut}
            >
              <BlurView intensity={isDark ? 20 : 30} tint={isDark ? 'dark' : 'light'} style={styles.buttonBlur}>
                <Animated.Text style={[styles.tertiaryButtonText, { color: isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.4)' }]}>
                  end
                </Animated.Text>
              </BlurView>
            </AnimatedPressable>
          </View>
        )}
      </Animated.View>

      {/* Minimal tip */}
      {breathing.phase === 'idle' && (
        <Animated.View
          style={styles.tipContainer}
          entering={FadeIn.delay(500).duration(600)}
        >
          <Animated.Text style={[styles.tipText, { color: isDark ? 'rgba(255,255,255,0.35)' : 'rgba(0,0,0,0.3)' }]}>
            4 in · 7 hold · 8 out
          </Animated.Text>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    position: 'absolute',
    top: 60,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 10,
  },
  logo: {
    fontSize: 18,
    fontWeight: '300',
    letterSpacing: 8,
  },
  main: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  indicatorContainer: {
    marginTop: -20,
  },
  statsContainer: {
    marginTop: 16,
  },
  statsBlur: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    overflow: 'hidden',
  },
  statsText: {
    fontSize: 13,
    fontWeight: '400',
    letterSpacing: 2,
  },
  controls: {
    position: 'absolute',
    bottom: 100,
    left: 24,
    right: 24,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  glassButton: {
    flex: 1,
    borderRadius: 20,
    overflow: 'hidden',
  },
  primaryGlass: {
    // Shadow removed - causing deprecation warnings on web
  },
  secondaryGlass: {},
  tertiaryGlass: {},
  buttonBlur: {
    overflow: 'hidden',
    borderRadius: 20,
  },
  buttonGradient: {
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: 2,
    textTransform: 'lowercase',
  },
  secondaryButtonText: {
    paddingVertical: 18,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: 1,
    textTransform: 'lowercase',
  },
  tertiaryButtonText: {
    paddingVertical: 18,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '400',
    letterSpacing: 1,
    textTransform: 'lowercase',
  },
  tipContainer: {
    position: 'absolute',
    bottom: 50,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  tipText: {
    fontSize: 12,
    fontWeight: '300',
    letterSpacing: 3,
  },
});
