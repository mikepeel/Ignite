import React, { useEffect, useState } from 'react';
import { AppState, StyleSheet, Text, View } from 'react-native';
import { fonts } from '../theme/colors';

export default function PrivacyCover() {
  const [covered, setCovered] = useState(() => AppState.currentState !== 'active');

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextState) => {
      setCovered(nextState !== 'active');
    });
    return () => subscription.remove();
  }, []);

  if (!covered) {
    return null;
  }

  return (
    <View
      style={styles.cover}
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <Text style={styles.title}>IGNITE</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  cover: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#090503',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 9999,
    elevation: 9999,
  },
  title: {
    fontFamily: fonts.cinzel,
    fontSize: 18,
    color: '#c9a84c',
    letterSpacing: 6,
    opacity: 0.55,
  },
});
