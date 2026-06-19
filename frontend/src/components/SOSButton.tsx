import React from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { glassStyles } from '../theme/glassStyles';
import { colors } from '../theme/colors';

interface SOSButtonProps {
  onPress: () => void;
}

export function SOSButton({ onPress }: SOSButtonProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[styles.button, glassStyles.emergencyGlow]}
    >
      <View style={styles.innerCircle}>
        <Text style={styles.text}>SOS</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.emergencyRed,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.emergencyRed,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 15,
    elevation: 15,
  },
  innerCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: colors.white,
    fontWeight: '900',
    fontSize: 20,
    letterSpacing: 1,
  },
});
