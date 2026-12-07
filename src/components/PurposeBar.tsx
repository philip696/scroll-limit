import React, { useEffect, useState } from 'react';
import { Animated, Easing, Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../config';
import type { Segment } from '../session';
import { formatClock } from '../time';
import { Icon } from './Icon';

type Props = {
  segment: Segment;
  savedCount: number;
  complete: boolean;
  task?: { remaining: number; progress: number };
  interactive: boolean;
  reduceMotion: boolean;
  onPress: () => void;
  onGotIt: () => void;
  onTaskDone: () => void;
  onSavedPress: () => void;
};

export function PurposeBar({
  segment, savedCount, complete, task, interactive, reduceMotion, onPress, onGotIt, onTaskDone, onSavedPress,
}: Props) {
  const { mode } = segment;
  const isTask = mode === 'task';
  const isBreak = mode === 'break';
  const isPurpose = mode === 'purpose';
  const count = segment.seen.length;
  const target = segment.target ?? 1;
  const timeLeft = formatClock(task?.remaining ?? 0);
  const ratio = complete ? 1 : Math.min(1, task?.progress ?? 0);
  const [fill] = useState(() => new Animated.Value(ratio));
  useEffect(() => {
    if (!isTask) return;
    const animation = Animated.timing(fill, {
      toValue: ratio, duration: reduceMotion ? 0 : 210, easing: Easing.out(Easing.cubic),
      useNativeDriver: false, isInteraction: false,
    });
    animation.start();
    return () => animation.stop();
  }, [ratio, isTask, fill, reduceMotion]);

  const width = fill.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] });
  const accent = complete ? COLORS.success : isTask ? COLORS.amberInk : COLORS.accent;
  const label = isBreak ? (complete ? 'Break done' : `${target}-clip break`)
    : isTask ? (complete ? 'Task done' : 'Task mode')
    : isPurpose ? (complete ? 'Found' : 'Looking for')
    : 'Just browsing';
  const title = isBreak ? `${count} of ${target} clips`
    : isTask ? segment.task : isPurpose ? segment.purpose : 'Tap to set a purpose';
  const colorStyle = { color: accent };

  return (
    <View
      aria-hidden={!interactive}
      accessibilityElementsHidden={!interactive}
      importantForAccessibility={interactive ? 'auto' : 'no-hide-descendants'}
      style={[styles.panel, complete ? styles.complete : isTask && styles.task]}
    >
      <View style={styles.row}>
        <Pressable onPress={onPress} disabled={!interactive} accessibilityRole="button"
          accessibilityLabel={`${label}. ${title}${isTask && !complete ? `, ${timeLeft} left` : ''}`}
          accessibilityHint="Opens session options" style={styles.open}>
          {isBreak ? (
            <View style={styles.breakRow}>
              <View style={styles.mode}>
                <Icon name={complete ? 'checkmark-circle' : 'hourglass-outline'} size={17} color={accent} />
                <Text style={[styles.label, colorStyle]}>{label}</Text>
              </View>
              <View style={styles.stat}>
                <Text style={[styles.count, colorStyle]}>{title}</Text>
                <Icon name="chevron-down" size={14} color={accent} />
              </View>
            </View>
          ) : (
            <>
              <View style={styles.mode}>
                <Icon name={complete ? 'checkmark-circle' : isTask ? 'timer-outline' : isPurpose ? 'search-outline' : 'compass-outline'} size={15} color={accent} />
                <Text style={[styles.label, colorStyle]}>{label}</Text>
              </View>
              <Text style={[styles.title, colorStyle]} numberOfLines={2}>{title}</Text>
            </>
          )}
        </Pressable>
        {isTask && !complete && (
          <View style={styles.timer}>
            <Text style={styles.time}>{timeLeft}</Text>
            <Text style={styles.timeLabel}>left</Text>
          </View>
        )}
        {isPurpose && !complete && <Pill label="Got it" onPress={onGotIt} disabled={!interactive} />}
        {isTask && !complete && <Pill label="Done" onPress={onTaskDone} amber disabled={!interactive} />}
      </View>
      {isBreak && (
        <View style={styles.steps} accessibilityElementsHidden>
          {Array.from({ length: target }, (_, index) => (
            <View key={index} style={[styles.step, complete && styles.completeStep,
              index < count && { backgroundColor: accent }]} />
          ))}
        </View>
      )}
      {isPurpose && (
        <Pressable onPress={onSavedPress} disabled={!interactive} hitSlop={8}
          accessibilityRole="button" accessibilityHint="Opens Saved" style={styles.meta}>
          <Icon name="bookmark-outline" size={13} color={accent} />
          <Text style={[styles.metaText, colorStyle]}>{savedCount} saved</Text>
          <Icon name="chevron-forward" size={11} color={accent} />
        </Pressable>
      )}
      {isTask && !complete && (
        <>
          <View style={styles.track}><Animated.View style={[styles.fill, { width }]} /></View>
          <Text style={styles.hint}>{segment.taskEnd === 'minutes'
            ? 'Recommendations paused during this task'
            : 'Recommendations paused until this video ends'}</Text>
        </>
      )}
    </View>
  );
}

function Pill({ label, onPress, amber, disabled }: {
  label: string; onPress: () => void; amber?: boolean; disabled: boolean;
}) {
  return (
    <Pressable onPress={onPress} disabled={disabled} hitSlop={5} accessibilityRole="button"
      style={({ pressed }) => [styles.pill, amber && styles.pillAmber, pressed && styles.pressed]}>
      <Text style={styles.pillText}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  panel: { minHeight: 86, justifyContent: 'center', borderRadius: 20, backgroundColor: COLORS.lavender, paddingHorizontal: 13, paddingVertical: 9 },
  complete: { backgroundColor: COLORS.successSurface },
  task: { backgroundColor: COLORS.amberSurface },
  row: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  open: { flex: 1, minHeight: 37, justifyContent: 'center', gap: 4 },
  breakRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', columnGap: 8 },
  stat: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  mode: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  label: { fontSize: 11, fontWeight: '800', letterSpacing: 0.45, textTransform: 'uppercase' },
  count: { fontSize: 20, fontWeight: '800', letterSpacing: -0.7, fontVariant: ['tabular-nums'] },
  title: { fontSize: 17, fontWeight: '800', letterSpacing: -0.35 },
  steps: { flexDirection: 'row', gap: 3, marginTop: 4, marginBottom: 5 },
  step: { flex: 1, height: 6, borderRadius: 3, backgroundColor: '#C8BAEB' },
  completeStep: { backgroundColor: '#B5D2C1' },
  timer: { alignItems: 'center', borderLeftWidth: 1, borderColor: '#D7A75E', paddingHorizontal: 6 },
  time: { color: COLORS.amberInk, fontSize: 20, fontWeight: '800', fontVariant: ['tabular-nums'] },
  timeLabel: { color: COLORS.amberInk, fontSize: 10, fontWeight: '600' },
  pill: { minHeight: 36, paddingHorizontal: 11, borderRadius: 18, backgroundColor: COLORS.accent, alignItems: 'center', justifyContent: 'center' },
  pillAmber: { backgroundColor: COLORS.amberInk },
  pillText: { color: COLORS.accentInk, fontSize: 13, fontWeight: '800' },
  pressed: { opacity: 0.7 },
  track: { height: 4, borderRadius: 3, backgroundColor: '#DDB87E', overflow: 'hidden', marginTop: 7 },
  fill: { height: '100%', borderRadius: 3, backgroundColor: COLORS.amber },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 3, minHeight: 23, alignSelf: 'flex-start' },
  metaText: { fontSize: 12, fontWeight: '700' },
  hint: { color: COLORS.amberInk, fontSize: 11, lineHeight: 15, marginTop: 5 },
});
