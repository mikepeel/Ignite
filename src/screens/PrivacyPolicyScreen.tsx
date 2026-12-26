import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, fonts } from '../theme/colors';
import type { PrivacyPolicyScreenProps } from '../navigation/types';

export default function PrivacyPolicyScreen({ navigation }: PrivacyPolicyScreenProps) {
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
        <Text style={styles.headerTitle}>PRIVACY</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>Privacy Policy</Text>
        <View style={styles.divider} />
        <Text style={styles.lead}>Your play stays on this device</Text>

        <Text style={styles.body}>
          IGNITE is a private companion for consenting adults 18 and over. This policy explains what
          the app stores on this device and what it does not send off the device.
        </Text>

        <Text style={styles.section}>On-device storage</Text>
        <Text style={styles.body}>
          Age confirmation, progress, points, preferences, and session history are stored only on
          this device using AsyncStorage. IGNITE has no accounts, no servers, and no cloud sync.
          AsyncStorage is local device storage. IGNITE does not encrypt that store beyond the
          protection provided by the operating system.
        </Text>

        <Text style={styles.section}>What stays on this device</Text>
        <Text style={styles.body}>
          The developer does not receive personal data from IGNITE. The app does not ask for your
          name, email, contacts, location, photos, or payment details. There are no ads, no
          analytics, and no tracking code in the app.
        </Text>

        <Text style={styles.section}>Sharing</Text>
        <Text style={styles.body}>
          IGNITE does not sell, rent, or share app data with third parties. What you do in the app
          stays on the device unless you choose to share it yourselves.
        </Text>

        <Text style={styles.section}>Adults only</Text>
        <Text style={styles.body}>
          IGNITE is strictly for consenting adults 18 years of age or older. It is not directed at
          children, and it is not intended for anyone under 18. Access requires you to confirm that
          you are 18 or older. That confirmation is stored on this device and is not an identity
          check.
        </Text>

        <Text style={styles.section}>App switcher</Text>
        <Text style={styles.body}>
          When IGNITE is inactive or in the background, the app shows a cover screen so the app
          switcher does not display the current prompt.
        </Text>

        <Text style={styles.section}>Clearing your data</Text>
        <Text style={styles.body}>
          Reset Current Session on the More screen clears the cards drawn in the current session and
          the current prompt. Points, completed cards, preferences, and age confirmation stay on
          this device.
        </Text>
        <Text style={styles.body}>
          Erase All Local Data on the More screen deletes the on-device store, including age
          confirmation, progress, points, preferences, and session history, and returns the app to
          the 18+ age confirmation screen.
        </Text>
        <Text style={styles.body}>
          Uninstalling the app also removes the on-device store with the app.
        </Text>

        <Text style={styles.section}>Changes</Text>
        <Text style={styles.body}>
          If this policy changes, the updated text will appear on this screen. Please review this
          screen after an update.
        </Text>

        <Text style={styles.meta}>Last updated December 2026</Text>
      </ScrollView>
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
  scroll: {
    paddingHorizontal: 28,
    paddingTop: 36,
    paddingBottom: 48,
  },
  heading: {
    fontFamily: fonts.cinzelBold,
    fontSize: 34,
    color: colors.cream,
    letterSpacing: 3,
  },
  divider: {
    width: 60,
    height: 1,
    backgroundColor: colors.gold,
    opacity: 0.7,
    marginVertical: 16,
  },
  lead: {
    fontFamily: fonts.cormorantItalic,
    fontSize: 20,
    color: colors.gold,
    marginBottom: 24,
  },
  section: {
    fontFamily: fonts.cinzel,
    fontSize: 12,
    color: colors.gold,
    letterSpacing: 2,
    marginBottom: 10,
    marginTop: 6,
  },
  body: {
    fontFamily: fonts.cormorant,
    fontSize: 18,
    color: colors.creamDim,
    lineHeight: 28,
    marginBottom: 18,
  },
  meta: {
    fontFamily: fonts.cinzel,
    fontSize: 11,
    color: colors.creamFaint,
    letterSpacing: 2,
    marginTop: 12,
  },
});
