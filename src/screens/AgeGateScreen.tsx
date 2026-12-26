import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, fonts } from '../theme/colors';
import { useGameStore } from '../store/useGameStore';

export default function AgeGateScreen() {
  const confirmAge = useGameStore((s) => s.confirmAge);
  const [declined, setDeclined] = useState(false);

  if (declined) {
    return (
      <SafeAreaView style={styles.root}>
        <View style={styles.heroSection}>
          <Text style={styles.kicker}>ACCESS DENIED</Text>
          <View style={styles.divider} />
          <Text style={styles.title}>18+ only</Text>
          <Text style={styles.body}>
            IGNITE is for consenting adults 18 and over. You cannot enter the app without confirming
            that you meet this requirement.
          </Text>
        </View>

        <View style={styles.bottomSection}>
          <TouchableOpacity
            style={styles.secondaryBtn}
            onPress={() => setDeclined(false)}
            activeOpacity={0.85}
            accessibilityRole="button"
          >
            <Text style={styles.secondaryText}>GO BACK</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.heroSection}>
        <Text style={styles.brand}>IGNITE</Text>
        <View style={styles.divider} />
        <Text style={styles.tagline}>for couples who dare to stay close</Text>
      </View>

      <View style={styles.copySection}>
        <Text style={styles.heading}>Are you 18 or older?</Text>
        <Text style={styles.body}>
          This app contains romantic and intimate prompts intended only for consenting adults.
          Confirm your age to continue.
        </Text>
      </View>

      <View style={styles.bottomSection}>
        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={confirmAge}
          activeOpacity={0.85}
          accessibilityRole="button"
        >
          <Text style={styles.primaryText}>I AM 18 OR OLDER</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.secondaryBtn}
          onPress={() => setDeclined(true)}
          activeOpacity={0.85}
          accessibilityRole="button"
        >
          <Text style={styles.secondaryText}>I AM UNDER 18</Text>
        </TouchableOpacity>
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
    paddingHorizontal: 4,
  },
  brand: {
    fontFamily: fonts.cinzelBold,
    fontSize: 64,
    color: colors.cream,
    letterSpacing: 10,
  },
  kicker: {
    fontFamily: fonts.cinzel,
    fontSize: 12,
    color: colors.gold,
    letterSpacing: 3,
    marginBottom: 16,
  },
  title: {
    fontFamily: fonts.cinzelBold,
    fontSize: 36,
    color: colors.cream,
    letterSpacing: 3,
    textAlign: 'center',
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
  copySection: {
    alignItems: 'center',
    paddingBottom: 36,
    paddingHorizontal: 4,
  },
  heading: {
    fontFamily: fonts.cormorant,
    fontSize: 26,
    color: colors.gold,
    marginBottom: 14,
    textAlign: 'center',
  },
  body: {
    fontFamily: fonts.cormorant,
    fontSize: 18,
    color: colors.creamDim,
    lineHeight: 26,
    textAlign: 'center',
    paddingHorizontal: 8,
  },
  bottomSection: {
    alignItems: 'center',
    gap: 12,
  },
  primaryBtn: {
    width: '100%',
    backgroundColor: colors.red,
    paddingVertical: 18,
    borderRadius: 8,
    alignItems: 'center',
  },
  primaryText: {
    fontFamily: fonts.cinzelBold,
    fontSize: 14,
    color: colors.cream,
    letterSpacing: 3,
  },
  secondaryBtn: {
    width: '100%',
    borderWidth: 1,
    borderColor: colors.creamFaint,
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  secondaryText: {
    fontFamily: fonts.cinzel,
    fontSize: 13,
    color: colors.creamDim,
    letterSpacing: 2,
  },
});
