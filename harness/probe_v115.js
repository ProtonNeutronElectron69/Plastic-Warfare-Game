/* probe_v115.js - WHERE UNITS WASTE THEIR LEGS AND THEIR SHOTS.
 *
 *   ./probe_v115.sh drives this over a few seeds; a measurement, nothing is pinned.
 *
 * Two readouts, both of the MECHANISM (rule 8):
 *   legs   of every sampled second a ground unit spends under a move order: how
 *          often it made almost no headway, how often that was at the doorstep of
 *          its own destination (jostling for a spot somebody else is standing on),
 *          and what burn hazards cost.
 *   shots  of every shot fired: what it was aimed at, against what ELSE was in
 *          range at that instant - an armed enemy ignored for a building, or a
 *          target the weapon is bad against while one it is good against stood
 *          inside range too. And how long a chase runs without a shot.
 */
{
const DT = 1 / 30, env = process.env;
newGame({ map: env.MAP || 'backyard', mode: 'dm', diff: 'normal', fac: 'green', seed: +(env.SEED || 1), watch: true });
const L = { mv: 0, slow: 0, door: 0, longDoor: 0, fail: 0, paths: 0, trk: 0, trkSlow: 0, hazT: 0, comb: 0, eff: [0, 0] };
const S = { n: 0, bld: 0, bldArmed: 0, soft: 0, softArmed: 0, bad: 0, badBetter: 0, overkill: 0, dmgN: 0, dps: 0, dpsBest: 0 };
const C = { chase: 0, chaseLong: 0, atk: 0, ownIdleNear: 0, idle: 0 };
const last = new Map(), doorT = new Map(), noShot = new Map();
const _fp = findPath; findPath = function (a, b, c, d, e, f) { const r = _fp(a, b, c, d, e, f); L.paths++;
  if (r.length === 1 && dhyp(r[0].x - a, r[0].y - b) > 3 && !losClear({ x: a, y: b }, r[0], false, f)) L.fail++; return r; };
const armed = e => e.t.dm > 0 && e.kind === 'unit' || (e.kind === 'bld' && (e.t.tower || (e.garrison && e.garrison.length)));
const _fa = fireAt; fireAt = function (u, t) {
  noShot.set(u.id, G.tick);
  if (u.kind === 'unit' && u.t.dm && t.p && !u.smoke) {
    S.n++; const mul = e => targetDmgMul(u, e, u.key === 'para' ? undefined : u.t.w), m = mul(t); let best = m, foe = false;
    for (const e of G.units) { if (e === t || e.hp <= 0 || e.garrisoned || allied(e.p, u.p) || !e.p || e.p.i < 0 || hid81(e, u.p) || !mainOk(u, e)) continue;
      const d = dhyp(e.x - u.x, e.y - u.y); if (d > rgOf(u, e) || d < (u.t.mrg || 0)) continue; if (armed(e)) foe = true; const k = mul(e); if (k > best && armed(e)) best = k; }
    if (t.kind === 'bld' && !t.t.tower) { S.bld++; if (foe) S.bldArmed++; }
    else if (!armed(t)) { S.soft++; if (foe) S.softArmed++; }
    if (m < .7) { S.bad++; if (best >= m * 1.5) S.badBetter++; }
    S.dps += u.dm * m; S.dpsBest += u.dm * Math.max(m, best);
  }
  return _fa(u, t); };
for (let i = 1; i <= +(env.MAXT || 21000) && !G.over; i++) {
  update(DT);
  if (i % 30) continue;
  for (const u of G.units) {
    if (u.garrisoned || !u.p || u.p.i < 0) continue;
    const l = last.get(u.id); last.set(u.id, { x: u.x, y: u.y, s: u.state });
    if (!u.t.fly && G.map.fld[(u.y | 0) * G.map.N + (u.x | 0)] === 2) L.hazT++;
    if (!l) continue;
    const moved = dhyp(u.x - l.x, u.y - l.y), going = s => s === 'move' || s === 'amove' || s === 'togo' || s === 'return';
    if (!u.t.fly && going(u.state) && l.s === u.state && !(u.t.heal)) {
      const slow = moved < spOf(u) * .35; const trk = u.key === 'truck';
      if (trk) { L.trk++; if (slow) L.trkSlow++; }
      else { L.mv++; if (slow) { L.slow++; if (u.dest && dhyp(u.x - u.dest.x, u.y - u.dest.y) < 2) { L.door++; const k = (doorT.get(u.id) || 0) + 1; doorT.set(u.id, k); if (k > 4) L.longDoor++; } } else doorT.delete(u.id); }
    }
    if (u.t.dm && u.state === 'attack') { C.atk++; const s = noShot.get(u.id) || 0; if (G.tick - s > 150 && l.s === 'attack') { C.chase++; if (G.tick - s > 300) C.chaseLong++; } }
    if (u.t.dm && u.state === 'attack' && l.s !== 'attack') noShot.set(u.id, G.tick);
    if (u.t.dm && u.state === 'idle') { C.idle++;
      if (u.p.units.some(v => v !== u && v.state === 'attack' && v.target && v.target.p && v.target.p.i >= 0 && v.target.t && armed(v.target) && dhyp(v.x - u.x, v.y - u.y) < 10)) C.ownIdleNear++; }
  }
}
console.log(JSON.stringify({ map: G.map.key || env.MAP, L, S, C, sec: G.tick / 30 | 0 }));
}
