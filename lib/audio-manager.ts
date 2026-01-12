import { useCallback, useRef, useState } from 'react';
import { Platform } from 'react-native';

type Phase = 'inhale' | 'hold' | 'exhale';

// Sound pack definitions
export interface SoundPack {
    id: string;
    name: string;
    description: string;
    sounds: {
        inhale: { frequency: number; duration: number };
        hold: { frequency: number; duration: number };
        exhale: { frequency: number; duration: number };
    };
}

export const SOUND_PACKS: SoundPack[] = [
    {
        id: 'gentle-chimes',
        name: 'Gentle Chimes',
        description: 'Soft bell-like tones',
        sounds: {
            inhale: { frequency: 523, duration: 0.4 },
            hold: { frequency: 659, duration: 0.3 },
            exhale: { frequency: 392, duration: 0.5 },
        },
    },
    {
        id: 'zen-bowls',
        name: 'Zen Bowls',
        description: 'Tibetan singing bowl tones',
        sounds: {
            inhale: { frequency: 256, duration: 0.6 },
            hold: { frequency: 384, duration: 0.5 },
            exhale: { frequency: 192, duration: 0.7 },
        },
    },
    {
        id: 'nature-whispers',
        name: 'Nature Whispers',
        description: 'Light, airy tones',
        sounds: {
            inhale: { frequency: 440, duration: 0.35 },
            hold: { frequency: 528, duration: 0.3 },
            exhale: { frequency: 330, duration: 0.45 },
        },
    },
    {
        id: 'deep-resonance',
        name: 'Deep Resonance',
        description: 'Low, grounding tones',
        sounds: {
            inhale: { frequency: 174, duration: 0.5 },
            hold: { frequency: 220, duration: 0.4 },
            exhale: { frequency: 146, duration: 0.6 },
        },
    },
    {
        id: 'crystal-clear',
        name: 'Crystal Clear',
        description: 'High, pure tones',
        sounds: {
            inhale: { frequency: 784, duration: 0.3 },
            hold: { frequency: 880, duration: 0.25 },
            exhale: { frequency: 698, duration: 0.35 },
        },
    },
    {
        id: 'silent',
        name: 'Silent',
        description: 'No sound',
        sounds: {
            inhale: { frequency: 0, duration: 0 },
            hold: { frequency: 0, duration: 0 },
            exhale: { frequency: 0, duration: 0 },
        },
    },
];

// Web Audio implementation
class WebAudioPlayer {
    private audioContext: AudioContext | null = null;

    private getContext(): AudioContext | null {
        if (typeof window === 'undefined') return null;

        if (!this.audioContext) {
            try {
                const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
                if (AudioContextClass) {
                    this.audioContext = new AudioContextClass();
                }
            } catch (e) {
                return null;
            }
        }
        return this.audioContext;
    }

    async resumeContext() {
        const ctx = this.getContext();
        if (ctx && ctx.state === 'suspended') {
            await ctx.resume();
        }
    }

    playTone(frequency: number, durationSeconds: number) {
        if (frequency === 0 || durationSeconds === 0) return;

        const ctx = this.getContext();
        if (!ctx) return;

        try {
            const oscillator = ctx.createOscillator();
            const gainNode = ctx.createGain();

            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);

            const attackTime = Math.min(0.1, durationSeconds * 0.2);
            const releaseTime = Math.min(0.2, durationSeconds * 0.4);

            gainNode.gain.setValueAtTime(0, ctx.currentTime);
            gainNode.gain.linearRampToValueAtTime(0.15, ctx.currentTime + attackTime);
            gainNode.gain.setValueAtTime(0.15, ctx.currentTime + durationSeconds - releaseTime);
            gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationSeconds);

            oscillator.connect(gainNode);
            gainNode.connect(ctx.destination);

            oscillator.start(ctx.currentTime);
            oscillator.stop(ctx.currentTime + durationSeconds);

            oscillator.onended = () => {
                oscillator.disconnect();
                gainNode.disconnect();
            };
        } catch (e) {
            console.log('Error playing tone:', e);
        }
    }
}

const webAudioPlayer = new WebAudioPlayer();

// Native audio implementation using pre-generated tones
// In production, you'd bundle actual audio files
const NATIVE_SOUNDS = {
    inhale: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3',
    hold: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3',
    exhale: 'https://assets.mixkit.co/active_storage/sfx/2570/2570-preview.mp3',
};

export function useAudioManager() {
    const [isEnabled, setIsEnabled] = useState(true);
    const [selectedPackId, setSelectedPackId] = useState('gentle-chimes');
    const hasInteracted = useRef(false);

    const selectedPack = SOUND_PACKS.find(p => p.id === selectedPackId) || SOUND_PACKS[0];

    const ensureAudioReady = useCallback(async () => {
        if (Platform.OS === 'web' && !hasInteracted.current) {
            await webAudioPlayer.resumeContext();
            hasInteracted.current = true;
        }
    }, []);

    const stopSound = useCallback(() => {
        // No-op for transition sounds
    }, []);

    const playPhaseSound = useCallback(async (phase: Phase) => {
        if (!isEnabled || selectedPackId === 'silent') return;

        const phaseSound = selectedPack.sounds[phase];
        if (phaseSound.frequency === 0) return;

        if (Platform.OS === 'web') {
            await ensureAudioReady();
            webAudioPlayer.playTone(phaseSound.frequency, phaseSound.duration);
        } else {
            // For native iOS/Android - use system sounds or bundled audio
            // expo-audio requires actual audio files, not tone generation
            // For now, we'll use haptics as feedback on native
            // In production, you'd bundle .mp3/.wav files
            try {
                // Haptic feedback serves as audio alternative on native
                const Haptics = require('expo-haptics');
                await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            } catch (e) { }
        }
    }, [isEnabled, selectedPack, selectedPackId, ensureAudioReady]);

    const setEnabled = useCallback((enabled: boolean) => {
        setIsEnabled(enabled);
    }, []);

    const setSoundPack = useCallback((packId: string) => {
        setSelectedPackId(packId);
    }, []);

    return {
        playPhaseSound,
        stopSound,
        setEnabled,
        isEnabled,
        ensureAudioReady,
        selectedPackId,
        setSoundPack,
        soundPacks: SOUND_PACKS,
    };
}
