/* ---------------------------------------------------------------------
   DAMAGE CONTROL — one per commander, per match.

   Crews patch one hole in one hull that is still afloat. The cell goes
   back to unshot water: the hit no longer counts against the ship, and
   the enemy may fire into it again.

   That last part is not a drawback bolted on for balance — it is the
   only way the repair can exist at all. A ship sinks when every one of
   its cells has been hit. A cell that has been fired into can never be
   fired into twice. So a patch that quietly healed the hull while
   leaving the cell marked spent would make that hull unsinkable for the
   rest of the match, and no amount of good play on the other side could
   do anything about it. The repair has to open the cell back up, and
   opening it back up is something the other commander can see.

   So they are told. Their next ruling carries the news, their chart
   clears that square, and they know exactly which one it was. What you
   bought is a hit back and the tempo of making them spend another round
   on ground they had already taken — not a secret.
   --------------------------------------------------------------------- */
export default {
  id: 'damageControl',
  name: 'Damage Control',
  icon: '✚',
  uses: 1,
  aim: 'cell',
  side: 'own',
  cost: 'free',
  effect: 'repair',
  blurb: 'Patch one hit on one of your own ships that is still afloat. The hit stops counting, '
       + 'so the hull needs one more round to sink. The cell opens back up and the other '
       + 'commander is told which one — a repair cannot be hidden, or the ship could never be '
       + 'sunk at all. Free: it does not end your turn.',
  tip: 'Repair one hit on a surviving ship',

  log(info) {
    return `Damage control on the ${info.ship} — ${info.at} patched and back in the water. `
         + 'They will see the square clear on their next round.';
  },
};
