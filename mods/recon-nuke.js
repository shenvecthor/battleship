/* ---------------------------------------------------------------------
   RECON NUKE — one per commander, per match.

   A canister rather than a missile: it comes straight down on the cell
   you choose, and the centre of it is a live strike that hits, sinks and
   finishes exactly as any other round would. What makes it worth the one
   you get is the ring: the eight cells around the centre come back
   marked, clear water or contact, without being spent. You can still
   fire into them afterwards, and now you know which ones are worth it.

   It reads nine cells and only pays for one. Dropped on open water in
   the first minute it is close to wasted; dropped next to a hit, it
   usually tells you which way the hull runs.
   --------------------------------------------------------------------- */
const RING = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];

export default {
  id: 'reconNuke',
  name: 'Recon Nuke',
  icon: '☢',
  uses: 1,
  aim: 'cell',
  strikes: true,
  report: 'map',
  blurb: 'A wide-body canister straight down onto one cell. The centre is a live strike. '
       + 'The eight cells around it come back marked — open water, or contact — and stay unspent.',
  tip: 'Strike one cell and read up to eight neighbours',

  footprint(t, api) {
    return [api.idx(t.r, t.c), ...this.scan(t, api)];
  },

  /* The centre is left out: it is a live shot and reports itself. */
  scan(t, api) {
    const out = [];
    for (const [dr, dc] of RING) {
      const r = t.r + dr, c = t.c + dc;
      if (api.inB(r, c)) out.push(api.idx(r, c));
    }
    return out;
  },

  read(t, info, api) {
    const at = api.coordName(t.r, t.c);
    const n = info.contacts.length;
    // Dropped against an edge, the ring reads fewer than eight: say how many.
    const read = this.scan(t, api).length;
    if (!n) return `Recon canister over ${at} — the ring reads clear. Nothing in ${read === 8 ? 'those eight cells' : `${read} cells`}.`;
    const where = info.contacts.map(i => { const [r, c] = api.rc(i); return api.coordName(r, c); }).join(', ');
    return `Recon canister over ${at} — ${n} contact${n > 1 ? 's' : ''} in the ring: ${where}.`;
  },
};
