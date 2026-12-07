import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, TAB_BAR_HEIGHT } from '../config';
import { Icon, type IconName } from './Icon';

export type Tab = 'feed' | 'saved' | 'you';

const TABS: { key: Tab; label: string; icon: IconName; active: IconName }[] = [
  { key: 'feed', label: 'Feed', icon: 'play-circle-outline', active: 'play-circle' },
  { key: 'saved', label: 'Saved', icon: 'bookmark-outline', active: 'bookmark' },
  { key: 'you', label: 'You', icon: 'person-circle-outline', active: 'person-circle' },
];

export function TabBar({ tab, onChange, disabled }: { tab: Tab; onChange: (t: Tab) => void; disabled: boolean }) {
  const insets = useSafeAreaInsets();
  return (
    <View
      accessibilityRole="tablist"
      style={[styles.bar, { minHeight: TAB_BAR_HEIGHT + insets.bottom, paddingBottom: insets.bottom }]}
    >
      {TABS.map((item) => {
        const selected = item.key === tab;
        const color = selected ? COLORS.accent : COLORS.textMute;
        return (
          <Pressable key={item.key} accessibilityRole="tab" accessibilityLabel={item.label} accessibilityState={{ selected, disabled }}
            disabled={disabled} onPress={() => onChange(item.key)}
            style={({ pressed }) => [styles.tab, pressed && styles.pressed]}>
            <View style={[styles.icon, selected && styles.selected]}>
              <Icon name={selected ? item.active : item.icon} color={color} size={19} />
            </View>
            <Text style={[styles.label, { color }]}>{item.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', backgroundColor: COLORS.surface, borderTopWidth: 1, borderTopColor: COLORS.stroke },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 3, minHeight: 54 },
  icon: { width: 56, height: 29, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  selected: { backgroundColor: COLORS.lavender },
  pressed: { opacity: 0.7 },
  label: { fontSize: 11, fontWeight: '700', letterSpacing: 0.1 },
});
