import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, fonts } from '../theme/colors';
import type { ContentNoticeScreenProps } from '../navigation/types';

export default function ContentNoticeScreen({ navigation }: ContentNoticeScreenProps) {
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
        <Text style={styles.headerTitle}>18+ NOTICE</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>Adults only</Text>
        <View style={styles.divider} />

        <Text style={styles.body}>
          IGNITE is intended only for consenting adults 18 years of age or older. The app includes
          romantic, sensual, and intimate themes that are not appropriate for minors.
        </Text>
        <Text style={styles.body}>
          Every prompt is optional. Talk first, agree together, and skip anything that feels
          uncomfortable. Consent can be withdrawn at any time.
        </Text>
        <Text style={styles.body}>
          All content is fictional and offered for entertainment. IGNITE is not therapy, medical
          advice, or a substitute for honest conversation between partners.
        </Text>
        <Text style={styles.body}>
          If you are under 18, close the app. Access requires you to confirm that you are 18 or
          older before the rest of the app is shown, and again after Erase All Local Data. That
          confirmation is stored on this device and is not an identity check.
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
    marginBottom: 24,
  },
  body: {
    fontFamily: fonts.cormorant,
    fontSize: 18,
    color: colors.creamDim,
    lineHeight: 28,
    marginBottom: 18,
  },
});
