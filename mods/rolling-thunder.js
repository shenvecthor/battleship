/* ---------------------------------------------------------------------
   ROLLING THUNDER — one per commander, per match.

   Five sectors anywhere on the board, marked one click at a time. The
   first one you mark is attacked the moment the fifth is down; the other
   four fall one per turn over your next four turns, in the order you
   marked them, replacing the shot you would otherwise have chosen.

   They do not have to touch, and that is the whole weapon. A line of
   five is a guess about which way one hull lies; five sectors chosen
   freely is a plan about the whole board — three on a hull you have
   found and two on water you have been meaning to try, or five spread
   wide to open the match up. R takes the last mark back.

   It is the only mod in the loadout that does not cost you a turn so
   much as spend five of them for you, and the only one that does not
   come out of the six a commander gets. Both of those are the same fact
   from different sides: Rolling Thunder is not an advantage you buy with
   a turn, it is a decision you take once instead of five times.
   Everything it fires is an ordinary round -- no better odds, no
   reading, no reach -- so what you are really spending is the right to
   change your mind for the next four turns.

   Marked across water you have read, it is a hull emptied without
   further thought. Marked on a hunch, it is four turns you cannot take
   back.
   --------------------------------------------------------------------- */
const PICKS = 5;

export default {
  id: 'rollingThunder',
  name: 'Rolling Thunder',
  icon: '☰',
  uses: 1,
  /* Five clicks rather than one. The game collects them, shows them on the
     board as they go down, and commits the lot when the fifth lands. */
  aim: 'marks',
  picks: PICKS,
  strikes: true,
  /* Ordinary ordnance fired to a plan, so it flies like ordinary ordnance:
     a rocket off the rail, not something dropped out of the sky. */
  flight: 'rocket',
  /* Nothing is read. The barrage tells you only what five rounds tell you,
     which is what makes it a commitment rather than a bargain. */
  report: 'none',
  /* Exempt from the six-mod budget -- see the blurb. The game derives the
     queue length from `picks`, so there is no second number to keep in step. */
  budget: false,
  blurb: 'Mark five sectors anywhere on the board, one click each. The first is attacked at once; '
       + 'the other four fall one per turn over your next four turns, in the order you marked them, '
       + 'replacing your normal shots. They need not touch. Every round of it is ordinary ordnance — '
       + 'it reads nothing and reaches nothing extra. It does NOT count against your six: what it '
       + 'costs you is the right to change your mind.',
  tip: 'Choose five sectors · one per turn · R to undo',

  /** Everything the barrage covers: the marks already down, plus the one under
      the pointer while they are still being chosen. */
  footprint(t, api) {
    const out = Array.isArray(t.marks) ? [...new Set(t.marks.filter(i => Number.isInteger(i) && i >= 0 && i < api.SIZE ** 2))] : [];
    const i = api.idx(t.r, t.c);
    return out.includes(i) ? out : out.concat(i);
  },

  /* It reads nothing: every sector of it is a live round in its own turn, and
     a round reports itself. */
  scan() { return []; },

  read(t, info, api) {
    const where = (Array.isArray(t.marks) ? t.marks : []).map(i => api.coordName(...api.rc(i)));
    const rest = where.slice(1);
    return rest.length
      ? `Rolling Thunder on ${where[0]} — ${rest.length} more already assigned: ${rest.join(', ')}, one a turn until they have all fallen.`
      : `Rolling Thunder on ${api.coordName(t.r, t.c)} — the last of the barrage.`;
  },
};
