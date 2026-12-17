/* ---------------------------------------------------------------------
   CARIBBEAN — a shelf sea under a high sun, and the only theatre with
   anything living in it.

   THE WATER is the point, and it is a rich blue rather than a mint one:
   sapphire in the troughs going to a hard azure on the faces, which is what
   deep water over a white sand shelf actually does. Turbidity is wound up
   enough that the bright colour reaches right across the board instead of
   only catching the wave faces, but not so far that the sapphire disappears
   — take `turb` much past 0.35 and the sea goes flat like a swimming pool.

   THE LIGHT is a near-white sun, high and slightly forward, so the shadows
   are short and hard and every hull is lit along its top rather than down
   one flank. The air is wet: the haze is heavy, the horizon goes milky well
   before it reaches the fog, and a faint cyan glow sits in the body of the
   water the way heat does over a shelf.

   THE PLACE is three sandy cays standing well out past the fleets — one
   proper one with six coconut palms, one smaller with three, one almost bare
   sandbar — plus a cloud deck and two flocks of seabirds working over the
   far water. The breeze comes from the east-south-east at a quarter above
   normal strength, which is what moves the swell, the palm crowns, the cloud
   and the birds, all off the one number.

   THE NIGHT is the part worth getting right. A tropical night is not this
   one with the brightness pulled down: the sky empties almost to nothing,
   but the water keeps a trace of its own colour, because shallow water over
   sand does, and the clouds go to a warm charcoal rather than a cold grey.
   --------------------------------------------------------------------- */
export default {
  id: 'caribbean',
  name: 'Caribbean',
  blurb: 'Trade winds, white sand and cobalt shallows. Look for terns skimming the reefs.',
  event: 'shoal',
  sparkle: 0x61faff,
  sun: [-0.26, 0.58, -0.78],
  moon: [0.50, 0.42, -0.76],
  world: {
    wind: 1.25, windDir: [-0.86, 0.51],       // out of the east-south-east
    land: 0x2c5a4e, landH: 0.42,              // the far headlands are low and green
    sand: 0xf2e2bc, frond: 0x4f9638, trunk: 0x9a7850, rock: 0x6d6456, bird: 0xf6fafc,
  },
  props: [
    { kind: 'cay', x: -36, z: -27, r: 7.5, palms: 6, rot: 0.4 },
    { kind: 'cay', x: 33, z: -20, r: 5, palms: 3, rot: -1.1 },
    { kind: 'cay', x: -15, z: -44, r: 3.4, palms: 1, rot: 2.2 },
    { kind: 'cay', x: 44, z: 6, r: 4.2, palms: 2, rot: 0.9 },
    { kind: 'birds', n: 9, r: 17, y: 6, size: 0.7 },
    { kind: 'birds', n: 5, r: 35, y: 15, size: 0.52 },
    { kind: 'clouds', n: 13, y: 118, size: 72 },
  ],
  day: {
    fog: 0xa6d2e8,
    key: 0xfff4d6, keyI: 2.75, keyPos: [-16, 48, -20],
    hemiSky: 0xbfe6ff, hemiGnd: 0x1d7a9c, hemiI: 1.32,
    fill: 0x8fdcf0, fillI: 0.78, exposure: 1.02,
    sky: { top: 0x1468c4, mid: 0x4fa8e2, hor: 0xd4eef4 },
    water: { deep: 0x022766, shallow: 0x009bbc, skyH: 0xa8dcf0, skyT: 0x2a86d8 },
    cloud: 0xfdfbf4, haze: 0.48, turb: 0.32, glow: 0x27c8e4, glowI: 0.082,
    grad2: [0x1573c8, 0x49b2e2, 0x0a6aa0],
  },
  night: {
    fog: 0x0a2232,
    key: 0xcfe4ff, keyI: 0.70, keyPos: [22, 38, -28],
    hemiSky: 0x3f7a94, hemiGnd: 0x04181e, hemiI: 0.50,
    fill: 0x346f86, fillI: 0.30, exposure: 1.20,
    sky: { top: 0x01050e, mid: 0x04142a, hor: 0x0f3a4a },
    water: { deep: 0x01101c, shallow: 0x0a3c52, skyH: 0x113848, skyT: 0x08182e },
    cloud: 0x2a2a30, haze: 0.22, turb: 0.26, glow: 0x14a8a0, glowI: 0.05,
    grad2: [0x03121f, 0x062334, 0x010a12],
  },
};
