import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, fonts } from '../theme/colors';
import { useGameStore } from '../store/useGameStore';
import { useNavigation } from '@react-navigation/native';
import type { MoreNavigation } from '../navigation/types';

interface RowProps {
  label: string;
  onPress: () => void;
  danger?: boolean;
}

function Row({ label, onPress, danger }: RowProps) {
  return (
    <TouchableOpacity
      style={styles.row}
      onPress={onPress}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <Text style={[styles.rowText, danger && styles.rowDanger]}>{label}</Text>
      <Text style={styles.rowChevron}>{'>'}</Text>
    </TouchableOpacity>
  );
}

export default function MoreScreen() {
  const navigation = useNavigation<MoreNavigation>();
  const resetSession = useGameStore((s) => s.resetSession);
  const eraseAllLocalData = useGameStore((s) => s.eraseAllLocalData);

  function handleResetSession() {
    Alert.alert(
      'Reset Current Session?',
      'This clears the cards drawn in the current session and the current prompt. Points, completed cards, preferences, and age confirmation stay on this device.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Reset', style: 'destructive', onPress: resetSession },
      ]
    );
  }

  function handleEraseAllLocalData() {
    Alert.alert(
      'Erase All Local Data?',
      'This deletes age confirmation, progress, points, preferences, and session history from this device. The app will return to the 18+ age confirmation screen. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Erase',
          style: 'destructive',
          onPress: () => {
            void eraseAllLocalData();
          },
        },
      ]
    );
  }

  return (
    <SafeAreaView style={styles.root} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.inner} showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>More</Text>
        <View style={styles.divider} />

        <View style={styles.group}>
          <Text style={styles.groupLabel}>About</Text>
          <Row label="About IGNITE" onPress={() => navigation.navigate('About')} />
          <Row label="18+ Content Notice" onPress={() => navigation.navigate('ContentNotice')} />
          <Row label="Privacy Policy" onPress={() => navigation.navigate('PrivacyPolicy')} />
          <Row label="Terms of Use" onPress={() => navigation.navigate('Terms')} />
        </View>

        <View style={styles.group}>
          <Text style={styles.groupLabel}>Session</Text>
          <Row label="Reset Current Session" onPress={handleResetSession} danger />
          <Row label="Erase All Local Data" onPress={handleEraseAllLocalData} danger />
        </View>

        <Text style={styles.version}>IGNITE v1.0</Text>
        <Text style={styles.legal}>
          For consenting adults 18 and over. All content is fictional and intended for entertainment.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  inner: {
    flexGrow: 1,
    paddingHorizontal: 28,
    paddingTop: 40,
    paddingBottom: 24,
  },
  heading: {
    fontFamily: fonts.cinzelBold,
    fontSize: 34,
    color: colors.cream,
    letterSpacing: 4,
    marginBottom: 16,
  },
  divider: {
    width: 60,
    height: 1,
    backgroundColor: colors.gold,
    opacity: 0.7,
    marginBottom: 36,
  },
  group: {
    marginBottom: 28,
  },
  groupLabel: {
    fontFamily: fonts.cinzel,
    fontSize: 11,
    color: colors.gold,
    letterSpacing: 3,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.creamFaint,
  },
  rowText: {
    fontFamily: fonts.cormorant,
    fontSize: 18,
    color: colors.creamDim,
  },
  rowDanger: {
    color: colors.red,
  },
  rowChevron: {
    fontFamily: fonts.cormorant,
    fontSize: 16,
    color: colors.creamFaint,
  },
  version: {
    fontFamily: fonts.cinzel,
    fontSize: 11,
    color: colors.creamDim,
    letterSpacing: 2,
    marginTop: 'auto',
    paddingBottom: 8,
  },
  legal: {
    fontFamily: fonts.cormorant,
    fontSize: 14,
    color: colors.creamDim,
    lineHeight: 20,
    paddingBottom: 16,
  },
});
