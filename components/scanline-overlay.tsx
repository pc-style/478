import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, View } from 'react-native';

export const ScanlineOverlay = () => {
    return (
        <View style={StyleSheet.absoluteFill} pointerEvents="none">
            <LinearGradient
                colors={['rgba(18, 16, 16, 0)', 'rgba(0, 0, 0, 0.25)']}
                style={styles.scanline}
            />
            <View style={styles.vignette} />
        </View>
    );
};

const styles = StyleSheet.create({
    scanline: {
        ...StyleSheet.absoluteFillObject,
        height: '100%',
        opacity: 0.3,
    },
    vignette: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'transparent',
        borderWidth: 40,
        borderColor: 'rgba(0,0,0,0.5)',
        opacity: 0.3,
    },
});
