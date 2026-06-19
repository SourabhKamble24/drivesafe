import { StyleSheet, Platform } from 'react-native';
import { colors } from './colors';

export const glassStyles = StyleSheet.create({
  container: {
    backgroundColor: colors.glassBackground,
    borderColor: colors.glassBorder,
    borderWidth: 1,
    borderRadius: 24,
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
    overflow: 'hidden',
    // @ts-ignore - Web only property
    ...(Platform.OS === 'web' ? { backdropFilter: 'blur(15px)' } : {})
  },
  neonGlow: {
    shadowColor: colors.safetyGreen,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 15,
    elevation: 15,
  },
  emergencyGlow: {
    shadowColor: colors.emergencyRed,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 25,
    elevation: 20,
  }
});
