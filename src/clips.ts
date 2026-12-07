// Metro resolves bundled image assets from static requires.
import type { VideoSource } from 'expo-video';

// Position 9 is the tutorial so a ten-clip break can end midway through it.
export type Clip = {
  id: number;
  user: string;
  caption: string;
  topic: string;
  kind: 'short' | 'tutorial';
  duration: number;
  poster: number;
  source?: VideoSource;
  chapter?: readonly [string, string, string];
};

export const CLIPS: Clip[] = [
  {
    id: 1,
    user: '@north_gate_eats',
    caption: 'Late-night jianbing at the north gate stall',
    topic: 'food stall clip',
    kind: 'short',
    duration: 14,
    poster: require('../assets/clips/night-market.jpg'),
  },
  {
    id: 2,
    user: '@lower_pitch_fc',
    caption: 'Last-minute winner on the lower pitch',
    topic: 'football clip',
    kind: 'short',
    duration: 18,
    poster: require('../assets/clips/lower-pitch.jpg'),
  },
  {
    id: 3,
    user: '@cutcraft',
    caption: 'J-cut vs L-cut in 30 seconds · editing example',
    topic: 'editing example',
    kind: 'short',
    duration: 30,
    poster: require('../assets/clips/cutcraft.jpg'),
    chapter: ['J-cut vs. L-cut', 'J-cut: the next audio starts early', 'L-cut: the previous audio carries over'],
  },
  {
    id: 4,
    user: '@desk_diary',
    caption: 'Dorm desk reset before finals week',
    topic: 'desk setup',
    kind: 'short',
    duration: 16,
    poster: require('../assets/clips/desk-reset.jpg'),
  },
  {
    id: 5,
    user: '@after_rain',
    caption: 'Rainy evening walk down the main street',
    topic: 'street walk',
    kind: 'short',
    duration: 22,
    poster: require('../assets/clips/after-rain.jpg'),
  },
  {
    id: 6,
    user: '@library_cat',
    caption: 'The library cat has claimed a new chair',
    topic: 'cat clip',
    kind: 'short',
    duration: 12,
    poster: require('../assets/clips/library-cat.jpg'),
  },
  {
    id: 7,
    user: '@frame_by_frame',
    caption: 'How I edit a speed-ramp transition',
    topic: 'editing example',
    kind: 'short',
    duration: 26,
    poster: require('../assets/clips/speed-ramp.jpg'),
    chapter: ['Speed ramp transition', 'Mark the start and end of the ramp', 'Ease into the speed change'],
  },
  {
    id: 8,
    user: '@one_pan_dorm',
    caption: 'Five-minute tomato egg noodles, one pan',
    topic: 'recipe',
    kind: 'short',
    duration: 20,
    poster: require('../assets/clips/tomato-noodles.jpg'),
  },
  {
    id: 9,
    user: '@lakeside_evenings',
    caption: 'Sunset over the lake behind the teaching building',
    topic: 'sunset clip',
    kind: 'short',
    duration: 15,
    poster: require('../assets/clips/lake-sunset.jpg'),
  },
  {
    id: 10,
    user: '@design_lab',
    caption: 'Figma auto-layout tutorial · part 2 (3:00)',
    topic: 'auto-layout tutorial',
    kind: 'tutorial',
    duration: 180,
    poster: require('../assets/clips/auto-layout.jpg'),
    chapter: ['Auto-layout · Part 2', 'Set padding and spacing', 'Switch between Hug and Fill'],
  },
  {
    id: 11,
    user: '@court_side',
    caption: 'Pickup game, sunset run',
    topic: 'basketball clip',
    kind: 'short',
    duration: 17,
    poster: require('../assets/clips/court-side.jpg'),
  },
  {
    id: 12,
    user: '@practice_room',
    caption: 'Piano cover in the practice room',
    topic: 'piano cover',
    kind: 'short',
    duration: 24,
    poster: require('../assets/clips/practice-room.jpg'),
  },
];

export const clipAt = (index: number): Clip => CLIPS[((index % CLIPS.length) + CLIPS.length) % CLIPS.length];

export const clipById = (id: number): Clip | undefined => CLIPS.find((c) => c.id === id);
