import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { DiceScreenProps } from '../navigation/types';
import { colors, fonts } from '../theme/colors';
import { rollDice } from '../data/dice';
import type { DiceResult } from '../data/dice';

export default function DiceScreen({ navigation }: DiceScreenProps) {
  const [result, setResult] = useState<DiceResult | null>(null);
  const [rolling, setRolling] = useState(false);

  const fadeAnim = useRef(new Animated.Value(1)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const rollTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (rollTimeout.current !== null) {
        clearTimeout(rollTimeout.current);
      }
    };
  }, []);

  const handleRoll = () => {
    if (rolling) return;
    setRolling(true);

    Animated.sequence([
      Animated.parallel([
        Animated.timing(fadeAnim, { toValue: 0, duration: 110, useNativeDriver: true }),
        Animated.timing(scaleAnim, { toValue: 0.88, duration: 110, useNativeDriver: true }),
      ]),
      Animated.parallel([
        Animated.spring(fadeAnim, { toValue: 1, useNativeDriver: true }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 70,
          friction: 6,
          useNativeDriver: true,
        }),
      ]),
    ]).start(() => setRolling(false));

    if (rollTimeout.current !== null) {
      clearTimeout(rollTimeout.current);
    }
    rollTimeout.current = setTimeout(() => {
      setResult(rollDice());
      rollTimeout.current = null;
    }, 110);
  };

  const dice: { label: string; value: string | null }[] = [
    { label: 'ACTION', value: result?.action ?? null },
    { label: 'WHERE', value: result?.location ?? null },
    { label: 'FOR', value: result?.duration ?? null },
  ];

  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.closeBtn}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel="Close"
        >
          <Text style={styles.closeText}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>THE DICE</Text>
        <View style={styles.headerSpacer} />
      </View>

      <View style={styles.content}>
        <Animated.View style={[styles.diceRow, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
          {dice.map(({ label, value }) => (
            <View key={label} style={styles.dieWrapper}>
              <View style={styles.dieBox}>
                {value ? (
                  <Text style={styles.dieFace}>{value}</Text>
                ) : (
                  <Text style={styles.dieEmpty}>?</Text>
                )}
              </View>
              <Text style={styles.dieLabel}>{label}</Text>
            </View>
          ))}
        </Animated.View>

        {result && (
          <View style={styles.resultContainer}>
            <View style={styles.resultDivider} />
            <Text style={styles.resultText}>
              {result.action} · {result.location} · {result.duration}
            </Text>
            <View style={styles.resultDivider} />
          </View>
        )}

        <TouchableOpacity
          style={[styles.rollBtn, rolling && { opacity: 0.6 }]}
          onPress={handleRoll}
          activeOpacity={0.85}
        >
          <Text style={styles.rollBtnText}>{result ? 'ROLL AGAIN' : 'ROLL'}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.creamFaint,
  },
  closeBtn: {
    width: 44,
    height: 44,
    justifyContent: 'center',
  },
  closeText: {
    fontFamily: fonts.cinzel,
    fontSize: 16,
    color: colors.creamDim,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontFamily: fonts.cinzelBold,
    fontSize: 13,
    color: colors.gold,
    letterSpacing: 4,
  },
  headerSpacer: { width: 44 },

  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    gap: 40,
  },

  diceRow: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  dieWrapper: {
    flex: 1,
    alignItems: 'center',
    gap: 10,
  },
  dieBox: {
    width: '100%',
    aspectRatio: 1,
    borderWidth: 1,
    borderColor: colors.goldDim,
    borderRadius: 12,
    backgroundColor: colors.bgCard,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 8,
  },
  dieFace: {
    fontFamily: fonts.cinzelBold,
    fontSize: 13,
    color: colors.cream,
    textAlign: 'center',
    lineHeight: 20,
  },
  dieEmpty: {
    fontFamily: fonts.cinzel,
    fontSize: 26,
    color: colors.goldDim,
  },
  dieLabel: {
    fontFamily: fonts.cinzel,
    fontSize: 9,
    color: colors.gold,
    letterSpacing: 2,
  },

  resultContainer: {
    alignItems: 'center',
    gap: 12,
    width: '100%',
  },
  resultDivider: {
    width: 60,
    height: 1,
    backgroundColor: colors.gold,
    opacity: 0.4,
  },
  resultText: {
    fontFamily: fonts.cormorantItalic,
    fontSize: 22,
    color: colors.cream,
    textAlign: 'center',
    lineHeight: 32,
    paddingHorizontal: 8,
  },

  rollBtn: {
    backgroundColor: colors.red,
    paddingVertical: 18,
    paddingHorizontal: 56,
    borderRadius: 8,
  },
  rollBtnText: {
    fontFamily: fonts.cinzelBold,
    fontSize: 14,
    color: colors.cream,
    letterSpacing: 4,
  },
});
