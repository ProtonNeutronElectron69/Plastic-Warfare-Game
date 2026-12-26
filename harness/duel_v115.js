/* duel_v115.js - ONE match between the bot brain in this tree and an older one.
 *
 *   ./duel_v115.sh drives this and prints the tally; run that, not this.
 *
 * WHY THIS EXISTS. sim.sh and probe_v113.sh change every bot at once, and a batch
 * where everybody improved together still hands out one win per match: it can say
 * whether the balance BETWEEN armies moved and can never say whether the bots got
 * stronger. This seats both brains in the SAME match, so the win rate IS strength,
 * and 50% is the null.
 *
 * HOW. The .sh wraps the older revision's 02-tunables.js and 17-ai.js in one
 * function, OLD_BRAIN, so its constants and its aiTick live beside the current
 * ones without colliding. aiTick is then dispatched per seat. Everything else -
 * units, prices, damage, pathing, and findNode with its v115 re-pick at the
 * drop-off - is the CURRENT tree for both sides, so the old brain is slightly
 * flattered and the win rate reads a little low, never high.
 *
 * Seats are dealt so that every new brain has an old twin on the same doctrine,
 * and SIDE swaps which of the two is new. A pair of runs on one seed is therefore
 * ONE comparison and not two: count seeds, not matches, when judging noise.
 */
{
const env = process.env, DT = 1 / 30;
const facs = env.FACS.split(','), profs = env.PROFS.split(','), side = +(env.SIDE || 0);
const teams = env.TEAMS ? env.TEAMS.split(',').map(Number) : facs.map((_, i) => i + 1);
const diff = env.DIFF || 'normal', mode = env.MODE || 'dm';
newGame({ map: env.MAP, mode, diff, fac: facs[0], seed: +env.SEED, watch: true,
  slots: facs.map((fac, i) => ({ ctrl: 'cpu', fac, diff, team: teams[i] })) });
const armies = G.players.filter(p => p.fac !== 'bug');
if (armies.length !== facs.length) { console.error('duel: seated ' + armies.length); process.exit(2); }
const isNew = i => (env.TEAMS ? teams[i] - 1 : i) % 2 === side;
armies.forEach((p, i) => { p.ai = makeAIBrain(profs[i]); });
const old = OLD_BRAIN(), now = aiTick, seat = new Map(armies.map((p, i) => [p, isNew(i)]));
let oldTicks = 0, newTicks = 0;
aiTick = function (p) { if (seat.get(p)) { newTicks++; return now(p); } oldTicks++; return old.aiTick(p); };
let t = 0;
const cap = +(env.MAXT || 36200);
while (t < cap && !G.over) { update(DT); t++; }
if (!oldTicks || !newTicks) { console.error('duel: a brain never ticked'); process.exit(2); }
const alive = armies.filter(p => p.alive);
let w = null;
const lead = k => armies.slice().sort((a, b) => (b[k] || 0) - (a[k] || 0))[0];   // CTF and the hill end on points, with everybody standing
if (G.over && mode === 'ctf' && lead('score').score >= CTF_TARGET) w = seat.get(lead('score')) ? 1 : 0;
else if (G.over && mode === 'koth' && lead('kothScore').kothScore >= KOTH_TARGET) w = seat.get(lead('kothScore')) ? 1 : 0;
else if (new Set(alive.map(p => p.team)).size === 1) w = seat.get(alive[0]) ? 1 : 0;
console.log(JSON.stringify({ map: env.MAP, seed: +env.SEED, side, diff, mode, sec: Math.round(t / 30), over: !!G.over, w,
  armies: armies.map((p, i) => ({ nw: isNew(i) ? 1 : 0, fac: p.fac, profile: p.ai.profile, alive: p.alive,
    kills: p.stats.kills, lost: p.stats.lost, mined: Math.round(p.stats.mined || 0), score: p.score, koth: Math.round(p.kothScore || 0) })) }));
}
