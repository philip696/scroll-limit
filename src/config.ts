// Central place for the knobs you're most likely to tweak.
// Warm paper surfaces and ink typography, with violet for session controls.

export const COLORS = {
  bg: '#F5F1EA',
  surface: '#FFFCF7',
  surfaceHi: '#F0ECE6',
  stroke: '#DBD4D0',
  text: '#231D2D',
  textDim: '#554D5D',
  textMute: '#6C6270',
  accent: '#563DB0',
  accentInk: '#FFFFFF',
  lavender: '#E9E0FF',
  amber: '#92510D',
  amberInk: '#542A08',
  amberSurface: '#FFE3AA',
  success: '#214F3E',
  successSurface: '#DAE9DF',
  like: '#FF95B6',
  scrim: 'rgba(27,21,40,0.36)',
  snackbar: '#E9E0FF',
};

export const TYPE = {
  largeTitle: 42,
  title2: 32,
  headline: 17,
  body: 17,
  subhead: 15,
  footnote: 13,
  tab: 10,
};

export const SPACE = {
  margin: 20, // screen margins
  sheet: 24, // sheet padding
  button: 52, // button height
  touch: 44, // minimum touch target
};

// Break lengths offered on the opening sheet. DEFAULT_BREAK is pre-selected (M14).
export const PRESETS = [5, 10, 15, 20];
export const DEFAULT_BREAK = 15;
export const FOLLOW_UP_BREAK = 5; // pre-selected for "Another break" and the one-tap option on Task done (M25)

export const PURPOSE_SUGGESTIONS = ['One editing example', 'A recipe', 'News explainer'];

// The last clip of a break plays to its end, but never longer than this before the finish card.
// A 3:00 tutorial as the last clip therefore ends the break with 2:30 left (flow T3).
export const LAST_CLIP_MAX_S = 30;

// Option on the task sheet: "After 10 more minutes" (M33 – wired, not decorative).
export const TASK_MINUTES = 10;

// "Finish this video" is only offered when at least this much of the clip is left.
export const FINISH_VIDEO_MIN_S = 20;

// Reopening the app within this window resumes the running session.
export const RESUME_WINDOW_MS = 3 * 60 * 60 * 1000;

export const FEED_LENGTH = 600; // feed positions; clips repeat from the catalogue
export const TAB_BAR_HEIGHT = 64;
