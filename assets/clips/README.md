# Reel media

The twelve JPGs are original stills generated with the built-in ImageGen tool. They depict fictional campus reels. The simulator animates these stills locally and uses the catalogue duration for playback and lesson captions.

The prompts asked for candid, photorealistic, logo-free smartphone scenes of a night market, campus football, a J-cut/L-cut edit, a dorm desk, a rainy street, a library cat, a speed ramp edit, tomato egg noodles, a lake at sunset, an auto-layout tutorial, basketball and piano practice. A second prompt requested portrait compositions for the night market, speed ramp and auto-layout reels.

To add a team-owned vertical MP4, keep its JPG as the poster and add its source and actual duration to the corresponding item in `src/clips.ts`.

```ts
source: require('../assets/clips/food-stall.mp4'),
duration: 14,
```

Keep reel 10 close to three minutes so the 10-clip break can end while the tutorial is in progress.
