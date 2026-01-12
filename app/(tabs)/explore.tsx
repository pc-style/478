import { useTheme } from '@/contexts/theme-context';
import { useBreathingTimer } from '@/hooks/use-breathing-timer';
import { Check, Moon, Smartphone, Sun, Volume2 } from 'lucide-react-native';
import React from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  View,
} from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

type ThemeOption = 'light' | 'dark' | 'system';

export default function SettingsScreen() {
  const { mode, setMode, isDark } = useTheme();
  const {
    audioEnabled,
    setAudioEnabled,
    selectedSoundPack,
    setSoundPack,
    soundPacks
  } = useBreathingTimer();

  const themeOptions: { value: ThemeOption; label: string; icon: React.ReactNode }[] = [
    { value: 'light', label: 'Light', icon: <Sun size={18} color={isDark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.6)'} strokeWidth={1.5} /> },
    { value: 'dark', label: 'Dark', icon: <Moon size={18} color={isDark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.6)'} strokeWidth={1.5} /> },
    { value: 'system', label: 'Auto', icon: <Smartphone size={18} color={isDark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.6)'} strokeWidth={1.5} /> },
  ];

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#0a0f0d' : '#f8faf9' }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Animated.View style={styles.header} entering={FadeIn.duration(400)}>
          <Animated.Text style={[styles.title, { color: isDark ? 'rgba(255,255,255,0.9)' : 'rgba(0,0,0,0.85)' }]}>
            settings
          </Animated.Text>
        </Animated.View>

        {/* Theme Section */}
        <View style={styles.section}>
          <Animated.Text style={[styles.sectionTitle, { color: isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.35)' }]}>
            THEME
          </Animated.Text>

          <View style={[styles.glassCard, { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)' }]}>
            <View style={styles.themeSelector}>
              {themeOptions.map((option) => (
                <Pressable
                  key={option.value}
                  style={[
                    styles.themeOption,
                    mode === option.value && [
                      styles.themeOptionActive,
                      { backgroundColor: isDark ? 'rgba(122, 143, 96, 0.25)' : 'rgba(122, 143, 96, 0.15)' }
                    ]
                  ]}
                  onPress={() => setMode(option.value)}
                >
                  {option.icon}
                  <Animated.Text style={[
                    styles.themeLabel,
                    {
                      color: mode === option.value
                        ? (isDark ? 'rgba(255,255,255,0.9)' : 'rgba(0,0,0,0.8)')
                        : (isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.4)')
                    }
                  ]}>
                    {option.label}
                  </Animated.Text>
                </Pressable>
              ))}
            </View>
          </View>
        </View>

        {/* Sound Section */}
        <View style={styles.section}>
          <Animated.Text style={[styles.sectionTitle, { color: isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.35)' }]}>
            SOUNDS
          </Animated.Text>

          <View style={[styles.glassCard, { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)' }]}>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <Volume2 size={18} color={isDark ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.5)'} strokeWidth={1.5} />
                <Animated.Text style={[styles.settingLabel, { color: isDark ? 'rgba(255,255,255,0.8)' : 'rgba(0,0,0,0.7)' }]}>
                  Sound enabled
                </Animated.Text>
              </View>
              <Switch
                value={audioEnabled}
                onValueChange={setAudioEnabled}
                trackColor={{
                  false: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                  true: 'rgba(122, 143, 96, 0.6)'
                }}
                thumbColor="#ffffff"
                ios_backgroundColor={isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}
              />
            </View>
          </View>

          {/* Sound Packs */}
          <View style={[styles.glassCard, styles.soundPacksCard, { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)' }]}>
            {soundPacks.map((pack, index) => (
              <Pressable
                key={pack.id}
                style={[
                  styles.soundPackRow,
                  index < soundPacks.length - 1 && [
                    styles.soundPackBorder,
                    { borderBottomColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)' }
                  ]
                ]}
                onPress={() => setSoundPack(pack.id)}
              >
                <View style={styles.soundPackInfo}>
                  <Animated.Text style={[styles.soundPackName, { color: isDark ? 'rgba(255,255,255,0.85)' : 'rgba(0,0,0,0.75)' }]}>
                    {pack.name}
                  </Animated.Text>
                  <Animated.Text style={[styles.soundPackDesc, { color: isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.35)' }]}>
                    {pack.description}
                  </Animated.Text>
                </View>
                {selectedSoundPack === pack.id && (
                  <Check size={18} color="#7a8f60" strokeWidth={2} />
                )}
              </Pressable>
            ))}
          </View>
        </View>

        {/* About */}
        <View style={styles.section}>
          <Animated.Text style={[styles.sectionTitle, { color: isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.35)' }]}>
            ABOUT
          </Animated.Text>

          <View style={[styles.glassCard, { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)' }]}>
            <Animated.Text style={[styles.aboutText, { color: isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.45)' }]}>
              The 4-7-8 technique activates your parasympathetic nervous system,
              promoting deep relaxation and better sleep.
            </Animated.Text>
          </View>
        </View>

        {/* Version */}
        <View style={styles.versionContainer}>
          <Animated.Text style={[styles.versionText, { color: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.15)' }]}>
            478 · v1.0
          </Animated.Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingTop: 70,
    paddingBottom: 120,
  },
  header: {
    marginBottom: 36,
  },
  title: {
    fontSize: 28,
    fontWeight: '200',
    letterSpacing: 2,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 2,
    marginBottom: 10,
    marginLeft: 4,
  },
  glassCard: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  soundPacksCard: {
    marginTop: 12,
  },
  themeSelector: {
    flexDirection: 'row',
    padding: 6,
    gap: 6,
  },
  themeOption: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 6,
  },
  themeOptionActive: {},
  themeLabel: {
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 0.5,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  settingLabel: {
    fontSize: 15,
    fontWeight: '400',
  },
  soundPackRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  soundPackBorder: {
    borderBottomWidth: 1,
  },
  soundPackInfo: {
    flex: 1,
  },
  soundPackName: {
    fontSize: 15,
    fontWeight: '500',
    marginBottom: 2,
  },
  soundPackDesc: {
    fontSize: 12,
    fontWeight: '400',
  },
  aboutText: {
    fontSize: 14,
    lineHeight: 22,
    fontWeight: '400',
    padding: 16,
  },
  versionContainer: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  versionText: {
    fontSize: 12,
    fontWeight: '300',
    letterSpacing: 2,
  },
});
