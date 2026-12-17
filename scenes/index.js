/* =====================================================================
   THEATRES — Operation Nightfall
   ---------------------------------------------------------------------
   This is the entry point for the hosted pack. It imports each theatre and hands
   them to the registry in the order they should appear in the lobby's
   Theatre picker.

   To add one: write the file, import it here, put it in SCENES. Nothing in
   the game needs to know it exists, and nothing in the renderers does
   either — they read the descriptor.

   Nightfall itself is NOT in here. It is baked into the page, because a sky
   is not optional: the game has to have one even when this folder cannot be
   imported at all, which is what happens on a file:// double-click. This
   folder is the extras.

   ---------------------------------------------------------------------
   THE CONTRACT

   A theatre is one plain object of numbers. It has no functions, touches
   nothing, and is read by both renderers — the 3D one and the Canvas 2D
   fallback — so a battle looks like itself in either.

     id        string, stable. It rides in the relay as the name of the
               room's theatre, so renaming one that is in use would put two
               commanders in different worlds. Add a new id instead.
               A letter, then letters, digits, - or _; 24 at most.
     name      what the picker calls it.
     blurb     one line, under the picker. 160 characters at most.
     sun       [x, y, z] bearing of the key light. Normalised for you. A low
               y is a sun on the horizon; a high one is noon overhead.
     moon      [x, y, z] bearing of the moon. It wants to be up and across
               from the sun, over the far horizon, so that it is in frame at
               the overview camera and its glitter path lies on the water
               the fleets are fighting over. Keep it up and to STARBOARD
               (+x, +y): the Canvas 2D fallback paints its moon at a fixed
               spot up on the right, and a theatre that moves the 3D one
               somewhere else would move the sky when a renderer is swapped.
     world     the air, the far land, and what the furniture is made of. Not
               an hour of the day, so it does not come in a pair and nothing
               in it crossfades:
                 wind      multiplier on the swell and the detail on it, and
                           on how hard everything else moves. 1 is the sea
                           Nightfall has always had. 0..2.2.
                 windDir   [x, z] the direction the breeze blows TOWARD.
                           Normalised for you. Palm crowns lean into it,
                           cloud drifts along it, birds work with it.
                 land      colour of the ring of distant headlands, and
                           landH how high they stand (1 = as always).
                 sand      the cays. frond and trunk, the palms on them.
                 rock      the sea stacks. bird, the seabirds.
                 fall      snow, ash or ember — whatever is in the air. See
                           the 'fall' prop below; this is only its colour,
                           and it wants to be LIGHTER than what it is drawn
                           over, because a mote reads by contrast and a dark
                           one on a dark sea reads as nothing.
                 ember     light coming OUT of bare rock rather than falling
                           on it, banked along the foot of the far headlands
                           and of any sea stack and gone by half height, with
                           emberI how much (0..2.5). 0 everywhere but the
                           volcanic theatre. This is what puts lava in the
                           background rather than only in the water.
     props     the furniture. See the vocabulary below.
     day       the lit state.
     night     the same world by moonlight.

   BOTH states are required, and that is the point. The moonlight toggle has
   to keep working wherever the battle is fought, and a tropical night is not
   a North Atlantic one with the brightness pulled down. The renderers
   crossfade between the two over about two seconds, on one number.

   Anything a state leaves out is taken from Nightfall's matching state, so a
   theatre that only wants a different sky says only that.

   ---------------------------------------------------------------------
   A STATE

     fog       the colour distance goes to. Also the page's background, and
               the colour the horizon dissolves into.
     key       the sun or moon's own colour, and keyI its intensity. This is
               the light every hull, fire and rocket in the scene is lit by,
               so the whole battle changes colour with it.
     keyPos    [x, y, z] where that light is placed, for the shadows. Not the
               same thing as `sun` above, which is where the sky draws it.
     hemiSky   bounce out of the sky, hemiGnd bounce off the water, hemiI how
               much of both.
     fill      a cold second light from the far side, fillI its intensity.
     exposure  the camera's. Raise it to claw back shadows a real one would
               have lost; around 1.1 lit, around 1.2 after dark.
     sky       {top, mid, hor} the dome, overhead to horizon.
     water     {deep, shallow, skyH, skyT} the body of the sea, the lighter
               colour its faces catch, and the two colours its surface
               reflects — on the horizon and overhead.
     cloud     what the cloud deck is painted. Sunlit white by day, and
               whatever a bank of cloud is after dark — which is not grey in
               every theatre, so this one is worth thinking about.
     grad2     [top, mid, bottom] the whole sky, for the Canvas 2D fallback,
               which has no dome and no sea: one vertical gradient behind the
               boards is its entire world. Keep it in the same key as `sky`
               and switching renderers mid-match will not move the weather.

   AND FIVE PARAMETERS OF CHARACTER, all 0..1, all 0 in Nightfall:

     haze      how far up the horizon dissolves into the fog. 0 is the band
               the sky has always had. Wind it up for humid air or ash.
     turb      turbidity: how much of the sea reads as the shallow colour
               rather than the deep one. 0 leaves it to the slope of the
               wave, which is the open ocean. 1 is a bright shelf, the same
               water from one side to the other.
     glow      a colour the theatre puts into the world itself, and glowI how
               much. It sits on the horizon in the sky and in the BODY of the
               water rather than on its surface — an aurora, a volcano
               throwing its light up into the ash, the heat coming off a
               tropical sea. Small numbers: 0.05 is visible, 0.2 is a lot.
     crust     how much of the sea is COOLED CRUST over molten rather than
               water. The one parameter here that changes what the ocean
               shader does rather than only what colour it comes out: above
               0, most of the surface goes matte and nearly black and stops
               reflecting the sky, and the light arrives instead along a
               vein network that drifts, with dried plate lying over whole
               stretches of it. Use `glow` for the colour of the molten and
               `ember` for the same light on the rock. At 0 — every theatre
               but one — not a line of that path runs.

   ---------------------------------------------------------------------
   THE PROP VOCABULARY

   A theatre furnishes itself by NAMING things the renderers already know
   how to build. It never builds anything, never sees a mesh, a context or a
   frame, and so still cannot break one — the same bargain the own-side mods
   struck with the game, and for the same reason.

   Every field is optional, and every number is clamped on the way in, so a
   prop cannot ask for ten thousand palms or moor an island on top of the
   enemy fleet. A `kind` a renderer does not know is simply not built.

     { kind: 'cay',    x, z, r, rot, palms }
         A sandy islet. `x, z` is where it is moored, `r` how big (2..12),
         `rot` which way round it lies, `palms` how many coconut palms stand
         on it (0..10). The crowns move in the breeze and the surf works
         round the island's own outline.

     { kind: 'stacks', x, z, r, n, h, rot }
         A cluster of bare rock sea stacks: `n` of them (1..6) inside radius
         `r`, standing up to `h` (1..9).

     { kind: 'birds',  n, r, y, size }
         `n` seabirds (0..18) working a circuit of radius `r` at about height
         `y`. They alternate bouts of flapping with long glides, climbing on
         the beat and sinking on the glide, each on its own clock — a flock
         that beats in unison is a machine.

     { kind: 'clouds', n, y, size }
         A deck of `n` clouds (0..24) around height `y`, painted the state's
         `cloud` colour and drifting along `windDir`.

     { kind: 'fall',   n, size, speed, swirl, rise, op, tint, span }
         Weather in the air: snow, ash, embers. `n` motes (0..900) of `size`
         falling at `speed` through a slab `span` units on a side that is
         kept around the camera, so the field is wherever the commander is
         looking and nowhere else. `swirl` is how much each one wanders on
         the way down, `op` how solid they are, and `rise` the fraction that
         go UP instead — embers off hot water, not flakes. `tint` blends
         their colour from `world.fall` toward the state's `glow`, which is
         the whole difference between a speck of ash and an ember, and the
         reason this needs no colour of its own.

         Use TWO layers, not one: a near one fat and slow, a far one fine
         and faint. One layer of identical motes is a screen effect; two at
         different sizes is air. And keep them thin — the point is depth,
         and weather you cannot see the boards through is not depth.

   A solid prop — a cay or a stack — has to stand clear of the boards, which
   reach about 13 units from the centre. One moored closer than that is
   pushed back out along its own bearing rather than dropped, so an author
   who got the distance wrong sees their island, further away.

   Nothing in here is ever interactive. No prop is picked, raycast, told
   about a shot or consulted about where a rocket may fly. It is weather
   with a trunk.
   ===================================================================== */
import caribbean from './caribbean.js';
import iceland from './iceland.js';
import volcanic from './volcanic.js';

export const SCENES = [caribbean, iceland, volcanic];

/** Called once at boot. Returns how many theatres went in. */
export function install(api) {
  let n = 0;
  for (const s of SCENES) { api.register(s); n++; }
  return n;
}
