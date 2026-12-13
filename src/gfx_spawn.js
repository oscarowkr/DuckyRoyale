// ===== BETA: new Spawn Island — "Duck Harbour" =====
const SPX = (() => { // fixed layout, seeded once
  const r = mulberry(4242), rr = (a, b) => a + (b - a) * r();
  const rocks = [], palms = [], shore = [];
  for (let i = 0; i < 46; i++) { const a = i / 46 * 6.283 + rr(-.05, .05), d = SPI.r + rr(1, 7); rocks.push([Math.cos(a) * d, Math.sin(a) * d, rr(1.4, 3.4), rr(.8, 2.2), rr(0, 6.28), rr(.82, 1.05)]); }
  for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283 + rr(-.1, .1), d = SPI.r - 6 + rr(-3, 3); shore.push([Math.cos(a) * d, Math.sin(a) * d, rr(5, 9), rr(.5, 1.4)]); }
  for (const a of [.4, 1.1, 1.9, 2.6, 3.5, 4.3, 5.2, 5.8]) { const d = SPI.r - rr(9, 13); palms.push([Math.cos(a) * d, Math.sin(a) * d, rr(-.35, .35), rr(0, 6.28), rr(.85, 1.15)]); }
  return { rocks, palms, shore };
})();
function spiDraw() {
  const H = SPI.h, t = R.time, sand = [.93, .84, .62], sandW = [.78, .68, .5], grass = [.33, .54, .25], G2 = [.27, .47, .21], G3 = [.4, .6, .28], wood = [.52, .35, .21], woodD = [.38, .25, .15],
    stone = [.72, .7, .66], stoneD = [.56, .54, .52], Y = [1, .82, .14], YD = [.86, .62, .08], RED = [.86, .2, .2], WHT = [.96, .96, .94], BLU = [.2, .42, .86], rock = [.5, .5, .52];
  xReset(); M4.translate(X, SPI.x, 0, SPI.z);
  // --- island body: underwater shelf, beach, organic grass plateau with rises
  SPH.add(0, -2.2, 0, (SPI.r + 15) * 2, 5, (SPI.r + 15) * 2, sandW); SPH.add(0, .1, 0, (SPI.r + 6) * 2, 2.2, (SPI.r + 6) * 2, sand);
  SPH.add(0, .9, 0, (SPI.r + 2.5) * 2, 1, (SPI.r + 2.5) * 2, [.88, .79, .58]);
  SPH.add(0, H - .7, 0, (SPI.r - 3) * 2, 1.6, (SPI.r - 3) * 2, grass); CYL.add(0, H - .55, 0, (SPI.r - 5) * 2, 1.1, (SPI.r - 5) * 2, grass);
  for (const s of SPX.shore) SPH.add(s[0], H - .75 - s[3] * .2, s[1], s[2] * 2.2, 1.7, s[2] * 2.2, (s[3] > 1 ? G2 : grass));
  for (const s of SPX.shore) if (s[3] > 1.1) SPH.add(s[0] * .55, H - .2, s[1] * .55, s[2] * 1.6, 1.4, s[2] * 1.4, G3);
  // shoreline foam ring (animated) + rocks
  const fo = .5 + .5 * Math.sin(t * 1.3); CYL.add(0, .12, 0, (SPI.r + 6.2 + fo * .6) * 2, .05, (SPI.r + 6.2 + fo * .6) * 2, [1, 1, 1], .35);
  for (const k of SPX.rocks) { xPush(); M4.translate(X, k[0], .4, k[1]); M4.rotY(X, k[4]); SPH.add(0, k[3] * .3, 0, k[2] * 1.3, k[3], k[2], shade(rock, k[5])); SPH.add(k[2] * .3, k[3] * .65, 0, k[2] * .7, k[3] * .55, k[2] * .6, shade(rock, k[5] * 1.1)); xPop(); }
  // --- central plaza: stone tiles, fountain, golden duck on a pedestal
  CYL.add(0, H + .05, 0, 22, .12, 22, stone); for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; BOX.add(Math.cos(a) * 9.4, H + .13, Math.sin(a) * 9.4, 1.9, .06, .12, stoneD); }
  CYL.add(0, H + .12, 0, 15.4, .05, 15.4, stoneD); CYL.add(0, H + .4, 0, 13, .7, 13, stoneD); CYL.add(0, H + .62, 0, 11.8, .2, 11.8, [.25, .55, .85], .8);
  for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283 + t * .5, h2 = (t * 1.7 + i * .37) % 1; SPH.add(Math.cos(a) * 2.2 * (1 - h2 * .2), H + 3 + Math.sin(h2 * 3.14) * 1.4, Math.sin(a) * 2.2, .22, .22, .22, [.75, .9, 1], .6); }
  CYL.add(0, H + 1.4, 0, 3.6, 2, 3.6, stone); CYL.add(0, H + 2.45, 0, 4.2, .25, 4.2, stoneD);
  // the duck
  xPush(); M4.translate(X, 0, H + 2.6, 0); M4.rotY(X, Math.sin(t * .3) * .15);
  SPH.add(0, 1.9, 0, 3.6, 3, 4.4, Y); SPH.add(0, 1.6, -1.9, 2.2, 2, 1.6, YD); SPH.add(0, 2.6, -2.4, 1.2, 1.4, 1, Y); // body + tail
  for (const sd of [-1, 1]) { xPush(); M4.translate(X, sd * 1.65, 2.1, -.2); M4.rotZ(X, sd * -.35); SPH.add(0, 0, 0, .7, 1.7, 2.6, YD); xPop(); }
  SPH.add(0, 4.4, 1.2, 2.4, 2.3, 2.4, Y); SPH.add(0, 4.1, 2.55, 1.3, .45, 1.2, [1, .5, .1]); SPH.add(0, 3.9, 2.45, 1.1, .3, 1, [.92, .42, .06]);
  for (const sd of [-1, 1]) { SPH.add(sd * .72, 4.85, 2.05, .5, .56, .34, WHITE); SPH.add(sd * .74, 4.85, 2.24, .24, .3, .12, DARK); SPH.add(sd * .66, 4.98, 2.28, .08, .08, .05, WHITE); }
  CYL.add(0, 5.55, 1.15, 2.3, .12, 2.3, DARK); CYL.add(0, 6.2, 1.15, 1.45, 1.3, 1.45, DARK); CYL.add(0, 5.7, 1.15, 1.48, .25, 1.48, RED); // top hat
  xPop();
  // --- lighthouse (rotating beam)
  xPush(); M4.translate(X, -SPI.r + 7, H, -12);
  CYL.add(0, .6, 0, 6, 1.2, 6, stoneD); for (let k = 0; k < 6; k++) CYL.add(0, 1.2 + k * 1.6 + .8, 0, 4.2 - k * .3, 1.6, 4.2 - k * .3, k & 1 ? RED : WHT);
  CYL.add(0, 11.1, 0, 3.4, .3, 3.4, DARK); CYL.add(0, 12.2, 0, 2.2, 2, 2.2, [1, .95, .7], .55); CYL.add(0, 13.4, 0, 2.6, .35, 2.6, RED); PYR.add(0, 14.3, 0, 2.6, 1.6, 2.6, RED);
  xPush(); M4.translate(X, 0, 12.2, 0); M4.rotY(X, t * 1.1); for (const sd of [1, -1]) for (let k = 0; k < 7; k++) { const z = sd * (1.4 + k * 3), w = .5 + k * .55, al = .2 * (1 - k / 7); GLS.add(0, 0, z, w, w * .75, 3, [1, .93, .62], al); GLS.add(0, 0, z, w * .35, w * .3, 3, [1, .97, .8], al * 1.4); } SPH.add(0, 0, 0, 1.1, 1.1, 1.1, [1, .95, .7], 3); xPop(); xPop();
  // --- pier / boardwalk to the bus with lamps + rope
  const PX = SPI.r - 4; BOX.add(PX + 4, H - .25, 0, 22, .3, 4.6, wood); for (let q = 0; q < 11; q++) BOX.add(PX - 6 + q * 2, H - .09, 0, .08, .02, 4.6, woodD);
  for (let q = 0; q < 6; q++) for (const sd of [-1, 1]) { BOX.add(PX - 6 + q * 4, H - 1.6, sd * 2.1, .35, 3, .35, woodD); BOX.add(PX - 6 + q * 4, H + .55, sd * 2.25, .18, 1.4, .18, woodD); }
  for (const sd of [-1, 1]) BOX.add(PX + 4, H + 1.05, sd * 2.25, 20, .07, .07, [.85, .78, .6]);
  for (const q of [0, 2, 4]) for (const sd of [-1, 1]) { const lx = PX - 6 + q * 4 + 2; CYL.add(lx, H + 1.3, sd * 2.25, .14, 2.6, .14, DARK); SPH.add(lx, H + 2.75, sd * 2.25, .5, .5, .5, [1, .9, .55], .95); }
  // glowing launch pad + boarding arch
  CYL.add(PX + 12, H - .05, 0, 6, .14, 6, [.1, .14, .3]); CYL.add(PX + 12, H + .04, 0, 5.4 + Math.sin(t * 4) * .3, .05, 5.4 + Math.sin(t * 4) * .3, [.4, .85, 1], .55);
  for (const sd of [-1, 1]) BOX.add(PX + 8, H + 2, sd * 2.5, .4, 4, .4, BLU); BOX.add(PX + 8, H + 4.1, 0, .5, .5, 5.4, Y); BOX.add(PX + 8, H + 4.1, 0, .55, .3, 4.4, BLU);
  // --- target range (north-east)
  xPush(); M4.translate(X, 10, H, -SPI.r + 12); M4.rotY(X, .5);
  for (let q = 0; q < 7; q++) BOX.add(-7 + q * 2.3, .6, 4, .18, 1.2, .18, woodD); BOX.add(0, 1, 4, 14, .14, .1, wood); BOX.add(0, .55, 4, 14, .14, .1, wood);
  for (let q = -1; q <= 1; q++) { const sw = Math.sin(t * 1.5 + q) * .05; xPush(); M4.translate(X, q * 4, 0, -2); M4.rotZ(X, sw); BOX.add(0, 1, 0, .2, 2, .2, woodD);
    for (let k = 0; k < 4; k++) CYL.add(0, 2.4, .05 + k * .02, 2.2 - k * .5, .08, 2.2 - k * .5, k & 1 ? WHT : RED); xPop(); } xPop();
  // --- bounce pad + ramps + crates (warm-up toys)
  CYL.add(-12, H + .2, 10, 4.4, .4, 4.4, DARK); CYL.add(-12, H + .45 + Math.abs(Math.sin(t * 3)) * .12, 10, 3.8, .12, 3.8, [.3, 1, .5], .9);
  xPush(); M4.translate(X, -16, H + .8, -4); M4.rotZ(X, .28); BOX.add(0, 0, 0, 6, .3, 3.4, [.85, .3, .25]); xPop(); xPush(); M4.translate(X, 16, H + .8, 8); M4.rotX(X, -.28); BOX.add(0, 0, 0, 3.4, .3, 6, [.25, .55, .9]); xPop();
  for (const c of [[-8, 15], [-9.4, 15.6], [8.5, -15], [14, 14], [-4, -17]]) { BOX.add(c[0], H + .6, c[1], 1.2, 1.2, 1.2, [.72, .52, .3]); BOX.add(c[0], H + .6, c[1], 1.26, .14, 1.26, woodD); BOX.add(c[0], H + 1.21, c[1], 1.25, .06, 1.25, [.55, .38, .2]); }
  // --- palms: curved trunks, drooping fronds, coconuts
  for (const p of SPX.palms) { const s = p[4]; xPush(); M4.translate(X, p[0], H, p[1]); M4.rotY(X, p[3]);
    let px = 0, py = 0; for (let k = 0; k < 8; k++) { const nx = Math.sin(k * .22) * 1.1 * s * p[2] * 3, ny = (k + 1) * .85 * s; CYL.add((px + nx) / 2, (py + ny) / 2, 0, (.5 - k * .03) * s, .92 * s, (.5 - k * .03) * s, k & 1 ? wood : [.46, .3, .17]); px = nx; py = ny; }
    xPush(); M4.translate(X, px, py, 0); for (let k = 0; k < 7; k++) { xPush(); M4.rotY(X, k / 7 * 6.283 + Math.sin(t + k) * .04); let dy = 0; for (let j = 0; j < 4; j++) { xPush(); M4.translate(X, 0, dy, j * 1.05 * s + .5); M4.rotX(X, .25 + j * .22); BOX.add(0, 0, 0, (1.05 - j * .18) * s, .06, 1.2 * s, j & 1 ? G2 : G3); xPop(); dy -= (.12 + j * .16) * s; } xPop(); }
    for (let k = 0; k < 3; k++) SPH.add(Math.cos(k * 2.1) * .35, -.35, Math.sin(k * 2.1) * .35, .42, .42, .42, [.42, .28, .14]); xPop(); xPop(); }
  // --- beach umbrellas + towels
  for (const u of [[-SPI.r + 1, 14, RED], [-SPI.r + 3, 21, BLU], [6, SPI.r - 1, Y]]) { CYL.add(u[0], 1.9, u[1], .1, 3, .1, WHT); PYR.add(u[0], 3.5, u[1], 3.6, .8, 3.6, u[2]); BOX.add(u[0] + 1.2, 1.17, u[1] + .6, 1, .04, 2, u[2] === Y ? BLU : Y); }
  // --- BETA flags (waving) + bunting around the plaza
  for (const f of [[-6, -9], [6, -9], [0, 11]]) { CYL.add(f[0], H + 3, f[1], .12, 6, .12, WHT); for (let k = 0; k < 6; k++) BOX.add(f[0] + .35 + k * .4, H + 5.4 + Math.sin(t * 4 + k * .8) * .12 * k / 5, f[1] + Math.cos(t * 4 + k * .8) * .1 * k / 5, .42, 1.6, .05, k & 1 ? Y : [1, .9, .2]); }
  for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283, a2 = (i + .5) / 24 * 6.283; PYR.add(Math.cos(a2) * 11.6, H + 3.6 - Math.abs(Math.sin(i * 1.57)) * .0, Math.sin(a2) * 11.6, .5, -.6, .5, [RED, Y, BLU, WHT][i % 4]); }
  for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; CYL.add(Math.cos(a) * 11.6, H + 1.95, Math.sin(a) * 11.6, .14, 3.9, .14, DARK); }
  // the bus, parked and waiting at the end of the pier
  const sv = [BUS.x, BUS.y, BUS.z, BUS.yaw]; BUS.x = SPI.x + PX + 12; BUS.y = H + 9; BUS.z = SPI.z; BUS.yaw = Math.PI; try { drawBus(); } finally { [BUS.x, BUS.y, BUS.z, BUS.yaw] = sv; }
}

// hide the storm wall while players wait on the island
{ const _rf = renderFrame; renderFrame = function (...a) { if (!SPI.on) return _rf.apply(this, a); const sv = [R.storm[2], R.storm[3]]; R.storm[2] = 99999; R.storm[3] = 0; try { return _rf.apply(this, a); } finally { R.storm[2] = sv[0]; R.storm[3] = sv[1]; } }; }
