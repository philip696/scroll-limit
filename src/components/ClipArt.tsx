import React from 'react';
import { Image } from 'expo-image';
import { StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';
import type { Clip } from '../clips';
import { COLORS, TYPE } from '../config';

export function ClipArt({ clip, size, style }: { clip: Clip; size: 'full' | 'thumb'; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[size === 'full' ? StyleSheet.absoluteFill : styles.thumb, style]}>
      <Image
        source={clip.poster}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        cachePolicy="memory-disk"
        recyclingKey={String(clip.id)}
        accessible={false}
      />
    </View>
  );
}

export function ClipRow({ clip, note }: { clip: Clip; note?: string }) {
  return (
    <View style={styles.row}>
      <ClipArt clip={clip} size="thumb" />
      <View style={styles.copy}>
        <Text style={styles.user}>{clip.user}</Text>
        <Text style={styles.caption} numberOfLines={2}>{clip.caption}</Text>
        {!!note && <Text style={styles.note}>{note}</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  thumb: { width: 52, height: 65, borderRadius: 10, overflow: 'hidden', backgroundColor: COLORS.surfaceHi },
  row: {
    flexDirection: 'row', alignItems: 'center', gap: 12, padding: 9, borderRadius: 16,
    backgroundColor: COLORS.surfaceHi, borderWidth: StyleSheet.hairlineWidth, borderColor: COLORS.stroke,
  },
  copy: { flex: 1, paddingRight: 4 },
  user: { color: COLORS.text, fontSize: TYPE.footnote, fontWeight: '700' },
  caption: { color: COLORS.textDim, fontSize: TYPE.footnote, marginTop: 3 },
  note: { color: COLORS.accent, fontSize: TYPE.footnote, marginTop: 4, fontWeight: '600' },
});
