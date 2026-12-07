import React, { memo, useEffect, useRef, useState } from 'react';
import { Animated, Easing, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useVideoPlayer, VideoView, type VideoSource } from 'expo-video';
import { LinearGradient } from 'expo-linear-gradient';

import type { Clip } from '../clips';
import { COLORS } from '../config';
import { formatClock } from '../time';
import { ClipArt } from './ClipArt';
import { Icon, type IconName } from './Icon';
import { displayFont } from './Brand';

type Props = {
  index: number;
  clip: Clip;
  width: number;
  height: number;
  active: boolean;
  playing: boolean;
  showPaused: boolean;
  reduceMotion: boolean;
  saved: boolean;
  liked: boolean;
  muted: boolean;
  progress: number;
  onTogglePause: () => void;
  onToggleLike: (id: number) => void;
  onToggleMute: () => void;
  onSave: (index: number) => void;
  onShare: (clip: Clip) => void;
  onNext: () => void;
  canAdvance: boolean;
};

const DOUBLE_TAP_MS = 240;

function FeedItemBase({
  index, clip, width, height, active, playing, showPaused, reduceMotion, saved, liked, muted,
  progress, onTogglePause, onToggleLike, onToggleMute, onSave, onShare, onNext, canAdvance,
}: Props) {
  const lastTap = useRef(0);
  const tapTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [zoom] = useState(() => new Animated.Value(1));

  useEffect(() => {
    if (!active && tapTimer.current) {
      clearTimeout(tapTimer.current);
      lastTap.current = 0;
    }
    return () => {
      if (tapTimer.current) clearTimeout(tapTimer.current);
    };
  }, [active]);

  useEffect(() => {
    if (clip.source) return;
    const scale = active && !reduceMotion ? 1 + 0.055 * Math.sin(progress * Math.PI) : 1;
    const animation = Animated.timing(zoom, {
      toValue: scale, duration: reduceMotion ? 0 : 250, easing: Easing.linear,
      useNativeDriver: Platform.OS !== 'web', isInteraction: false,
    });
    animation.start();
    return () => animation.stop();
  }, [active, clip.source, progress, reduceMotion, zoom]);

  const tap = () => {
    const now = Date.now();
    if (now - lastTap.current < DOUBLE_TAP_MS) {
      if (tapTimer.current) clearTimeout(tapTimer.current);
      lastTap.current = 0;
      if (!liked) onToggleLike(clip.id);
    } else {
      lastTap.current = now;
      tapTimer.current = setTimeout(onTogglePause, DOUBLE_TAP_MS);
    }
  };

  const chapter = clip.chapter?.[Math.min(2, Math.floor(progress * 3))];
  const likes = (1.2 + ((clip.id * 139) % 420) / 100 + (liked ? 0.01 : 0)).toFixed(1) + 'K';

  return (
    <View
      style={[styles.reel, { width, height }]}
      pointerEvents={active ? 'auto' : 'none'}
      aria-hidden={!active}
      accessibilityElementsHidden={!active}
      importantForAccessibility={active ? 'auto' : 'no-hide-descendants'}
    >
      <View style={styles.media}>
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={tap}
          accessibilityRole="button"
          focusable={active}
          accessibilityLabel={`${showPaused ? 'Play' : 'Pause'} reel. ${clip.caption}`}
          accessibilityActions={[
            ...(canAdvance ? [{ name: 'next', label: 'Next clip' }] : []),
            { name: 'save', label: saved ? 'Remove from Saved' : 'Save' },
          ]}
          onAccessibilityAction={({ nativeEvent }) => {
            if (nativeEvent.actionName === 'next') onNext();
            if (nativeEvent.actionName === 'save') onSave(index);
          }}
        >
          <Animated.View style={[StyleSheet.absoluteFill, { transform: [{ scale: zoom }] }]}>
            <ClipArt clip={clip} size="full" />
          </Animated.View>
          {clip.source && active && <ClipVideo source={clip.source} playing={playing} muted={muted} />}
        </Pressable>
        <LinearGradient pointerEvents="none" colors={['#150E2400', '#150E2460', '#150E24C9']}
          locations={[0, 0.63, 1]} style={styles.gradient} />

        <View pointerEvents="none" style={styles.durationPill}>
          <Icon name="play" size={10} color="#FFFFFF" />
          <Text style={styles.duration}>{formatClock(clip.duration)}</Text>
        </View>

        {showPaused && (
          <Pressable style={styles.pause} onPress={onTogglePause} accessibilityRole="button" accessibilityLabel="Play reel">
            <Icon name="play" size={29} color="#FFFFFF" />
          </Pressable>
        )}

        <View style={styles.rail}>
          <RailButton icon={liked ? 'heart' : 'heart-outline'} label={likes} color={liked ? COLORS.like : '#FFFFFF'}
            onPress={() => onToggleLike(clip.id)} a11y={liked ? 'Unlike' : 'Like'} selected={liked} />
          <RailButton icon={saved ? 'bookmark' : 'bookmark-outline'} label={saved ? 'Saved' : 'Save'}
            color={saved ? '#E3D1FF' : '#FFFFFF'} onPress={() => onSave(index)}
            a11y={saved ? 'Remove from Saved' : 'Save'} selected={saved} />
          <RailButton icon="arrow-redo-outline" label="Share" onPress={() => onShare(clip)} a11y="Share" />
          {!!clip.source && <RailButton icon={muted ? 'volume-mute-outline' : 'volume-high-outline'}
            label={muted ? 'Unmute' : 'Mute'} onPress={onToggleMute} a11y={muted ? 'Unmute' : 'Mute'} />}
        </View>

        {!!chapter && <Text pointerEvents="none" style={styles.chapter}>{chapter}</Text>}
        <View pointerEvents="none" style={styles.transport}>
          <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
        </View>
      </View>

      <View style={styles.caption}>
        <View style={styles.article}>
          <Text style={styles.captionText} numberOfLines={2}>{clip.caption}</Text>
          <View style={styles.creator}>
            <ClipArt clip={clip} size="thumb" style={styles.avatar} />
            <Text style={styles.handle} numberOfLines={1}>{clip.user}</Text>
          </View>
        </View>
        {canAdvance && (
          <Pressable onPress={onNext} accessibilityRole="button" accessibilityLabel="Next clip"
            style={({ pressed }) => [styles.next, pressed && styles.pressed]}>
            <Icon name="arrow-down" size={21} color={COLORS.accent} />
          </Pressable>
        )}
      </View>

    </View>
  );
}

function RailButton({ icon, label, color = '#FFFFFF', onPress, a11y, selected }: {
  icon: IconName; label: string; color?: string; onPress: () => void; a11y: string; selected?: boolean;
}) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={a11y}
      accessibilityState={{ selected }} style={({ pressed }) => [styles.railButton, pressed && styles.pressed]}>
      <View style={styles.railIcon}><Icon name={icon} size={21} color={color} /></View>
      <Text style={[styles.railLabel, { color }]}>{label}</Text>
    </Pressable>
  );
}

function ClipVideo({ source, playing, muted }: { source: VideoSource; playing: boolean; muted: boolean }) {
  const player = useVideoPlayer(source, (p) => {
    p.loop = true;
  });
  useEffect(() => {
    // expo-video exposes mutable player configuration.
    // eslint-disable-next-line react-hooks/immutability
    player.muted = muted || !playing;
    if (playing) player.play();
    else player.pause();
  }, [playing, muted, player]);
  return <VideoView player={player} style={StyleSheet.absoluteFill} contentFit="cover"
    surfaceType="textureView" nativeControls={false} allowsPictureInPicture={false} />;
}

export const FeedItem = memo(FeedItemBase);

const styles = StyleSheet.create({
  reel: { backgroundColor: COLORS.bg, paddingHorizontal: 16, paddingBottom: 8, overflow: 'hidden' },
  media: {
    flex: 1, minHeight: 0, overflow: 'hidden', borderRadius: 27, position: 'relative',
    backgroundColor: '#251A30', justifyContent: 'center', alignItems: 'center',
  },
  gradient: { position: 'absolute', left: 0, right: 0, bottom: 0, height: '56%' },
  durationPill: {
    position: 'absolute', left: 13, top: 13, backgroundColor: '#211629D9', borderRadius: 18,
    flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 9, paddingVertical: 6,
  },
  duration: { color: '#FFFFFF', fontSize: 11, fontWeight: '700', fontVariant: ['tabular-nums'] },
  pause: {
    width: 62, height: 62, borderRadius: 31, backgroundColor: '#211629C9',
    borderWidth: 1, borderColor: '#FFFFFF44', alignItems: 'center', justifyContent: 'center', paddingLeft: 2,
  },
  rail: { position: 'absolute', right: 12, bottom: 28, alignItems: 'center', gap: 8 },
  railButton: { alignItems: 'center', minWidth: 44, minHeight: 51, gap: 3 },
  railIcon: {
    width: 43, height: 43, borderRadius: 22, alignItems: 'center', justifyContent: 'center',
    backgroundColor: '#211629DB', borderWidth: 1, borderColor: '#FFFFFF38',
  },
  railLabel: { fontSize: 10, fontWeight: '800', textShadowColor: '#000', textShadowRadius: 4 },
  caption: { paddingTop: 10, paddingHorizontal: 2, flexDirection: 'row', alignItems: 'center', gap: 12 },
  article: { flex: 1, gap: 6 },
  chapter: {
    position: 'absolute', left: 15, right: 66, bottom: 30, color: '#FFF6FF',
    borderLeftWidth: 2, borderColor: '#DCC8FF', paddingLeft: 8,
    textShadowColor: '#000', textShadowRadius: 6, fontSize: 13, fontWeight: '700',
  },
  creator: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  avatar: { width: 21, height: 21, borderRadius: 11, borderWidth: 1, borderColor: '#4D38664D' },
  handle: { color: COLORS.textDim, fontSize: 12, fontWeight: '700', flexShrink: 1 },
  captionText: { color: COLORS.text, fontFamily: displayFont, fontSize: 22, lineHeight: 25, letterSpacing: -0.6 },
  transport: {
    position: 'absolute', bottom: 10, left: 16, right: 16, height: 3,
    borderRadius: 2, backgroundColor: '#FFFFFF59', overflow: 'hidden',
  },
  progressFill: { height: '100%', borderRadius: 2, backgroundColor: '#ECDEFF' },
  next: {
    width: 47, height: 47, borderRadius: 24, backgroundColor: COLORS.lavender,
    alignItems: 'center', justifyContent: 'center',
  },
  pressed: { opacity: 0.7, transform: [{ scale: 0.96 }] },
});
