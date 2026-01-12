import { SOUND_PACKS, useAudioManager } from '@/lib/audio-manager';
import * as Haptics from 'expo-haptics';
import { useCallback, useEffect, useRef, useState } from 'react';

type Phase = 'idle' | 'inhale' | 'hold' | 'exhale';

interface BreathingState {
    phase: Phase;
    countdown: number;
    cycle: number;
    isActive: boolean;
    totalSeconds: number;
}

const PHASE_DURATIONS: Record<Exclude<Phase, 'idle'>, number> = {
    inhale: 4,
    hold: 7,
    exhale: 8,
};

const PHASE_ORDER: Exclude<Phase, 'idle'>[] = ['inhale', 'hold', 'exhale'];

export function useBreathingTimer() {
    const [state, setState] = useState<BreathingState>({
        phase: 'idle',
        countdown: 0,
        cycle: 0,
        isActive: false,
        totalSeconds: 0,
    });

    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const phaseIndexRef = useRef(0);
    const countdownRef = useRef(0);

    const audio = useAudioManager();

    const triggerHaptic = useCallback(async () => {
        try {
            await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        } catch (e) {
            // Haptics not available
        }
    }, []);

    const playPhaseTransition = useCallback((phase: Exclude<Phase, 'idle'>) => {
        // Play short transition sound
        audio.playPhaseSound(phase);
    }, [audio]);

    const tick = useCallback(() => {
        countdownRef.current -= 1;

        if (countdownRef.current <= 0) {
            phaseIndexRef.current = (phaseIndexRef.current + 1) % PHASE_ORDER.length;
            const newPhase = PHASE_ORDER[phaseIndexRef.current];
            countdownRef.current = PHASE_DURATIONS[newPhase];

            triggerHaptic();
            playPhaseTransition(newPhase);

            setState(prev => ({
                ...prev,
                phase: newPhase,
                countdown: countdownRef.current,
                cycle: phaseIndexRef.current === 0 ? prev.cycle + 1 : prev.cycle,
                totalSeconds: prev.totalSeconds + 1,
            }));
        } else {
            setState(prev => ({
                ...prev,
                countdown: countdownRef.current,
                totalSeconds: prev.totalSeconds + 1,
            }));
        }
    }, [triggerHaptic, playPhaseTransition]);

    const start = useCallback(async () => {
        if (intervalRef.current) return;

        await audio.ensureAudioReady();

        phaseIndexRef.current = 0;
        countdownRef.current = PHASE_DURATIONS.inhale;

        triggerHaptic();
        playPhaseTransition('inhale');

        setState({
            phase: 'inhale',
            countdown: PHASE_DURATIONS.inhale,
            cycle: 1,
            isActive: true,
            totalSeconds: 0,
        });

        intervalRef.current = setInterval(tick, 1000);
    }, [tick, triggerHaptic, playPhaseTransition, audio]);

    const pause = useCallback(() => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
        setState(prev => ({ ...prev, isActive: false }));
    }, []);

    const resume = useCallback(async () => {
        if (intervalRef.current) return;

        await audio.ensureAudioReady();

        setState(prev => ({ ...prev, isActive: true }));
        intervalRef.current = setInterval(tick, 1000);
    }, [tick, audio]);

    const reset = useCallback(() => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
        setState({
            phase: 'idle',
            countdown: 0,
            cycle: 0,
            isActive: false,
            totalSeconds: 0,
        });
    }, []);

    useEffect(() => {
        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, []);

    return {
        ...state,
        start,
        pause,
        resume,
        reset,
        audioEnabled: audio.isEnabled,
        setAudioEnabled: audio.setEnabled,
        selectedSoundPack: audio.selectedPackId,
        setSoundPack: audio.setSoundPack,
        soundPacks: SOUND_PACKS,
        playPreviewSound: () => audio.playPhaseSound('inhale'),
    };
}
