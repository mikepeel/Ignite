import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, fonts } from '../theme/colors';
import type { WelcomeScreenProps } from '../navigation/types';
import { useGameStore } from '../store/useGameStore';

export default function WelcomeScreen({ navigation }: WelcomeScreenProps) {
  const [selected, setSelected] = useState<1 | 2>(2);
  const setPlayerCount = useGameStore((s) => s.setPlayerCount);

  function handleBegin() {
    setPlayerCount(selected);
    navigation.navigate('Setup');
  }

  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.heroSection}>
        <Text style={styles.title}>IGNITE</Text>
        <View style={styles.divider} />
        <Text style={styles.tagline}>for couples who dare to stay close</Text>
      </View>

      <View style={styles.selectSection}>
        <Text style={styles.selectLabel}>Who is playing tonight?</Text>
        <View style={styles.toggleRow}>
          <TouchableOpacity
            style={[styles.toggleBtn, selected === 2 && styles.toggleBtnActive]}
            onPress={() => setSelected(2)}
            activeOpacity={0.7}
          >
            <Text style={[styles.toggleText, selected === 2 && styles.toggleTextActive]}>
              Just Us Two
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleBtn, selected === 1 && styles.toggleBtnActive]}
            onPress={() => setSelected(1)}
            activeOpacity={0.7}
          >
            <Text style={[styles.toggleText, selected === 1 && styles.toggleTextActive]}>
              Solo
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.bottomSection}>
        <TouchableOpacity
          style={styles.beginBtn}
          onPress={handleBegin}
          activeOpacity={0.85}
        >
          <Text style={styles.beginText}>BEGIN</Text>
        </TouchableOpacity>
        <Text style={styles.ageNote}>18+ only. For consenting adults.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
    justifyContent: 'space-between',
    paddingHorizontal: 32,
    paddingBottom: 20,
  },
  heroSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontFamily: fonts.cinzelBold,
    fontSize: 64,
    color: colors.cream,
    letterSpacing: 10,
  },
  divider: {
    width: 120,
    height: 1,
    backgroundColor: colors.gold,
    marginVertical: 20,
    opacity: 0.7,
  },
  tagline: {
    fontFamily: fonts.cormorantItalic,
    fontSize: 19,
    color: colors.creamDim,
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  selectSection: {
    alignItems: 'center',
    paddingBottom: 40,
  },
  selectLabel: {
    fontFamily: fonts.cormorant,
    fontSize: 22,
    color: colors.gold,
    marginBottom: 18,
    letterSpacing: 0.3,
  },
  toggleRow: {
    flexDirection: 'row',
    gap: 12,
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.creamFaint,
    alignItems: 'center',
  },
  toggleBtnActive: {
    borderColor: colors.gold,
    backgroundColor: 'rgba(201, 168, 76, 0.08)',
  },
  toggleText: {
    fontFamily: fonts.cinzel,
    fontSize: 13,
    color: colors.creamDim,
    letterSpacing: 2,
  },
  toggleTextActive: {
    color: colors.gold,
  },
  bottomSection: {
    alignItems: 'center',
    gap: 14,
  },
  beginBtn: {
    width: '100%',
    backgroundColor: colors.red,
    paddingVertical: 18,
    borderRadius: 8,
    alignItems: 'center',
  },
  beginText: {
    fontFamily: fonts.cinzelBold,
    fontSize: 16,
    color: colors.cream,
    letterSpacing: 5,
  },
  ageNote: {
    fontFamily: fonts.cormorant,
    fontSize: 14,
    color: colors.creamDim,
    letterSpacing: 0.3,
  },
});
