import React, { useState } from 'react';
import { Keyboard, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { COLORS, FOLLOW_UP_BREAK, PRESETS, PURPOSE_SUGGESTIONS, TYPE } from '../config';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { clipAt } from '../clips';
import { Brand, displayFont } from '../components/Brand';
import { ClipArt } from '../components/ClipArt';
import { Sheet } from '../components/Sheet';
import { Icon } from '../components/Icon';
import { Button, Chip } from '../components/ui';

export type PromptVariant = 'open' | 'break' | 'purpose';

type Choice = { kind: 'break'; n: number } | { kind: 'purpose' } | null;

type Props = {
  variant: PromptVariant; // open = "What are you here for?" (T1-01/T2-01); break = "Another break" (T3-07)
  defaultBreak: number;
  lastBreak?: number;
  onStartBreak: (n: number) => void;
  onStartPurpose: (purpose: string) => void;
  onBrowse: () => void;
  onDismiss: () => void;
};

export function PromptSheet({
  variant,
  defaultBreak,
  lastBreak,
  onStartBreak,
  onStartPurpose,
  onBrowse,
  onDismiss,
}: Props) {
  // M14: the usual (or last-used) length is pre-selected, so a break is one tap.
  const insets = useSafeAreaInsets();
  const isOpening = variant === 'open';
  const preselect = variant === 'break' ? FOLLOW_UP_BREAK : lastBreak ?? defaultBreak;
  const [choice, setChoice] = useState<Choice>(
    variant === 'purpose' ? { kind: 'purpose' } : { kind: 'break', n: preselect },
  );
  const [text, setText] = useState('');

  const pickBreak = (n: number) => {
    Keyboard.dismiss();
    // M4: every chip responds; tapping the selected one clears the choice.
    setChoice((c) => (c?.kind === 'break' && c.n === n ? null : { kind: 'break', n }));
  };

  const purpose = text.trim();
  const ready = (choice?.kind === 'break') || (choice?.kind === 'purpose' && purpose.length > 0);

  const start = () => {
    if (choice?.kind === 'break') onStartBreak(choice.n);
    else if (choice?.kind === 'purpose' && purpose) onStartPurpose(purpose);
  };

  const label =
    choice?.kind === 'break' ? `Start ${choice.n}-clip break` : choice?.kind === 'purpose' && purpose ? 'Start looking' : 'Start';

  const caption =
    choice?.kind === 'break'
      ? variant === 'open' && choice.n === lastBreak && lastBreak !== defaultBreak
        ? 'Same as last time'
        : choice.n === defaultBreak && variant === 'open'
          ? 'Your usual'
          : ''
      : '';

  const title =
    variant === 'open' ? 'What are you here for?' : variant === 'break' ? 'Another break' : 'Look for something';
  const subtitle =
    variant === 'open'
      ? 'Choose a short break or find something specific.'
      : variant === 'break'
        ? 'Choose how many clips you’d like to watch.'
        : 'Name what you came for. Only you decide when it’s found.';

  return (
    <Sheet title={isOpening ? undefined : title} subtitle={isOpening ? undefined : subtitle}
      onDismiss={onDismiss} fullPage={isOpening}>
      {isOpening && (
        <View style={[styles.intro, { paddingTop: insets.top + 12 }]}>
          <Brand />
          <View style={styles.preview} accessibilityElementsHidden>
            <ClipArt clip={clipAt(0)} size="thumb" style={[styles.previewCard, styles.previewLeft]} />
            <ClipArt clip={clipAt(6)} size="thumb" style={[styles.previewCard, styles.previewCenter]} />
            <ClipArt clip={clipAt(9)} size="thumb" style={[styles.previewCard, styles.previewRight]} />
          </View>
          <Text accessibilityRole="header" style={styles.heading}>{title}</Text>
          <Text style={styles.introText}>{subtitle}</Text>
        </View>
      )}
      {variant !== 'purpose' && (
        <View style={styles.section}>
          <View style={styles.labelRow}>
            <View style={styles.labelGroup}><Icon name="hourglass-outline" size={16} color={COLORS.accent} /><Text style={styles.label}>A short break</Text></View>
            {!!caption && <Text style={styles.caption}>{caption}</Text>}
          </View>
          <View style={styles.lengths}>
            {PRESETS.map((n) => {
              const selected = choice?.kind === 'break' && choice.n === n;
              return (
                <Pressable key={n} accessibilityRole="button" accessibilityLabel={`${n} clips`}
                  accessibilityState={{ selected }} onPress={() => pickBreak(n)}
                  style={[styles.length, selected && styles.lengthSelected]}>
                  <Text style={[styles.number, selected && styles.lengthInk]}>{n}</Text>
                  <Text style={[styles.unit, selected && styles.lengthInk]}>clips</Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      )}

      {variant !== 'break' && (
        <View style={styles.section}>
          <View style={styles.labelGroup}><Icon name="search-outline" size={16} color={COLORS.accent} /><Text style={styles.label}>Something specific</Text></View>
          <TextInput
            value={text}
            onChangeText={(t) => {
              setText(t);
              setChoice({ kind: 'purpose' });
            }}
            onFocus={() => setChoice({ kind: 'purpose' })}
            placeholder="e.g. one editing example"
            placeholderTextColor={COLORS.textMute}
            style={[styles.input, choice?.kind === 'purpose' && styles.inputActive]}
            returnKeyType="go"
            onSubmitEditing={start}
            maxLength={60}
            accessibilityLabel="What are you looking for?"
          />
          <View style={styles.chips}>
            {PURPOSE_SUGGESTIONS.map((s) => (
              <Chip
                key={s}
                label={s === 'One editing example' ? 'Editing example' : s === 'A recipe' ? 'Recipe' : s}
                accessibilityLabel={s}
                selected={choice?.kind === 'purpose' && purpose === s}
                onPress={() => {
                  setText(s);
                  setChoice({ kind: 'purpose' });
                }}
              />
            ))}
          </View>
        </View>
      )}

      <View style={styles.actions}>
        {/* M27: readable hint above a plain "Start" instead of faint text inside the button */}
        {!ready && (
          <Text style={styles.hint}>
            {variant === 'open' ? 'Choose a break or a purpose' : variant === 'break' ? 'Choose a length' : 'Type what you’re looking for'}
          </Text>
        )}
        <Button label={label} onPress={start} disabled={!ready} />
        {variant === 'open' && (
          <Button
            variant="ghost"
            label="Just browse"
            onPress={onBrowse}
            accessibilityHint="Opens the feed without a break or purpose"
          />
        )}
      </View>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  intro: { gap: 7 },
  preview: {
    height: 154, borderRadius: 24, backgroundColor: COLORS.lavender, overflow: 'hidden',
    flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, marginTop: 8, marginBottom: 7,
  },
  previewCard: { width: '27%', height: 107, borderRadius: 14, borderWidth: 2, borderColor: COLORS.surface },
  previewLeft: { transform: [{ rotate: '-11deg' }, { translateY: 12 }] },
  previewCenter: { height: 124, transform: [{ rotate: '-1deg' }], zIndex: 1 },
  previewRight: { transform: [{ rotate: '10deg' }, { translateY: 9 }] },
  heading: { fontFamily: displayFont, fontSize: 46, lineHeight: 47, letterSpacing: -2.25, color: COLORS.text, maxWidth: 300 },
  introText: { fontSize: 14, color: COLORS.textDim, lineHeight: 20 },
  section: { marginTop: 19, gap: 8 },
  labelRow: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  labelGroup: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  label: { color: COLORS.text, fontSize: TYPE.subhead, fontWeight: '600' },
  caption: { color: COLORS.accent, fontSize: TYPE.footnote, fontWeight: '600' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  lengths: { flexDirection: 'row', gap: 8 },
  length: {
    flex: 1, minWidth: 0, minHeight: 62, justifyContent: 'center', alignItems: 'center', gap: 1,
    borderRadius: 16, backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.stroke,
  },
  lengthSelected: { backgroundColor: COLORS.accent, borderColor: COLORS.accent },
  number: { color: COLORS.text, fontFamily: displayFont, fontSize: 25, letterSpacing: -0.7 },
  unit: { color: COLORS.textDim, fontSize: 11, fontWeight: '700' },
  lengthInk: { color: COLORS.accentInk },
  input: {
    height: 48,
    borderRadius: 12,
    backgroundColor: COLORS.surfaceHi,
    borderWidth: 1,
    borderColor: COLORS.stroke,
    color: COLORS.text,
    fontSize: TYPE.body,
    paddingHorizontal: 14,
  },
  inputActive: { borderColor: COLORS.accent },
  actions: { marginTop: 17, gap: 2 },
  hint: { color: COLORS.textDim, fontSize: TYPE.footnote, textAlign: 'center' },
});
