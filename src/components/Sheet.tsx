import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  KeyboardAvoidingView,
  PanResponder,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from './Icon';
import { displayFont } from './Brand';
import { COLORS, SPACE, TYPE } from '../config';

type Props = {
  title?: string;
  subtitle?: string;
  fullPage?: boolean;
  /** If set, the sheet closes on a tap outside or a swipe down (M7, M23). Omit for decision cards. */
  onDismiss?: () => void;
  children: React.ReactNode;
};

/**
 * Bottom sheet over a dimmed backdrop. Slides up from the bottom (300 ms, ease-out), so moving
 * from one sheet to the next never cross-fades two cards on top of each other (M35).
 */
export function Sheet({ title, subtitle, onDismiss, fullPage, children }: Props) {
  const insets = useSafeAreaInsets();
  const [y] = useState(() => new Animated.Value(500));
  const [fade] = useState(() => new Animated.Value(0));
  const dismissRef = useRef(onDismiss);
  useLayoutEffect(() => {
    dismissRef.current = onDismiss;
  });

  useEffect(() => {
    Animated.parallel([
      Animated.timing(y, { toValue: 0, duration: 300, easing: Easing.out(Easing.cubic), useNativeDriver: Platform.OS !== 'web' }),
      Animated.timing(fade, { toValue: 1, duration: 300, useNativeDriver: Platform.OS !== 'web' }),
    ]).start();
  }, [y, fade]);

  const close = useCallback(() => {
    const done = dismissRef.current;
    if (!done) return;
    Animated.parallel([
      Animated.timing(y, { toValue: 500, duration: 220, easing: Easing.in(Easing.cubic), useNativeDriver: Platform.OS !== 'web' }),
      Animated.timing(fade, { toValue: 0, duration: 220, useNativeDriver: Platform.OS !== 'web' }),
    ]).start(({ finished }) => {
      if (finished) done();
    });
  }, [y, fade]);

  const dismissible = !!onDismiss;
  const pan = useMemo(
    () =>
      // PanResponder only stores these callbacks; the ref inside `close` is read on gesture, not render.
      // eslint-disable-next-line react-hooks/refs
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, g) =>
          dismissible && g.dy > 8 && Math.abs(g.dy) > Math.abs(g.dx) * 1.5,
        onPanResponderMove: (_, g) => y.setValue(Math.max(0, g.dy)),
        onPanResponderRelease: (_, g) => {
          if (g.dy > 110 || g.vy > 0.9) close();
          else Animated.spring(y, { toValue: 0, useNativeDriver: Platform.OS !== 'web', bounciness: 4 }).start();
        },
        onPanResponderTerminate: () =>
          Animated.spring(y, { toValue: 0, useNativeDriver: Platform.OS !== 'web', bounciness: 4 }).start(),
      }),
    [y, close, dismissible],
  );

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
      <Animated.View style={[StyleSheet.absoluteFill, styles.scrim, { opacity: fade }]}>
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={close}
          disabled={!onDismiss}
          accessible={!!onDismiss}
          accessibilityRole="button"
          accessibilityLabel="Close"
        />
      </Animated.View>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.kav}
        pointerEvents="box-none"
      >
        <Animated.View
          accessibilityViewIsModal
          style={[styles.sheet, fullPage && styles.fullPage, { transform: [{ translateY: y }] }]}
        >
          <View style={[styles.grip, fullPage && [styles.fullGrip, { top: insets.top + 7 }]]} {...pan.panHandlers}>
            {!!onDismiss && !fullPage && <View style={styles.handle} />}
            {!!onDismiss && (
              <Pressable onPress={close} accessibilityRole="button" accessibilityLabel="Close sheet"
                style={styles.close}>
                <Icon name="close" size={17} color={COLORS.textDim} />
              </Pressable>
            )}
          </View>
          <ScrollView style={fullPage ? styles.fullScroll : styles.scroll} contentContainerStyle={[styles.inner, fullPage && styles.fullInner]}
            keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
            {!!title && <Text style={styles.title} accessibilityRole="header">{title}</Text>}
            {!!subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
            {children}
          </ScrollView>
        </Animated.View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  scrim: { backgroundColor: COLORS.scrim },
  kav: { flex: 1, justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    maxHeight: '90%',
    borderWidth: 1,
    overflow: 'hidden',
    borderColor: COLORS.stroke,
  },
  fullPage: { flex: 1, maxHeight: '100%', alignSelf: 'stretch', borderTopLeftRadius: 0, borderTopRightRadius: 0, borderWidth: 0, backgroundColor: COLORS.bg },
  fullGrip: { position: 'absolute', top: 7, right: 4, left: 0, zIndex: 2 },
  fullScroll: { flex: 1 },
  fullInner: { flexGrow: 1, paddingTop: 0 },
  grip: { height: 30, alignItems: 'center', justifyContent: 'center' },
  close: {
    position: 'absolute', zIndex: 1, right: 12, top: 0, width: 42, height: 35,
    alignItems: 'center', justifyContent: 'center',
  },
  scroll: { flexGrow: 0 },
  inner: { paddingHorizontal: SPACE.sheet, paddingTop: 2, paddingBottom: 19 },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 5,
    borderRadius: 3,
    backgroundColor: COLORS.stroke,
  },
  title: { color: COLORS.text, fontSize: TYPE.title2, fontFamily: displayFont, letterSpacing: -1.25 },
  subtitle: { color: COLORS.textDim, fontSize: TYPE.subhead, marginTop: 4, lineHeight: 20 },
});
