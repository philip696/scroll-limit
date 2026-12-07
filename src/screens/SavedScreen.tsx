import React, { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { clipById } from '../clips';
import { displayFont } from '../components/Brand';
import { COLORS, SPACE, TYPE } from '../config';
import { ClipArt, ClipRow } from '../components/ClipArt';
import { Icon } from '../components/Icon';
import { Sheet } from '../components/Sheet';
import { Button } from '../components/ui';
import { formatClock } from '../time';

type Props = { library: number[]; onRemove: (clipId: number) => void };

export function SavedScreen({ library, onRemove }: Props) {
  const insets = useSafeAreaInsets();
  const clips = library.map(clipById).filter((clip) => !!clip);
  const [selected, setSelected] = useState<number | null>(null);
  const detail = clips.find((clip) => clip.id === selected);

  return (
    <View style={[styles.root, { paddingTop: insets.top + 18 }]}>
      <Text style={styles.title} accessibilityRole="header">Saved</Text>
      {clips.length === 0 ? (
        <View style={styles.empty}>
          <View style={styles.emptyIcon}><Icon name="bookmark-outline" color={COLORS.accent} size={28} /></View>
          <Text style={styles.emptyTitle}>Nothing saved yet</Text>
          <Text style={styles.body}>Tap Save on a reel to keep it here.</Text>
        </View>
      ) : (
        <>
          <Text style={styles.count}>{clips.length} saved {clips.length === 1 ? 'reel' : 'reels'}</Text>
          <FlatList
            data={clips}
            keyExtractor={(clip) => String(clip.id)}
            numColumns={2}
            columnWrapperStyle={styles.columns}
            contentContainerStyle={styles.grid}
            renderItem={({ item }) => (
              <Pressable
                style={({ pressed }) => [styles.card, pressed && styles.pressed]}
                onPress={() => setSelected(item.id)}
                accessibilityRole="button"
                accessibilityLabel={item.caption}
              >
                <View>
                  <ClipArt clip={item} size="thumb" style={styles.thumb} />
                  <Text style={styles.duration}>{formatClock(item.duration)}</Text>
                </View>
                <Text style={styles.caption} numberOfLines={2}>{item.caption}</Text>
              </Pressable>
            )}
          />
        </>
      )}
      {detail && (
        <Sheet title="Saved reel" onDismiss={() => setSelected(null)}>
          <View style={styles.detail}>
            <ClipRow clip={detail} />
            <Button variant="secondary" label="Remove from Saved" onPress={() => {
              setSelected(null);
              onRemove(detail.id);
            }} />
          </View>
        </Sheet>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg, paddingHorizontal: SPACE.margin },
  title: { color: COLORS.text, fontSize: TYPE.largeTitle, fontFamily: displayFont, letterSpacing: -1.65 },
  count: { color: COLORS.textDim, fontSize: TYPE.subhead, marginTop: 4, marginBottom: 20 },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 10, paddingBottom: 65 },
  emptyIcon: {
    width: 64, height: 64, alignItems: 'center', justifyContent: 'center', borderRadius: 23,
    backgroundColor: COLORS.lavender, borderWidth: 1, borderColor: COLORS.stroke, marginBottom: 6,
  },
  emptyTitle: { color: COLORS.text, fontSize: TYPE.headline, fontWeight: '700' },
  body: { color: COLORS.textDim, fontSize: TYPE.subhead, textAlign: 'center' },
  columns: { gap: 12 },
  grid: { gap: 12, paddingBottom: 24 },
  card: { flex: 1, maxWidth: '49%', backgroundColor: COLORS.surface, borderRadius: 17, overflow: 'hidden', paddingBottom: 12 },
  pressed: { opacity: 0.7 },
  thumb: { width: '100%', height: undefined, aspectRatio: 4 / 5, borderRadius: 0 },
  duration: {
    position: 'absolute', right: 7, bottom: 7, color: '#FFFFFF', fontSize: 11,
    backgroundColor: '#080E14DB', paddingVertical: 3, paddingHorizontal: 6, borderRadius: 6,
  },
  caption: { marginTop: 8, paddingHorizontal: 10, color: COLORS.text, fontSize: 13, lineHeight: 18, fontWeight: '600' },
  detail: { marginTop: 15, gap: 13 },
});
