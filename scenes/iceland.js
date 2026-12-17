/* ---------------------------------------------------------------------
   ICELANDIC SHELF — sub-arctic, and the sun never properly gets up.

   A low pale key light raking in almost horizontally, which is what makes
   this one read: long shadows across both boards and a hull lit down one
   side only. The sky is grey-blue overhead and bleached bone at the horizon,
   the sea is a cold green-grey, and the haze is the heaviest of any theatre
   — in this weather the horizon simply is not a line.

   After dark it earns its keep: the glow goes green and comes up hard, so
   there is an aurora sitting along the horizon and a trace of it down in the
   water. Nothing is drawn for it — it is the same horizon glow every theatre
   has, turned to a colour that only means one thing this far north.

   And it snows. Two thin layers of it, carried sideways by the hardest wind
   of the three rather than falling: the near one fat and slow, the far one
   fine and faint. It is kept well under what the air could hold, because the
   point of it is depth, and a blizzard you cannot see the boards through is
   not depth.
   --------------------------------------------------------------------- */
export default {
  id: 'iceland',
  name: 'Icelandic Shelf',
  blurb: 'Glacial peaks under the northern lights. Snow drifts across the ice shelf.',
  event: 'ice',
  sparkle: 0x91ffe4,
  sun: [-0.62, 0.05, -0.78],
  moon: [0.60, 0.22, -0.77],
  /* The hardest wind of the three, out of the north-west, and black basalt
     for the stacks. Nothing grows here, so there is no frond colour worth
     setting and no cay to put one on. `fall` is the snow: not quite white,
     because snow in this light never is. */
  world: {
    wind: 1.5, windDir: [0.62, 0.78],
    land: 0x2d3a46, landH: 1.45,
    rock: 0x7198af, bird: 0xe8eef4,
    fall: 0xeef6ff,
  },
  props: [
    { kind: 'stacks', x: -32, z: -26, r: 6, n: 4, h: 7, rot: 0.6 },
    { kind: 'stacks', x: 36, z: -18, r: 4, n: 3, h: 5, rot: -0.8 },
    { kind: 'stacks', x: 8, z: -46, r: 7, n: 5, h: 9, rot: 1.9 },
    // fulmars: they glide far more than they flap, which is most of what
    // tells you they are fulmars
    { kind: 'birds', n: 6, r: 28, y: 9, size: 0.6 },
    { kind: 'clouds', n: 16, y: 82, size: 94 },
    /* Snow, in two layers, because one layer of identical flakes is a
       screen effect and two with different sizes is weather. The near one
       is fatter, slower and swirls hard — this wind is the hardest of the
       three and the flakes are not falling so much as being carried. The
       far one is fine, faster and faint, and is most of what gives the air
       any depth at all. Kept deliberately thin: at full strength it would
       be a blizzard, and a blizzard you cannot see the boards through. */
    { kind: 'fall', n: 260, size: 0.105, speed: 1.9, swirl: 1.5, op: 0.5, span: 46 },
    { kind: 'fall', n: 400, size: 0.085, speed: 2.8, swirl: 0.9, op: 0.3, span: 104 },
  ],
  day: {
    fog: 0xa8bac4,
    key: 0xffe6d0, keyI: 1.6, keyPos: [-30, 20, -24],
    hemiSky: 0xc8d8e4, hemiGnd: 0x2c3a40, hemiI: 1.25,
    fill: 0x9fb8cc, fillI: 0.70, exposure: 1.05,
    sky: { top: 0x2c4a66, mid: 0x6f90a8, hor: 0xe8d8c4 },
    water: { deep: 0x071a20, shallow: 0x225e77, skyH: 0xcbc4bc, skyT: 0x4a6a84 },
    cloud: 0xd8dde0, haze: 0.70, turb: 0.20, glow: 0x8fd8e8, glowI: 0.04,
    grad2: [0x2c4a66, 0x56788e, 0x10242c],
  },
  night: {
    fog: 0x0e1a24,
    key: 0xd4e8ff, keyI: 0.72, keyPos: [28, 30, -30],
    hemiSky: 0x44607f, hemiGnd: 0x060c14, hemiI: 0.44,
    fill: 0x3a5c7c, fillI: 0.28, exposure: 1.26,
    sky: { top: 0x01040c, mid: 0x05121f, hor: 0x164d57 },
    water: { deep: 0x01060a, shallow: 0x06202a, skyH: 0x152b3e, skyT: 0x080f24 },
    cloud: 0x1b2634, haze: 0.35, turb: 0.10, glow: 0x3fe0a8, glowI: 0.21,
    grad2: [0x041224, 0x08202f, 0x01060c],
  },
};
