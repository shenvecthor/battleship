/* ---------------------------------------------------------------------
   DECOY BUOY — one per commander, per match.

   A sealed canister moored in open water somewhere on your own grid. It
   is not a ship and it holds nothing, but it answers a round the way a
   hull does: the shot that finds it is called a hit, logged as a hit,
   and counted as a hit, and the commander who fired it has no way to
   know otherwise. Enemy charts never show hit counts per ship — only
   sunk or afloat — so there is nothing for them to cross-check against.

   Dropping it costs nothing and does not end your turn, which is the
   whole point: you can moor it in the half-second before you fire, and
   from the other side the two acts are indistinguishable.

   They find out eventually. The next round they send across comes back
   with the news that the previous one hit a buoy, so the lie lasts one
   shot — one shot of a wrong idea about where your fleet is, at the
   moment they were about to work the area. Moored next to real damage
   it reads as a second hit on the same hull and sends them hunting an
   axis that is not there.
   --------------------------------------------------------------------- */
export default {
  id: 'decoyBuoy',
  name: 'Decoy Buoy',
  icon: '⌾',
  uses: 1,
  aim: 'cell',
  side: 'own',
  cost: 'free',
  effect: 'decoy',
  blurb: 'Moor a buoy on one empty cell of your own grid. The next round that lands there is '
       + 'called a hit, and the commander who fired it cannot tell the difference — until their '
       + 'following shot, which comes back with the news. Free: it does not end your turn, so '
       + 'you can drop it and fire in the same breath.',
  tip: 'Place a false contact in empty water',

  /** The host has the facts; this is only the wording. */
  log(info) {
    return `Decoy buoy moored at ${info.at}. It will answer the next round that lands on it.`;
  },
};
