// ===== BETA fauna v2: realistic-proportioned animals built from ellipsoids, jointed limbs =====
var FA = { eye: [.03, .025, .02], nose: [.08, .06, .06], pink: [.92, .62, .62], hoof: [.16, .13, .11], antler: [.84, .78, .64] };
function faLeg(x, y, z, l1, l2, r, sw, bend, col, low, hoof) { // hip at (x,y,z), swings about X
  xPush(); M4.translate(X, x, y, z); M4.rotX(X, sw); CYL.add(0, -l1 / 2, 0, r * 2, l1, r * 2, col); M4.translate(X, 0, -l1, 0); SPH.add(0, 0, 0, r * 1.7, r * 1.7, r * 1.7, col); M4.rotX(X, bend); CYL.add(0, -l2 / 2, 0, r * 1.3, l2, r * 1.3, low || col); if (hoof) CYL.add(0, -l2, .01, r * 1.5, r * 1.4, r * 1.7, hoof); xPop(); }
function faQuad(c, P) { // deer / fox
  const mv = c.mv > 0, run = c.mv > 3, f = c.ph * (run ? 13 : 7), A = mv ? (run ? .75 : .42) : 0, s = Math.sin(f), co = Math.cos(f);
  const gy = P.legH, bob = mv ? Math.abs(s) * (run ? .08 : .025) * P.sc : 0, look = c.idle ? Math.sin(c.ph * .9) * .5 : 0, graze = c.idle && Math.sin(c.ph * .35) > .55;
  xPush(); M4.translate(X, 0, bob, 0); if (run) M4.rotX(X, co * .06);
  const by = gy + P.bodyH * .45, L = P.bodyL;
  SPH.add(0, by, 0, P.bodyW, P.bodyH, L, P.c); SPH.add(0, by - P.bodyH * .14, 0, P.bodyW * .82, P.bodyH * .72, L * .82, P.belly);
  SPH.add(0, by + .02 * P.sc, -L * .34, P.bodyW * 1.04, P.bodyH * 1.04, L * .44, P.c); SPH.add(0, by + .02 * P.sc, L * .36, P.bodyW * .96, P.bodyH * 1.06, L * .42, P.c);
  if (P.bib) SPH.add(0, by - P.bodyH * .1, L * .48, P.bodyW * .6, P.bodyH * .7, L * .2, P.bib);
  // legs
  for (const sd of [-1, 1]) { faLeg(sd * P.bodyW * .32, by - P.bodyH * .1, L * .36, gy * .52, gy * .56, P.legR, s * A * sd, mv ? Math.max(0, -s * sd) * .6 : .05, P.c, P.low, P.hoof); faLeg(sd * P.bodyW * .32, by - P.bodyH * .05, -L * .36, gy * .55, gy * .55, P.legR * 1.1, -s * A * sd, mv ? -Math.max(0, s * sd) * .5 - .25 : -.3, P.c, P.low, P.hoof);
    SPH.add(sd * P.bodyW * .3, by - P.bodyH * .05, -L * .3, P.bodyW * .45, P.bodyH * .8, L * .34, P.c); }
  // tail
  xPush(); M4.translate(X, 0, by + P.bodyH * .25, -L * .52); M4.rotX(X, P.tailA + (mv ? s * .15 : Math.sin(c.ph * 3) * .1));
  if (P.bushy) { for (let i = 0; i < 5; i++) { const t = i / 4, r = P.sc * (.13 + Math.sin(t * 3.1) * .08); SPH.add(0, -t * .05, -t * P.tailL, r, r, P.tailL * .36, i === 4 ? WHITE : P.c); } } else { SPH.add(0, 0, -.05, .09 * P.sc, .16 * P.sc, .08 * P.sc, P.c); SPH.add(0, -.03, -.08, .08 * P.sc, .12 * P.sc, .04 * P.sc, WHITE); } xPop();
  // neck + head
  xPush(); M4.translate(X, 0, by + P.bodyH * .2, L * .44); M4.rotX(X, graze ? 1.6 : P.neckA); M4.rotY(X, look * .5);
  CYL.add(0, P.neckL / 2, 0, P.neckR * 2, P.neckL, P.neckR * 1.6, P.c); if (P.bib) CYL.add(0, P.neckL * .45, P.neckR * .35, P.neckR * 1.4, P.neckL * .9, P.neckR, P.bib);
  M4.translate(X, 0, P.neckL, 0); M4.rotX(X, -(graze ? 1.6 : P.neckA) + (graze ? .5 : .1)); M4.rotY(X, look * .5);
  const hs = P.headS; SPH.add(0, 0, 0, hs * .85, hs * .85, hs, P.c); SPH.add(0, -hs * .14, hs * .62, hs * .48, hs * .46, hs * .75, P.muz); SPH.add(0, -hs * .1, hs * 1.0, hs * .2, hs * .16, hs * .1, FA.nose);
  for (const sd of [-1, 1]) { SPH.add(sd * hs * .34, hs * .12, hs * .3, hs * .13, hs * .13, hs * .1, FA.eye); xPush(); M4.translate(X, sd * hs * .34, hs * .4, -hs * .15); M4.rotZ(X, -sd * (P.earA + (c.idle ? Math.sin(c.ph * 5 + sd) * .12 : 0))); SPH.add(0, P.earL * .5, 0, P.earL * .5, P.earL, P.earL * .2, P.c); SPH.add(0, P.earL * .5, .02, P.earL * .3, P.earL * .7, P.earL * .1, P.earIn); xPop();
    if (P.antler) { xPush(); M4.translate(X, sd * hs * .2, hs * .45, 0); TUBE(0, 0, 0, sd * .14, .26, -.06, .022, FA.antler); TUBE(sd * .14, .26, -.06, sd * .2, .48, .04, .018, FA.antler); TUBE(sd * .2, .48, .04, sd * .16, .66, .14, .014, FA.antler); TUBE(sd * .12, .22, -.05, sd * .1, .36, .1, .013, FA.antler); TUBE(sd * .19, .42, .02, sd * .3, .56, -.02, .012, FA.antler); TUBE(sd * .2, .5, .05, sd * .26, .62, .16, .011, FA.antler); xPop(); } }
  xPop(); xPop();
}
var FA_DEER = { sc: 1, legH: .78, legR: .045, bodyW: .42, bodyH: .48, bodyL: 1.15, c: [.6, .42, .26], belly: [.86, .78, .64], bib: [.9, .86, .78], low: [.52, .37, .24], hoof: FA.hoof, tailA: -.3, tailL: .2, neckA: .62, neckL: .52, neckR: .1, headS: .26, muz: [.42, .3, .22], earA: .7, earL: .2, earIn: [.9, .8, .72], antler: true };
var FA_FOX = { sc: .55, legH: .36, legR: .025, bodyW: .22, bodyH: .24, bodyL: .7, c: [.9, .45, .14], belly: [.95, .9, .84], bib: [.98, .96, .92], low: [.12, .1, .1], hoof: [.12, .1, .1], tailA: -1.25, tailL: .52, bushy: true, neckA: .95, neckL: .16, neckR: .07, headS: .16, muz: [.97, .94, .9], earA: .25, earL: .14, earIn: [.15, .1, .08] };
drawCritter = function (c) {
  if (!sphereVisible(c.x, c.y + .5, c.z, 2)) return; const k = c.k, C0 = c.col, w = Math.sin(c.ph * (c.mv > 3 ? 16 : 8)) * (c.mv > 0 ? 1 : 0);
  xReset(); M4.translate(X, c.x, c.y, c.z); M4.rotY(X, c.yaw);
  if (k === 'deer') { if (c.doe === undefined) c.doe = rnd() < .45; FA_DEER.antler = !c.doe; faQuad(c, FA_DEER); }
  else if (k === 'fox') faQuad(c, FA_FOX);
  else if (k === 'rabbit' || k === 'hare') { const hr = k === 'hare', q = hr ? 1.2 : 1, ph = c.mv > 0 ? (c.ph * (c.mv > 3 ? 11 : 6)) % 6.283 : 0, hop = c.mv > 0 ? Math.max(0, Math.sin(ph)) * (c.mv > 3 ? .3 : .14) : 0, str = c.mv > 0 ? Math.sin(ph) * .35 : 0, sniff = c.idle ? Math.sin(c.ph * 14) * .008 : 0, up = c.idle && Math.sin(c.ph * .5) > .7;
    xScale(q); M4.translate(X, 0, hop, 0); M4.rotX(X, -str * .3 + (up ? -.6 : 0)); const L = [C0[0] * 1.12, C0[1] * 1.12, C0[2] * 1.1].map(v => Math.min(1, v));
    SPH.add(0, .19, -.04, .26, .25, .36, C0); SPH.add(0, .16, .02, .2, .17, .28, L); for (const sd of [-1, 1]) { SPH.add(sd * .085, .15, -.1, .13, .19, .24, C0); xPush(); M4.translate(X, sd * .09, .06, -.07); M4.rotX(X, str); SPH.add(0, 0, .04, .07, .05, .2, C0); xPop(); xPush(); M4.translate(X, sd * .05, .12, .12); M4.rotX(X, -str * .8); CYL.add(0, -.05, 0, .04, .12, .04, L); xPop(); }
    SPH.add(0, .21, -.22, .1, .1, .09, WHITE); SPH.add(0, .3, .16, .17, .18, .2, C0); SPH.add(0, .32 + sniff, .25, .15, .14, .16, C0); SPH.add(0, .29, .33, .08, .07, .06, L); SPH.add(0, .31 + sniff, .355, .025, .02, .015, FA.pink);
    for (const sd of [-1, 1]) { SPH.add(sd * .065, .35, .28, .04, .045, .035, FA.eye); xPush(); M4.translate(X, sd * .04, .4, .2); M4.rotX(X, -.35 - (c.flee > 0 ? .5 : 0)); M4.rotZ(X, -sd * (.15 + (c.idle ? Math.sin(c.ph * 3 + sd) * .1 : 0))); SPH.add(0, .11 * q, 0, .06, .24 * q, .03, C0); SPH.add(0, .11 * q, .01, .035, .18 * q, .01, hr ? [.2, .2, .22] : FA.pink); xPop(); }
    for (const sd of [-1, 1]) for (const z of [.34, .35]) BOX.add(sd * .07, .29, z, .1, .003, .003, [.9, .9, .9]); }
  else if (k === 'crab') { const sc = .9, wk = Math.sin(c.ph * 14) * (c.mv > 0 ? 1 : 0); xScale(sc); M4.rotY(X, HPI); const D = [C0[0] * .72, C0[1] * .6, C0[2] * .6];
    SPH.add(0, .13, 0, .34, .14, .26, C0); SPH.add(0, .17, 0, .28, .08, .2, D); for (const sd of [-1, 1]) { TUBE(sd * .04, .18, .1, sd * .05, .27, .12, .012, C0); SPH.add(sd * .05, .28, .12, .035, .035, .035, FA.eye);
      xPush(); M4.translate(X, sd * .16, .12, .12); M4.rotY(X, sd * (-.5 + wk * .1)); TUBE(0, 0, 0, sd * .1, .02, .08, .025, C0); SPH.add(sd * .13, .03, .14, .1, .09, .15, C0); xPush(); M4.translate(X, sd * .15, .02, .21); M4.rotY(X, sd * (.2 + Math.abs(Math.sin(c.ph * 2)) * .3)); SPH.add(0, 0, .04, .05, .05, .11, D); xPop(); xPop();
      for (let i = 0; i < 4; i++) { const z = .06 - i * .06, a = Math.sin(c.ph * 14 + i * 1.3 + sd) * (c.mv > 0 ? .15 : 0); xPush(); M4.translate(X, sd * .15, .12, z); M4.rotY(X, a); TUBE(0, 0, 0, sd * .14, .06, 0, .014, C0); TUBE(sd * .14, .06, 0, sd * .22, -.1, 0, .011, C0); xPop(); } } }
  else if (k === 'duck') { M4.translate(X, 0, Math.sin(c.ph * 2) * .02, 0); M4.rotX(X, Math.sin(c.ph * 1.7) * .04); const dip = c.idle && Math.sin(c.ph * .6) > .8;
    if (dip) { M4.rotX(X, 1.3); }
    SPH.add(0, .12, 0, .26, .18, .44, [.56, .53, .5]); SPH.add(0, .14, .14, .23, .19, .2, [.44, .26, .16]); SPH.add(0, .17, -.22, .14, .1, .16, [.16, .14, .14]); SPH.add(0, .23, -.29, .04, .06, .04, [.1, .1, .12]);
    for (const sd of [-1, 1]) { SPH.add(sd * .095, .19, -.05, .1, .08, .32, [.42, .36, .3]); SPH.add(sd * .11, .2, -.08, .03, .03, .1, [.25, .35, .85], .6); }
    SPH.add(0, .25, .18, .1, .13, .1, [.12, .44, .24]); SPH.add(0, .21, .19, .11, .025, .11, WHITE); SPH.add(0, .35, .21, .13, .13, .16, [.1, .4, .22]); RBOX.add(0, .32, .32, .07, .03, .12, [.92, .78, .2]); SPH.add(0, .32, .38, .02, .02, .01, FA.eye);
    for (const sd of [-1, 1]) SPH.add(sd * .05, .37, .25, .025, .025, .025, FA.eye); }
  else if (k === 'bfly') { const fl = Math.sin(c.ph * 18); for (const sd of [-1, 1]) { xPush(); M4.rotZ(X, sd * (.2 + fl * .9)); SPH.add(sd * .07, 0, .03, .13, .006, .1, C0); SPH.add(sd * .055, 0, -.05, .09, .006, .08, [C0[0] * .8, C0[1] * .7, C0[2] * .7]); SPH.add(sd * .1, .002, .05, .03, .004, .025, DARK); xPop(); TUBE(0, 0, .04, sd * .03, .02, .11, .002, DARK); }
    CYL.add(0, 0, 0, .02, .02, .13, DARK); }
  else if (k === 'fish') { if (c.t > 0) return; const t = -c.t / 1.2; M4.translate(X, 0, Math.sin(t * Math.PI) * 1.3 - .2, t * 1.6 - .8); M4.rotX(X, (t - .5) * 2.4); M4.rotY(X, Math.sin(t * 20) * .25);
    SPH.add(0, 0, 0, .1, .17, .52, C0); SPH.add(0, .035, 0, .07, .1, .46, [.3, .4, .45]); SPH.add(0, -.04, .05, .07, .06, .3, [.95, .95, .92]); SPH.add(.035, .02, .19, .02, .02, .02, FA.eye); SPH.add(-.035, .02, .19, .02, .02, .02, FA.eye);
    for (const sd of [-1, 1]) { xPush(); M4.translate(X, 0, 0, -.27); M4.rotX(X, sd * .5); BOX.add(0, sd * .03, -.08, .01, .08, .14, [.5, .55, .6]); xPop(); } BOX.add(0, .1, -.02, .01, .07, .12, [.4, .45, .5]); }
  else { const gl = k === 'gull', fl = c.alt > 5 ? (Math.sin(c.ph * .5) > .2 ? Math.sin(c.ph * 9) : .08) : 0, wc = gl ? [.78, .8, .84] : C0, bc = gl ? WHITE : C0;
    M4.rotZ(X, -.1); SPH.add(0, 0, 0, .16, .15, .46, bc); SPH.add(0, .05, .24, .13, .13, .15, bc); RBOX.add(0, .03, .35, .04, .035, .1, gl ? [1, .8, .2] : [.2, .2, .2]); for (const sd of [-1, 1]) SPH.add(sd * .05, .08, .29, .022, .022, .022, FA.eye);
    xPush(); M4.translate(X, 0, 0, -.26); BOX.add(0, 0, -.06, .16, .015, .14, wc); xPop();
    for (const sd of [-1, 1]) { xPush(); M4.translate(X, sd * .07, .03, .02); M4.rotZ(X, sd * fl * .38); RBOX.add(sd * .2, 0, 0, .42, .022, .2, wc); M4.translate(X, sd * .4, 0, 0); M4.rotZ(X, sd * fl * .3); RBOX.add(sd * .2, 0, -.03, .44, .018, .15, wc); if (gl) SPH.add(sd * .35, 0, -.04, .16, .03, .1, [.12, .12, .14]); xPop(); } }
};
