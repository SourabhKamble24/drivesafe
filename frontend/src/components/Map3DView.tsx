import React, { useRef } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Canvas, useFrame } from '@react-three/fiber';
import { Grid, Environment, Sphere } from '@react-three/drei';
import { colors } from '../theme/colors';

// A dynamic Cyberpunk grid and glowing user orb
function CyberpunkScene() {
  const orbRef = useRef<any>();

  // Bobbing animation for the user location orb
  useFrame((state) => {
    if (orbRef.current) {
      orbRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.2 + 0.5;
    }
  });

  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[0, 2, 0]} intensity={2} color={colors.safetyGreen} />
      
      {/* User Location Glowing Orb */}
      <Sphere ref={orbRef} args={[0.3, 32, 32]} position={[0, 0.5, 0]}>
        <meshStandardMaterial color={colors.white} emissive={colors.safetyGreen} emissiveIntensity={2} toneMapped={false} />
      </Sphere>

      {/* Cyberpunk Grid */}
      <Grid 
        position={[0, 0, 0]} 
        args={[20, 20]} 
        cellSize={0.5} 
        cellThickness={1} 
        cellColor={colors.deepNavy} 
        sectionSize={2.5} 
        sectionThickness={1.5} 
        sectionColor={colors.safetyGreen} 
        fadeDistance={15} 
        fadeStrength={1} 
      />
    </>
  );
}

export function Map3DView() {
  return (
    <View style={styles.container}>
      {/* Real Mapbox GL will replace this on Mobile */}
      <View style={styles.mapPlaceholder}>
        <Text style={styles.mapText}>Finding driver...</Text>
      </View>
      
      {/* 3D Visuals Overlaid */}
      <View style={styles.canvasContainer} pointerEvents="none">
        <Canvas camera={{ position: [0, 4, 8], fov: 45 }}>
          <CyberpunkScene />
        </Canvas>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#050a14', // Very dark blue for cyberpunk feel
  },
  mapPlaceholder: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.2,
  },
  mapText: {
    color: colors.safetyGreen,
    fontSize: 18,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  canvasContainer: {
    ...StyleSheet.absoluteFillObject,
  },
});
