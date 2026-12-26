import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, fonts } from '../theme/colors';
import type { SetupScreenProps } from '../navigation/types';
import { useGameStore, GAME_MODES } from '../store/useGameStore';
import { ALL_TAGS, FILTERABLE_TAG_LABELS } from '../data/library';
import type { Tag } from '../data/library';

const MODE_GLYPHS: Record<string, string> = {
  'warm-up': 'o',
  playful: '*',
  romantic: '+',
  passionate: 'x',
  adventurous: '#',
};

export default function SetupScreen({ navigation }: SetupScreenProps) {
  const mode = useGameStore((s) => s.mode);
  const offLimitsTags = useGameStore((s) => s.offLimitsTags);
  const setMode = useGameStore((s) => s.setMode);
  const toggleOffLimitsTag = useGameStore((s) => s.toggleOffLimitsTag);
  const startGame = useGameStore((s) => s.startGame);

  function handleContinue() {
    startGame();
    navigation.navigate('Main');
  }

  return (
    <SafeAreaView style={styles.root}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Set the Mood</Text>
          <View style={styles.divider} />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Choose your intensity</Text>
          <View style={styles.modeList}>
            {GAME_MODES.map((m) => {
              const active = mode === m.id;
              return (
                <TouchableOpacity
                  key={m.id}
                  style={[styles.modeCard, active && styles.modeCardActive]}
                  onPress={() => setMode(m.id)}
                  activeOpacity={0.75}
                >
                  <Text style={[styles.modeGlyph, active && styles.modeGlyphActive]}>
                    {MODE_GLYPHS[m.id]}
                  </Text>
                  <View style={styles.modeText}>
                    <Text style={[styles.modeName, active && styles.modeNameActive]}>
                      {m.label}
                    </Text>
                    <Text style={[styles.modeTagline, active && styles.modeTaglineActive]}>
                      {m.tagline}
                    </Text>
                  </View>
                  {active && <View style={styles.modeCheck} />}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Off the table</Text>
          <Text style={styles.sectionSub}>Tap a category to exclude it from your session</Text>
          <View style={styles.tagGrid}>
            {ALL_TAGS.map((tag) => {
              const excluded = offLimitsTags.includes(tag as Tag);
              return (
                <TouchableOpacity
                  key={tag}
                  style={[styles.tagChip, excluded && styles.tagChipExcluded]}
                  onPress={() => toggleOffLimitsTag(tag as Tag)}
                  activeOpacity={0.7}
                >
                  {excluded && <Text style={styles.tagX}>x </Text>}
                  <Text style={[styles.tagText, excluded && styles.tagTextExcluded]}>
                    {FILTERABLE_TAG_LABELS[tag]}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <TouchableOpacity
          style={styles.continueBtn}
          onPress={handleContinue}
          activeOpacity={0.85}
        >
          <Text style={styles.continueText}>CONTINUE</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  scroll: {
    paddingHorizontal: 28,
    paddingTop: 40,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 36,
  },
  title: {
    fontFamily: fonts.cinzelBold,
    fontSize: 38,
    color: colors.cream,
    letterSpacing: 4,
    marginBottom: 16,
  },
  divider: {
    width: 80,
    height: 1,
    backgroundColor: colors.gold,
    opacity: 0.7,
  },
  section: {
    marginBottom: 36,
  },
  sectionLabel: {
    fontFamily: fonts.cormorant,
    fontSize: 21,
    color: colors.gold,
    marginBottom: 6,
    letterSpacing: 0.3,
  },
  sectionSub: {
    fontFamily: fonts.cormorantItalic,
    fontSize: 15,
    color: colors.creamDim,
    marginBottom: 16,
  },
  modeList: {
    gap: 10,
  },
  modeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.creamFaint,
    borderRadius: 10,
    paddingVertical: 16,
    paddingHorizontal: 18,
    gap: 16,
  },
  modeCardActive: {
    borderColor: colors.gold,
    backgroundColor: 'rgba(201, 168, 76, 0.07)',
  },
  modeGlyph: {
    fontFamily: fonts.cinzel,
    fontSize: 20,
    color: colors.creamDim,
    width: 24,
    textAlign: 'center',
  },
  modeGlyphActive: {
    color: colors.gold,
  },
  modeText: {
    flex: 1,
  },
  modeName: {
    fontFamily: fonts.cinzel,
    fontSize: 14,
    color: colors.creamDim,
    letterSpacing: 1.5,
    marginBottom: 3,
  },
  modeNameActive: {
    color: colors.cream,
  },
  modeTagline: {
    fontFamily: fonts.cormorantItalic,
    fontSize: 15,
    color: colors.creamDim,
  },
  modeTaglineActive: {
    color: colors.creamDim,
  },
  modeCheck: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.gold,
  },
  tagGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  tagChip: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 44,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.goldDim,
    backgroundColor: 'rgba(201, 168, 76, 0.1)',
  },
  tagChipExcluded: {
    borderColor: colors.creamFaint,
    backgroundColor: 'transparent',
    opacity: 0.5,
  },
  tagX: {
    fontFamily: fonts.cinzel,
    fontSize: 11,
    color: colors.red,
  },
  tagText: {
    fontFamily: fonts.cormorant,
    fontSize: 16,
    color: colors.cream,
    letterSpacing: 0.3,
  },
  tagTextExcluded: {
    color: colors.creamDim,
    textDecorationLine: 'line-through',
  },
  continueBtn: {
    backgroundColor: colors.red,
    paddingVertical: 18,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  continueText: {
    fontFamily: fonts.cinzelBold,
    fontSize: 15,
    color: colors.cream,
    letterSpacing: 5,
  },
});
