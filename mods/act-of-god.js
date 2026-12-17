/* ---------------------------------------------------------------------
   ACT OF GOD — one per commander, and only on the opening salvo.

   One guess, called down before a single round has gone into their water.
   Name the cell. If a hull is under it she is not holed — she is taken:
   a rocket out of the sky onto every sector of her at once, and whatever
   she was is on the seabed before the second turn.

   Which is a long bet. Seventeen of the hundred cells hold hull at the
   start and nothing has been read yet, so there is nothing to read it off:
   this is the only thing in the loadout that cannot be used well, only
   used early. Guess wrong and it is a dud — the cell is spent, the turn is
   spent, and nothing comes down at all.

   The window is the board, not a counter: it closes the moment anything
   has been fired into that water, and the defending client checks the
   same thing against its own board. A Sonar Sweep spends no water, so a
   commander may buy a count down one row first and gamble inside it. That
   is the only skill this mod will ever allow, and it is worth knowing.
   --------------------------------------------------------------------- */
export default {
  id: 'actOfGod',
  name: 'Act of God',
  icon: '✶',
  uses: 1,
  aim: 'cell',
  strikes: true,
  smite: true,                 // a contact takes the whole hull, not one cell
  window: 'opening',           // only while nothing has been fired into that water
  report: 'none',              // it reads no other cell: the board says what happened
  blurb: 'One cell, called down before a single round has been fired into their water. A hull under it is '
       + 'destroyed whole — a rocket onto every sector of her at once, out of a clear sky. Open water and it '
       + 'is a dud: the cell and the turn are gone and nothing arrives. One guess, and only at the very start.',
  tip: 'First strike only · sink a whole ship or lose the turn',

  footprint(t, api) { return [api.idx(t.r, t.c)]; },
  /* Nothing is surveyed. It either takes a hull or it does not, and there is
     no reading to fold into the chart afterwards — which is why `report` is
     'none' rather than a map of one cell. */
  scan() { return []; },

  read(t, info, api) {
    const at = api.coordName(t.r, t.c);
    if (info.smote) {
      const her = String(info.ship || 'hull').toLowerCase();
      return `Act of God on ${at} — the ${her} was under it. Every sector of her at once; there is nothing left to sink.`;
    }
    if (info.dud) return `Act of God on ${at} — DUD. Open water. The strike went into the sea and the window has closed; that was the only guess.`;
    return `Act of God on ${at} — the strike landed.`;
  },
};
