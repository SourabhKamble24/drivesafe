import React from 'react';
import { View, StyleSheet, TouchableOpacity, Text, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Map3DView } from '../components/Map3DView';
import { GlassCard } from '../components/GlassCard';
import { SOSButton } from '../components/SOSButton';
import { colors } from '../theme/colors';
import { glassStyles } from '../theme/glassStyles';
import { MapPin, Navigation2 } from 'lucide-react-native';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      {/* 3D Background Map */}
      <Map3DView />

      {/* Top Header Area: Greeting and Search */}
      <View style={[styles.topArea, { paddingTop: insets.top + 20 }]}>
        <GlassCard>
          <Text style={styles.greetingText}>Good Evening, Sourabh</Text>
          <Text style={styles.subGreetingText}>Where do you need a safe ride to?</Text>
          
          <View style={styles.searchContainer}>
            <MapPin color={colors.textSecondary} size={20} />
            <TextInput 
              style={styles.searchInput}
              placeholder="Search destination..."
              placeholderTextColor={colors.textSecondary}
            />
          </View>
        </GlassCard>
      </View>

      {/* Emergency SOS Button (Middle Right) */}
      <View style={styles.sosContainer}>
        <SOSButton onPress={() => alert('SOS Triggered! Contacting help.')} />
      </View>

      {/* Bottom Action Area: Take Me Home */}
      <View style={[styles.bottomContainer, { paddingBottom: insets.bottom + 40 }]}>
        <TouchableOpacity style={styles.primaryButton} activeOpacity={0.8}>
          <Navigation2 color={colors.white} size={28} style={{ marginRight: 10 }} />
          <Text style={styles.primaryButtonText}>TAKE ME HOME</Text>
        </TouchableOpacity>
        <Text style={styles.etaText}>Nearest driver: 3 mins away</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.black,
  },
  topArea: {
    position: 'absolute',
    top: 0,
    left: 20,
    right: 20,
    zIndex: 10,
  },
  greetingText: {
    color: colors.white,
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subGreetingText: {
    color: colors.textSecondary,
    fontSize: 14,
    marginBottom: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  searchInput: {
    flex: 1,
    color: colors.white,
    fontSize: 16,
    marginLeft: 10,
  },
  sosContainer: {
    position: 'absolute',
    right: 20,
    top: '45%', // Centered vertically on the right
    zIndex: 10,
  },
  bottomContainer: {
    position: 'absolute',
    bottom: 0,
    left: 20,
    right: 20,
    alignItems: 'center',
    zIndex: 10,
  },
  primaryButton: {
    width: '100%',
    height: 70,
    borderRadius: 35,
    backgroundColor: colors.safetyGreen,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.safetyGreen,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 15,
    marginBottom: 15,
  },
  primaryButtonText: {
    color: colors.white,
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  etaText: {
    color: colors.textSecondary,
    fontSize: 14,
    fontWeight: '500',
  },
});
