import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, fonts } from '../theme/colors';
import { useGameStore } from '../store/useGameStore';
import { getLevelForPoints, getNextLevel, pointsToNextLevel, LEVELS } from '../data/levels';

export default function LevelUpScreen() {
  const points = useGameStore((s) => s.points);
  const completedCount = useGameStore((s) => s.completedCardIds.length);

  const current = getLevelForPoints(points);
  const next = getNextLevel(current.id);
  const toNext = next ? pointsToNextLevel(points) : 0;

  const progressPct = next
    ? Math.min(1, (points - current.requiredPoints) / (next.requiredPoints - current.requiredPoints))
    : 1;

  return (
    <SafeAreaView style={styles.root} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.inner} showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>Level Up</Text>
        <View style={styles.divider} />

        <View style={styles.currentLevel}>
          <Text style={styles.levelName}>{current.name}</Text>
          <Text style={styles.levelTagline}>{current.tagline}</Text>
        </View>

        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${Math.round(progressPct * 100)}%` }]} />
        </View>

        {next && (
          <Text style={styles.progressLabel}>
            {toNext} pts to {next.name}
          </Text>
        )}
        {!next && <Text style={styles.progressLabel}>Maximum level reached.</Text>}

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{points}</Text>
            <Text style={styles.statLabel}>Points</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{completedCount}</Text>
            <Text style={styles.statLabel}>Completed</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{current.id}</Text>
            <Text style={styles.statLabel}>Level</Text>
          </View>
        </View>

        <View style={styles.roadmap}>
          <Text style={styles.roadmapLabel}>Your Journey</Text>
          {LEVELS.map((level) => {
            const unlocked = points >= level.requiredPoints;
            return (
              <View key={level.id} style={styles.roadmapRow}>
                <View style={[styles.roadmapDot, unlocked && styles.roadmapDotUnlocked]} />
                <Text style={[styles.roadmapName, unlocked && styles.roadmapNameUnlocked]}>
                  {level.name}
                </Text>
                <Text style={styles.roadmapPts}>{level.requiredPoints} pts</Text>
              </View>
            );
          })}
        </View>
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
    paddingHorizontal: 28,
    paddingTop: 40,
    paddingBottom: 32,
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
    marginBottom: 32,
  },
  currentLevel: {
    marginBottom: 20,
  },
  levelName: {
    fontFamily: fonts.cinzelBold,
    fontSize: 26,
    color: colors.gold,
    letterSpacing: 3,
    marginBottom: 6,
  },
  levelTagline: {
    fontFamily: fonts.cormorantItalic,
    fontSize: 17,
    color: colors.creamDim,
  },
  progressTrack: {
    height: 3,
    backgroundColor: colors.creamFaint,
    borderRadius: 2,
    marginBottom: 8,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.gold,
    borderRadius: 2,
  },
  progressLabel: {
    fontFamily: fonts.cormorant,
    fontSize: 14,
    color: colors.creamDim,
    marginBottom: 32,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 40,
  },
  statBox: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.creamFaint,
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
  },
  statValue: {
    fontFamily: fonts.cinzelBold,
    fontSize: 26,
    color: colors.cream,
    marginBottom: 4,
  },
  statLabel: {
    fontFamily: fonts.cormorant,
    fontSize: 13,
    color: colors.creamDim,
    letterSpacing: 0.5,
  },
  roadmap: {
    gap: 14,
  },
  roadmapLabel: {
    fontFamily: fonts.cinzel,
    fontSize: 12,
    color: colors.gold,
    letterSpacing: 3,
    marginBottom: 6,
  },
  roadmapRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  roadmapDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.creamFaint,
  },
  roadmapDotUnlocked: {
    backgroundColor: colors.gold,
  },
  roadmapName: {
    flex: 1,
    fontFamily: fonts.cormorant,
    fontSize: 17,
    color: colors.creamDim,
  },
  roadmapNameUnlocked: {
    color: colors.cream,
  },
  roadmapPts: {
    fontFamily: fonts.cormorant,
    fontSize: 13,
    color: colors.creamDim,
  },
});
