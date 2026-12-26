import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Animated,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { colors, fonts } from '../theme/colors';
import { useNoRepeatDraw } from '../hooks/useNoRepeatDraw';
import { library } from '../data/library';
import { useGameStore, GAME_MODES } from '../store/useGameStore';
import { getLevelForPoints } from '../data/levels';
import type { PlayNavigation } from '../navigation/types';

type LastResult =
  | { type: 'complete'; pts: number }
  | { type: 'skip' }
  | null;

export default function PlayScreen() {
  const navigation = useNavigation<PlayNavigation>();
  const { draw, remaining } = useNoRepeatDraw();
  const currentCardId = useGameStore((s) => s.currentCardId);
  const completeCard = useGameStore((s) => s.completeCard);
  const skipCard = useGameStore((s) => s.skipCard);
  const points = useGameStore((s) => s.points);
  const mode = useGameStore((s) => s.mode);

  const card = currentCardId ? library.find((c) => c.id === currentCardId) ?? null : null;

  const [hasDrawn, setHasDrawn] = useState(false);
  const [lastResult, setLastResult] = useState<LastResult>(null);
  const [sessionPoints, setSessionPoints] = useState(0);

  const cardAnim = useRef(new Animated.Value(0)).current;

  const modeLabel = GAME_MODES.find((m) => m.id === mode)?.label ?? '';
  const level = getLevelForPoints(points);

  useEffect(() => {
    if (card) {
      cardAnim.setValue(0);
      Animated.spring(cardAnim, {
        toValue: 1,
        tension: 60,
        friction: 7,
        useNativeDriver: true,
      }).start();
    }
  }, [card?.id]);

  const handleDraw = useCallback(() => {
    setLastResult(null);
    setHasDrawn(true);
    draw();
  }, [draw]);

  const handleComplete = useCallback(() => {
    if (!card) return;
    setLastResult({ type: 'complete', pts: card.points });
    setSessionPoints((p) => p + card.points);
    completeCard(card.id, card.points);
  }, [card, completeCard]);

  const handleSkip = useCallback(() => {
    if (!card) return;
    setLastResult({ type: 'skip' });
    skipCard(card.id);
  }, [card, skipCard]);

  const cardStyle = {
    opacity: cardAnim,
    transform: [
      {
        scale: cardAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [0.94, 1],
        }),
      },
      {
        translateY: cardAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [20, 0],
        }),
      },
    ],
  };

  return (
    <SafeAreaView style={styles.root} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerMode}>{modeLabel}</Text>
          <Text style={styles.headerLevel}>
            {level.name}
            {sessionPoints > 0 ? `  ·  +${sessionPoints} pts` : ''}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.diceBtn}
          onPress={() => navigation.navigate('Dice')}
          activeOpacity={0.7}
        >
          <Text style={styles.diceBtnText}>DICE</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {card ? (
          <ScrollView
            contentContainerStyle={styles.cardScroll}
            showsVerticalScrollIndicator={false}
          >
            <Animated.View style={[styles.cardContainer, cardStyle]}>
              <View style={styles.cardMeta}>
                <View style={styles.levelBadge}>
                  <Text style={styles.levelText}>Level {card.level}</Text>
                </View>
                <Text style={styles.pointsBadge}>+{card.points} pts</Text>
              </View>

              <Text style={styles.cardTitle}>{card.title}</Text>

              <View style={styles.divider} />

              <Text style={styles.cardDesc}>{card.description}</Text>

              <Text style={styles.duration}>{card.duration}</Text>

              <View style={styles.actions}>
                <TouchableOpacity style={styles.skipBtn} onPress={handleSkip} activeOpacity={0.7}>
                  <Text style={styles.skipText}>SKIP</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.doneBtn} onPress={handleComplete} activeOpacity={0.85}>
                  <Text style={styles.doneText}>DONE</Text>
                </TouchableOpacity>
              </View>
            </Animated.View>
          </ScrollView>
        ) : (
          <View style={styles.emptyContainer}>
            {lastResult?.type === 'complete' && (
              <View style={styles.resultBadge}>
                <Text style={styles.resultBadgeText}>+{lastResult.pts} points earned</Text>
              </View>
            )}
            {lastResult?.type === 'skip' && (
              <View style={[styles.resultBadge, styles.resultSkip]}>
                <Text style={[styles.resultBadgeText, styles.resultSkipText]}>Skipped</Text>
              </View>
            )}

            <Text style={styles.emptyTitle}>{hasDrawn ? 'Next?' : 'Ready?'}</Text>
            <View style={styles.divider} />
            <Text style={styles.emptyTagline}>
              {hasDrawn
                ? `${remaining()} cards remaining this session.`
                : 'Draw a card to begin your session.'}
            </Text>

            <TouchableOpacity style={styles.drawBtn} onPress={handleDraw} activeOpacity={0.85}>
              <Text style={styles.drawText}>{hasDrawn ? 'DRAW ANOTHER' : 'DRAW A CARD'}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.diceLink}
              onPress={() => navigation.navigate('Dice')}
              activeOpacity={0.7}
            >
              <Text style={styles.diceLinkText}>Roll the Dice instead</Text>
            </TouchableOpacity>
          </View>
        )}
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 28,
    paddingTop: 16,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.creamFaint,
  },
  headerMode: {
    fontFamily: fonts.cinzelBold,
    fontSize: 12,
    color: colors.gold,
    letterSpacing: 3,
  },
  headerLevel: {
    fontFamily: fonts.cormorant,
    fontSize: 14,
    color: colors.creamDim,
    marginTop: 2,
  },
  diceBtn: {
    borderWidth: 1,
    borderColor: colors.goldDim,
    borderRadius: 6,
    minHeight: 44,
    minWidth: 64,
    paddingHorizontal: 14,
    paddingVertical: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  diceBtnText: {
    fontFamily: fonts.cinzel,
    fontSize: 11,
    color: colors.gold,
    letterSpacing: 2,
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  cardScroll: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: 16,
  },

  cardContainer: {
    borderWidth: 1,
    borderColor: colors.goldDim,
    borderRadius: 16,
    padding: 28,
    backgroundColor: colors.bgCard,
    gap: 14,
  },
  cardMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  levelBadge: {
    borderWidth: 1,
    borderColor: colors.goldDim,
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  levelText: {
    fontFamily: fonts.cinzel,
    fontSize: 10,
    color: colors.gold,
    letterSpacing: 2,
  },
  pointsBadge: {
    fontFamily: fonts.cinzel,
    fontSize: 11,
    color: colors.creamDim,
    letterSpacing: 1,
  },
  cardTitle: {
    fontFamily: fonts.cinzelBold,
    fontSize: 28,
    color: colors.cream,
    letterSpacing: 1,
  },
  divider: {
    width: 60,
    height: 1,
    backgroundColor: colors.gold,
    opacity: 0.5,
  },
  cardDesc: {
    fontFamily: fonts.cormorant,
    fontSize: 19,
    color: colors.creamDim,
    lineHeight: 28,
  },
  duration: {
    fontFamily: fonts.cormorantItalic,
    fontSize: 15,
    color: colors.gold,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 4,
  },
  skipBtn: {
    flex: 1,
    minHeight: 48,
    paddingVertical: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.creamFaint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  skipText: {
    fontFamily: fonts.cinzel,
    fontSize: 12,
    color: colors.creamDim,
    letterSpacing: 3,
  },
  doneBtn: {
    flex: 2,
    minHeight: 48,
    paddingVertical: 15,
    borderRadius: 8,
    backgroundColor: colors.red,
    alignItems: 'center',
    justifyContent: 'center',
  },
  doneText: {
    fontFamily: fonts.cinzelBold,
    fontSize: 12,
    color: colors.cream,
    letterSpacing: 3,
  },

  emptyContainer: {
    alignItems: 'center',
    gap: 16,
  },
  resultBadge: {
    backgroundColor: colors.redDim,
    borderRadius: 6,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginBottom: 4,
  },
  resultSkip: {
    backgroundColor: colors.creamFaint,
  },
  resultBadgeText: {
    fontFamily: fonts.cinzel,
    fontSize: 11,
    color: colors.cream,
    letterSpacing: 2,
  },
  resultSkipText: {
    color: colors.creamDim,
  },
  emptyTitle: {
    fontFamily: fonts.cinzelBold,
    fontSize: 48,
    color: colors.cream,
    letterSpacing: 6,
  },
  emptyTagline: {
    fontFamily: fonts.cormorantItalic,
    fontSize: 17,
    color: colors.creamDim,
    textAlign: 'center',
    paddingHorizontal: 8,
  },
  drawBtn: {
    marginTop: 8,
    backgroundColor: colors.red,
    paddingVertical: 18,
    paddingHorizontal: 44,
    borderRadius: 8,
  },
  drawText: {
    fontFamily: fonts.cinzelBold,
    fontSize: 13,
    color: colors.cream,
    letterSpacing: 4,
  },
  diceLink: {
    marginTop: 4,
    paddingVertical: 8,
  },
  diceLinkText: {
    fontFamily: fonts.cormorantItalic,
    fontSize: 16,
    color: colors.gold,
  },
});
