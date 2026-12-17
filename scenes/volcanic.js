/* ---------------------------------------------------------------------
   VOLCANIC — a sea that has cooled over, and the thing underneath it.

   The darkest theatre, and the only one where the sea is not water. It used
   to be a red sea, which was the wrong idea twice over: a sheet of red is
   not fire, it is a filter, and it made everything that happened on top of
   it unreadable. What is here now is nearly black — matte plate, barely
   reflecting the sky at all — with the molten showing through along a vein
   network that DRIFTS, because the lava is under the crust and moving.
   Dried plate lies over whole stretches of it, so the glow is occasional
   rather than everywhere. That is what `crust` buys, and it is the only
   parameter in the whole scene format that changes what the ocean shader
   does rather than only what colour it comes out.

   The light follows from that. The key is weak — a dull ember through the
   ash, and not much of it — while the FILL comes up and goes hot, because
   in here the light is arriving from underneath; and the fill is the only
   lamp in the rig pointing that way. The background does the same work:
   black ridges standing higher than anywhere else, with an ember band
   banked along the foot of every one of them, and a glow in the air just
   above the horizon.

   The air is not empty either: ash coming down, a quarter of it going back
   up off water that hot, and a few embers rising with it — tinted to the
   theatre's own glow, so they are the same colour as whatever is coming up
   through the cracks and follow it into the night.

   It gets darker at night rather than merely colder, and the molten gets
   STRONGER, because a volcano does not care what time it is and is the only
   thing left once the sun has gone. Explosions read very differently in
   here: there is already fire in the water, so a shell going in reads as
   part of the place rather than as an event. That is the trade.
   --------------------------------------------------------------------- */
export default {
  id: 'volcanic',
  name: 'Volcanic Rift',
  blurb: 'Molten basalt, burning skies and a restless caldera. Sparks rise from the crater.',
  event: 'vent',
  sparkle: 0xff812c,
  sun: [-0.50, 0.12, -0.85],
  moon: [0.52, 0.30, -0.80],
  /* Hardly any wind — the air is heavy with ash and goes nowhere, and a crust
     does not take a swell anyway, which is most of why this sea reads as
     solid. The ridges stand higher than anywhere else, and `ember` is the
     band of light banked at the foot of all of them. Note what is NOT in the
     prop list: there are no birds. Nothing works this water, and the empty
     sky is doing as much as the colours are. */
  world: {
    wind: 0.5, windDir: [-0.42, 0.91],
    land: 0x0c0a09, landH: 1.7,
    rock: 0x120e0d, bird: 0xb8a69c,
    /* Ash: a warm grey, and LIGHTER than almost everything it is drawn over.
       Ash in the air reads by being paler than the black behind it, and a
       dark mote on a dark crust is a mote nobody can see. */
    fall: 0x9a8a80,
    ember: 0xff5a18, emberI: 1.5,
  },
  props: [
    { kind: 'stacks', x: -30, z: -24, r: 5.5, n: 4, h: 8, rot: 0.3 },
    { kind: 'stacks', x: 34, z: -22, r: 6.5, n: 5, h: 9, rot: -1.4 },
    { kind: 'stacks', x: -4, z: -48, r: 8, n: 6, h: 9, rot: 2.6 },
    { kind: 'stacks', x: 46, z: 10, r: 3, n: 2, h: 5, rot: 1.1 },
    { kind: 'clouds', n: 18, y: 96, size: 110 },
    /* Ashfall. Slower than snow and barely swirling — there is hardly any
       wind in here — and a quarter of it going UP, because a sea this hot is
       carrying as much off the water as the sky is dropping onto it. */
    { kind: 'fall', n: 300, size: 0.15, speed: 1.0, swirl: 0.55, rise: 0.25, op: 0.34, span: 54 },
    { kind: 'fall', n: 380, size: 0.07, speed: 1.5, swirl: 0.4, rise: 0.2, op: 0.22, span: 110 },
    /* And the embers: few, small, nearly all of them rising, and tinted most
       of the way to the theatre's own glow — so they are the same colour as
       whatever is coming up through the cracks, and go with it into the
       night when the glow does. */
    { kind: 'fall', n: 146, size: 0.085, speed: 1.4, swirl: 0.8, rise: 1, op: 0.72, tint: 0.88, span: 40 },
  ],
  day: {
    fog: 0x1a0e0b,
    /* Weak and high: the sun is not what is lighting this place. */
    key: 0xff9a50, keyI: 1.25, keyPos: [-26, 28, -22],
    hemiSky: 0x4a2a22, hemiGnd: 0x120806, hemiI: 0.55,
    /* The up-light. Hot, and strong for a fill, because it is standing in for
       a hundred square miles of glowing crack. */
    fill: 0xff5a28, fillI: 0.42, exposure: 1.12,
    sky: { top: 0x0a0708, mid: 0x1c100f, hor: 0x50201a },
    /* Nearly black, and nearly matte. The crust path darkens this further and
       kills most of the reflection on top of it — these are the colours of
       the plate itself, not of a sea. */
    water: { deep: 0x070403, shallow: 0x341525, skyH: 0x241612, skyT: 0x14100f },
    cloud: 0x4a2e28, haze: 0.60, turb: 0.10, glow: 0xff4a10, glowI: 0.16, crust: 0.65,
    grad2: [0x0b0809, 0x24110e, 0x0a0504],
  },
  night: {
    fog: 0x0c0607,
    key: 0xffa268, keyI: 0.45, keyPos: [20, 26, -28],
    hemiSky: 0x33201c, hemiGnd: 0x060303, hemiI: 0.34,
    fill: 0xff4e1c, fillI: 0.50, exposure: 1.22,
    sky: { top: 0x010101, mid: 0x0c0605, hor: 0x33120c },
    water: { deep: 0x030101, shallow: 0x0a0504, skyH: 0x180a07, skyT: 0x080404 },
    cloud: 0x1e1210, haze: 0.34, turb: 0.08, glow: 0xff3a08, glowI: 0.22, crust: 0.78,
    grad2: [0x050303, 0x180a08, 0x030101],
  },
};
