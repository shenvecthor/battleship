/* ---------------------------------------------------------------------
   SONAR SWEEP — two per commander, per match.

   A towed array dragged the length of one row or one column. It comes
   back with a number and nothing else: how many of those ten cells hold
   hull. Never which ones. The positions are computed on the defender's
   machine and never leave it, so there is nothing on the wire to read
   even for somebody who went looking.

   It fires nothing and touches nothing, and it still costs you the turn.
   A sweep is a shot you chose not to take, which is the whole balance of
   it: ten cells of certainty against one cell of damage.
   --------------------------------------------------------------------- */
export default {
  id: 'sonarSweep',
  name: 'Sonar Sweep',
  icon: '◉',
  uses: 2,
  aim: 'line',
  strikes: false,
  report: 'count',
  blurb: 'A towed array down one row or column. It returns a count of how many of those ten cells '
       + 'hold hull, and never a position. Fires nothing — and still costs you the turn.',
  tip: 'Count occupied cells · R to switch axis',

  footprint(t, api) { return this.scan(t, api); },

  scan(t, api) {
    const out = [];
    for (let k = 0; k < api.SIZE; k++) out.push(t.axis === 'col' ? api.idx(k, t.c) : api.idx(t.r, k));
    return out;
  },

  read(t, info, api) {
    const where = t.axis === 'col' ? `column ${t.c + 1}` : `row ${api.ROWS[t.r]}`;
    const n = info.count;
    if (!n) return `Sonar sweep down ${where} — ${api.SIZE} cells, no returns. That line is empty water.`;
    if (n === api.SIZE) return `Sonar sweep down ${where} — returns on every cell. All ${api.SIZE} hold hull.`;
    return `Sonar sweep down ${where} — ${n} of ${api.SIZE} cells hold hull. Bearings not resolved.`;
  },
};
