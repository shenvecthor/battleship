/* ---------------------------------------------------------------------
   AEGIS INTERCEPTOR — one per commander, per match.

   A close-in battery laid on ONE of your own hulls. It stands until your
   next turn, and it answers exactly once: the first ordinary missile
   that would have hit that ship is taken overhead, and nothing of hers
   is holed.

   Two things make it different from the other three defences.

   It is the only one that does not change the water. A decoy plants a
   lie, a patch reopens a square, a scuttle moves a hull -- all of them
   leave the board different afterwards, and all of them have to be
   confessed to on the next ruling because of it. The interceptor leaves
   the board exactly as it was: the round never reached the sea, so the
   cell it was aimed at is NOT spent and the other commander is free to
   fire on it again. That is announced at the moment it happens rather
   than held back, because there is nothing secret about a missile being
   shot down in front of you -- and because a cell they believed spent
   would be a cell nobody could ever fill in.

   And it only ever takes an ORDINARY round. A mod is not a missile:
   an Act of God is a thing called down rather than fired, a Recon Nuke
   is a canister, a barrage is laid on before the battery is. None of
   them is something a point-defence gun can reach, so the cover holds
   for the one thing it is actually for.

   Free, like every defence on our own side of the field: drop it and
   fire in the same breath.
   --------------------------------------------------------------------- */
export default {
  id: 'aegis',
  name: 'Aegis Interceptor',
  icon: '◈',
  uses: 1,
  aim: 'cell',
  side: 'own',
  cost: 'free',
  effect: 'aegis',
  blurb: 'Lay a close-in battery on one of your own hulls. It stands until your next turn and '
       + 'answers once: the first ordinary missile that would hit her is destroyed overhead. '
       + 'Nothing of hers is holed, and the cell they aimed at is never spent — so they may fire '
       + 'on it again. A mod is not a missile, and the battery cannot reach one.',
  tip: 'Protect a ship for one enemy turn',

  /** The host has the facts; this is only the wording. */
  log(info) {
    return `Aegis battery laid on the ${info.ship}. The first ordinary round that would hit her comes apart overhead.`;
  },
};
