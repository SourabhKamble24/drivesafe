import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { glassStyles } from '../theme/glassStyles';
import { colors } from '../theme/colors';

interface GlassCardProps {
  title?: string;
  subtitle?: string;
  children?: React.ReactNode;
}

export function GlassCard({ title, subtitle, children }: GlassCardProps) {
  return (
    <View style={[glassStyles.container, styles.card]}>
      {title && <Text style={styles.title}>{title}</Text>}
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 20,
    minWidth: 280,
  },
  title: {
    color: colors.white,
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 14,
  },
});
