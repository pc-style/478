import { AudioPlayer, createAudioPlayer } from 'expo-audio';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';

type Phase = 'inhale' | 'hold' | 'exhale';

// Sound pack definitions
export interface SoundPack {
    id: string;
    name: string;
    description: string;
    webSounds: { // For Web Audio API
        inhale: { frequency: number; duration: number };
        hold: { frequency: number; duration: number };
        exhale: { frequency: number; duration: number };
    };
    nativeSounds: { // For iOS/Android (audio file URLs)
        inhale: string;
        hold: string;
        exhale: string;
    };
}

// Royalty-free sounds from Freesound CDN - different sounds for each pack
export const SOUND_PACKS: SoundPack[] = [
    {
        id: 'gentle-chimes',
        name: 'Gentle Chimes',
        description: 'Soft bell-like tones',
        webSounds: {
            inhale: { frequency: 523, duration: 0.4 },
            hold: { frequency: 659, duration: 0.3 },
            exhale: { frequency: 392, duration: 0.5 },
        },
        nativeSounds: {
            inhale: 'https://cdn.freesound.org/previews/411/411089_5121236-lq.mp3',
            hold: 'https://cdn.freesound.org/previews/320/320655_5260872-lq.mp3',
            exhale: 'https://cdn.freesound.org/previews/411/411090_5121236-lq.mp3',
        },
    },
    {
        id: 'zen-bowls',
        name: 'Zen Bowls',
        description: 'Tibetan singing bowl tones',
        webSounds: {
            inhale: { frequency: 256, duration: 0.8 },
            hold: { frequency: 384, duration: 0.7 },
            exhale: { frequency: 192, duration: 1.0 },
        },
        nativeSounds: {
            inhale: 'https://cdn.freesound.org/previews/746/746776_6376839-lq.mp3',
            hold: 'https://cdn.freesound.org/previews/539/539849_7552737-lq.mp3',
            exhale: 'https://cdn.freesound.org/previews/539/539850_7552737-lq.mp3',
        },
    },
    {
        id: 'nature-whispers',
        name: 'Nature Whispers',
        description: 'Light, airy tones',
        webSounds: {
            inhale: { frequency: 440, duration: 0.35 },
            hold: { frequency: 528, duration: 0.3 },
            exhale: { frequency: 330, duration: 0.45 },
        },
        nativeSounds: {
            inhale: 'https://cdn.freesound.org/previews/352/352661_6279297-lq.mp3',
            hold: 'https://cdn.freesound.org/previews/352/352662_6279297-lq.mp3',
            exhale: 'https://cdn.freesound.org/previews/352/352660_6279297-lq.mp3',
        },
    },
    {
        id: 'deep-resonance',
        name: 'Deep Resonance',
        description: 'Low, grounding tones',
        webSounds: {
            inhale: { frequency: 174, duration: 0.6 },
            hold: { frequency: 220, duration: 0.5 },
            exhale: { frequency: 146, duration: 0.8 },
        },
        nativeSounds: {
            inhale: 'https://cdn.freesound.org/previews/268/268756_1397638-lq.mp3',
            hold: 'https://cdn.freesound.org/previews/268/268757_1397638-lq.mp3',
            exhale: 'https://cdn.freesound.org/previews/268/268755_1397638-lq.mp3',
        },
    },
    {
        id: 'crystal-clear',
        name: 'Crystal Clear',
        description: 'High, pure tones',
        webSounds: {
            inhale: { frequency: 784, duration: 0.3 },
            hold: { frequency: 880, duration: 0.25 },
            exhale: { frequency: 698, duration: 0.35 },
        },
        nativeSounds: {
            inhale: 'https://cdn.freesound.org/previews/536/536420_4921277-lq.mp3',
            hold: 'https://cdn.freesound.org/previews/536/536421_4921277-lq.mp3',
            exhale: 'https://cdn.freesound.org/previews/536/536419_4921277-lq.mp3',
        },
    },
    {
        id: 'silent',
        name: 'Silent',
        description: 'No sound',
        webSounds: {
            inhale: { frequency: 0, duration: 0 },
            hold: { frequency: 0, duration: 0 },
            exhale: { frequency: 0, duration: 0 },
        },
        nativeSounds: {
            inhale: '',
            hold: '',
            exhale: '',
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

const webAudioPlayerSingleton = new WebAudioPlayer();

export function useAudioManager() {
    const [isEnabled, setIsEnabled] = useState(true);
    const [selectedPackId, setSelectedPackId] = useState('gentle-chimes');
    const hasInteracted = useRef(false);

    // Ref for native players to avoid re-creation
    const nativePlayersRef = useRef<Record<string, { inhale: AudioPlayer, hold: AudioPlayer, exhale: AudioPlayer } | null>>({});

    const selectedPack = SOUND_PACKS.find(p => p.id === selectedPackId) || SOUND_PACKS[0];

    useEffect(() => {
        // Cleanup native players when the pack changes or on unmount
        return () => {
            Object.values(nativePlayersRef.current).forEach(players => {
                if (players) {
                    players.inhale.release();
                    players.hold.release();
                    players.exhale.release();
                }
            });
            nativePlayersRef.current = {};
        };
    }, []);

    const getNativePlayers = (pack: SoundPack) => {
        if (Platform.OS === 'web') return null;

        if (!nativePlayersRef.current[pack.id]) {
            try {
                nativePlayersRef.current[pack.id] = {
                    inhale: createAudioPlayer({ uri: pack.nativeSounds.inhale }),
                    hold: createAudioPlayer({ uri: pack.nativeSounds.hold }),
                    exhale: createAudioPlayer({ uri: pack.nativeSounds.exhale }),
                };
            } catch (e) {
                console.log('Error creating native players:', e);
                return null;
            }
        }
        return nativePlayersRef.current[pack.id];
    };

    const ensureAudioReady = useCallback(async () => {
        if (Platform.OS === 'web' && !hasInteracted.current) {
            await webAudioPlayerSingleton.resumeContext();
            hasInteracted.current = true;
        }
    }, []);

    const playPhaseSound = useCallback(async (phase: Phase) => {
        if (!isEnabled || selectedPackId === 'silent') return;

        if (Platform.OS === 'web') {
            await ensureAudioReady();
            const phaseSound = selectedPack.webSounds[phase];
            if (phaseSound.frequency > 0) {
                webAudioPlayerSingleton.playTone(phaseSound.frequency, phaseSound.duration);
            }
        } else {
            // Play native audio on iOS/Android
            const players = getNativePlayers(selectedPack);
            if (!players) return;

            try {
                const player = players[phase];
                player.seekTo(0);
                player.play();
            } catch (e) {
                console.log(`Error playing native phase ${phase}:`, e);
            }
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
        setEnabled,
        isEnabled,
        ensureAudioReady,
        selectedPackId,
        setSoundPack,
        soundPacks: SOUND_PACKS,
    };
}
