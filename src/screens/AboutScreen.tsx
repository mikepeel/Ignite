import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, fonts } from '../theme/colors';
import type { AboutScreenProps } from '../navigation/types';

export default function AboutScreen({ navigation }: AboutScreenProps) {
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
        <Text style={styles.headerTitle}>ABOUT</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>IGNITE</Text>
        <View style={styles.divider} />
        <Text style={styles.lead}>for couples who dare to stay close</Text>

        <Text style={styles.body}>
          IGNITE is a private companion for adults who want more closeness, play, and intention in
          their relationship. Draw a prompt, set the mood, and move at a pace that feels right for
          you.
        </Text>
        <Text style={styles.body}>
          Progress, points, and preferences stay on this device. There is no account, and nothing is
          shared unless you choose to share it yourselves.
        </Text>
        <Text style={styles.body}>
          Play together or solo. Skip anything that does not feel right. The goal is connection, not
          performance.
        </Text>

        <Text style={styles.meta}>Version 1.0</Text>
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
    letterSpacing: 4,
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
