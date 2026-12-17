/* ---------------------------------------------------------------------
   SCUTTLE & REPOSITION — one per commander, per match.

   Slip one untouched hull out of the box the enemy has been drawing
   around it and moor her somewhere else. Pick the ship, then pick her
   new bow cell; R swings her the other way, exactly as in deployment.

   Two conditions, both of them structural rather than arbitrary:

   She has to be unholed. A ship carries her hits as a count, not as a
   list of which cells took them, so there is nowhere for the damage to
   go when the hull moves — and the old holes would have to stay where
   they were, floating in open water, counting against nothing.

   Her new berth has to be water nobody has fired into. A cell already
   spent cannot be fired into again, so a hull sitting on one would be
   carrying a square that can never be filled in, and that is a ship
   that can never be sunk.

   And they are told that something moved — not what, not from where,
   not to where. Only that one hull is no longer where their chart says
   it is. Without that, every contact they had worked for would quietly
   become a lie, and a game where the board can change underneath you in
   secret is not a game you can play well. Told plainly, it costs them a
   working theory and costs you the element of surprise, which is a
   trade worth making when they have you pinned.
   --------------------------------------------------------------------- */
export default {
  id: 'scuttleMove',
  name: 'Scuttle & Reposition',
  icon: '⇄',
  uses: 1,
  aim: 'cell',
  side: 'own',
  cost: 'free',
  effect: 'reposition',
  blurb: 'Move one of your own undamaged ships to open water. Click the hull, then her new bow '
       + 'cell — R swings her round. She cannot cross any square either side has already fired '
       + 'into. The other commander is told a hull moved, but not which one or where to. Free: '
       + 'it does not end your turn.',
  tip: 'Select an intact ship and its new bow · R to rotate',

  log(info) {
    return `${info.ship} slipped her moorings — ${info.from} to ${info.to}. `
         + 'They know a hull moved; they do not know which.';
  },
};
