import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, fonts } from '../theme/colors';
import type { TermsScreenProps } from '../navigation/types';

export default function TermsScreen({ navigation }: TermsScreenProps) {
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
        <Text style={styles.headerTitle}>TERMS</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>Terms of Use</Text>
        <View style={styles.divider} />
        <Text style={styles.lead}>Play with care, and only by choice</Text>

        <Text style={styles.body}>
          By using IGNITE, you agree to these terms. If you do not agree, do not use the app.
        </Text>

        <Text style={styles.section}>Adults only</Text>
        <Text style={styles.body}>
          IGNITE is strictly for consenting adults 18 years of age or older. The app includes
          romantic, sensual, and intimate themes that are not appropriate for minors. Access
          requires you to confirm that you are 18 or older before the rest of the app is shown, and
          again after Erase All Local Data. That confirmation is a self-attestation stored on this
          device. It is not an identity check.
        </Text>

        <Text style={styles.section}>Consent and play</Text>
        <Text style={styles.body}>
          Every prompt is optional. Talk first, agree together, and skip anything that does not feel
          right. Consent can be withdrawn at any time. IGNITE is not therapy, medical advice, or a
          substitute for honest conversation between partners.
        </Text>

        <Text style={styles.section}>Entertainment only</Text>
        <Text style={styles.body}>
          All content is fictional and offered for entertainment. You are responsible for how you
          use the app and for the choices you make with a partner.
        </Text>

        <Text style={styles.section}>Local data</Text>
        <Text style={styles.body}>
          IGNITE stores age confirmation, progress, points, preferences, and session history only on
          this device with AsyncStorage. There are no accounts, servers, ads, analytics, or tracking
          code in the app. Reset Current Session on the More screen clears the cards drawn in the
          current session and the current prompt. Erase All Local Data on the More screen deletes
          all of that on-device data and returns the app to the 18+ age confirmation screen.
          Uninstalling the app also removes the on-device store.
        </Text>

        <Text style={styles.section}>No warranty</Text>
        <Text style={styles.body}>
          IGNITE is provided as is, without warranties of any kind. To the fullest extent permitted
          by law, the developer is not liable for any outcome arising from use of the app.
        </Text>

        <Text style={styles.section}>Changes</Text>
        <Text style={styles.body}>
          These terms may be updated on this screen. Please review them after an update. Continued
          use of IGNITE after an update means you accept the revised terms.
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
