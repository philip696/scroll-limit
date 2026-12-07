import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../config';
import { Icon } from './Icon';

export const displayFont = Platform.select({ ios: 'Georgia', android: 'serif', default: 'Georgia' });

export function Brand() {
  return (
    <View style={styles.row} accessibilityLabel="Purpose Bar">
      <View style={styles.mark}><Icon name="flag" size={16} color={COLORS.accentInk} /></View>
      <Text style={styles.wordmark}>Purpose Bar</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 9, alignItems: 'center' },
  mark: {
    width: 31, height: 31, borderRadius: 12, alignItems: 'center', justifyContent: 'center',
    backgroundColor: COLORS.accent,
  },
  wordmark: { color: COLORS.text, fontFamily: displayFont, fontSize: 28, letterSpacing: -1.25 },
});
