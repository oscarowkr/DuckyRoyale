// ===== BETA vehicles v2: new motorbike + speedboat models, engine audio, float/sink =====
function TUBE(x0, y0, z0, x1, y1, z1, r, col, B, em) { const dx = x1 - x0, dy = y1 - y0, dz = z1 - z0, L = Math.hypot(dx, dy, dz); if (L < 1e-4) return; xPush(); M4.translate(X, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); M4.rotY(X, Math.atan2(dx, dz)); M4.rotX(X, Math.atan2(Math.hypot(dx, dz), dy)); (B || CYL).add(0, 0, 0, r * 2, L, r * 2, col, em); xPop(); }
var VK = { yel: [1, .76, .1], yelD: [.86, .58, .06], blk: [.07, .07, .08], tyre: [.09, .09, .1], gry: [.32, .33, .36], chr: [.8, .82, .86], red: [.86, .14, .12], wht: [.95, .95, .93], navy: [.1, .18, .36], teak: [.62, .42, .24], crm: [.93, .89, .8], gold: [.9, .62, .16] };

function bikeWheel(z, spin, front) {
  xPush(); M4.translate(X, 0, .37, z); M4.rotX(X, spin);
  xPush(); M4.rotZ(X, HPI); CYL.add(0, 0, 0, .74, .16, .74, VK.tyre); CYL.add(0, 0, 0, .58, .17, .58, VK.blk); CYL.add(0, 0, 0, .5, .175, .5, VK.gry); CYL.add(0, 0, 0, .46, .18, .46, VK.blk); CYL.add(0, 0, 0, .13, .24, .13, VK.chr); CYL.add(0, -.1, 0, front ? .34 : .28, .015, front ? .34 : .28, VK.chr); xPop();
  for (let k = 0; k < 16; k++) { BOX.add(0, .36, 0, .18, .05, .08, VK.tyre); M4.rotX(X, .3927); }
  for (let k = 0; k < 8; k++) { BOX.add(0, .12, 0, .012, .24, .012, VK.chr); M4.rotX(X, .785); }
  xPop();
}
function drawBikeV2(b, d) {
  const sp = Math.abs(b.speed || 0), su = b.susp || 0, Y = VK.yel;
  if (!b.rider && !b.sunk && !b.fl) M4.rotZ(X, .16);
  bikeWheel(.76, b.wheel || 0, 1); xPush(); M4.translate(X, 0, -su, 0); bikeWheel(-.76, b.wheel || 0, 0); xPop();
  M4.translate(X, 0, su * .5, 0);
  // fork (raked), triple clamp, bars
  for (const s of [-1, 1]) { TUBE(s * .11, .37, .76, s * .11, .82, .57, .05, VK.gold); TUBE(s * .11, .78, .59, s * .1, 1.16, .43, .034, VK.chr); }
  RBOX.add(0, 1.15, .44, .32, .06, .12, VK.blk); RBOX.add(0, 1.04, .46, .26, .05, .1, VK.blk);
  TUBE(-.4, 1.22, .36, .4, 1.22, .36, .022, VK.blk); for (const s of [-1, 1]) { TUBE(s * .1, 1.17, .42, s * .18, 1.22, .37, .025, VK.blk); CYL.add(s * .36, 1.22, .36, .06, .13, .06, VK.blk); xPush(); M4.translate(X, s * .36, 1.22, .36); M4.rotZ(X, HPI); CYL.add(0, 0, 0, .062, .13, .062, VK.blk); xPop(); TUBE(s * .2, 1.23, .37, s * .34, 1.26, .45, .01, VK.gry); TUBE(s * .24, 1.23, .37, s * .27, 1.42, .34, .008, VK.blk); RBOX.add(s * .29, 1.45, .33, .1, .06, .02, VK.blk); }
  // front plate + headlight + front fender
  xPush(); M4.translate(X, 0, .98, .6); M4.rotX(X, -.4); RBOX.add(0, 0, 0, .28, .34, .06, VK.wht); SPH.add(0, .03, .04, .15, .12, .06, [1, .96, .78], 2.4); RBOX.add(0, -.1, .035, .2, .05, .01, Y); xPop();
  xPush(); M4.translate(X, 0, .86, .86); M4.rotX(X, .18); RBOX.add(0, 0, 0, .2, .05, .62, Y); xPop();
  // frame + swingarm
  for (const s of [-1, 1]) { TUBE(s * .09, 1.05, .4, s * .12, .78, .02, .045, VK.gry); TUBE(s * .12, .78, .02, s * .12, .42, -.12, .045, VK.gry); TUBE(s * .1, .48, -.12, s * .1, .37 - su, -.76, .04, VK.gry); TUBE(s * .08, .93, -.12, s * .07, .98, -.72, .025, VK.gry); }
  TUBE(0, 1.02, .38, 0, .4, .18, .04, VK.gry); CYL.add(0, .98, .41, .1, .2, .1, VK.gry);
  // engine block, finned cylinder, covers
  RBOX.add(0, .5, .02, .3, .3, .4, VK.gry); xPush(); M4.translate(X, 0, .68, .17); M4.rotX(X, .35); for (let i = 0; i < 5; i++) BOX.add(0, i * .045, 0, .3 - i * .015, .022, .24, VK.blk); RBOX.add(0, .24, 0, .2, .08, .18, VK.gry); xPop();
  for (const s of [-1, 1]) { xPush(); M4.translate(X, s * .16, .48, .04); M4.rotZ(X, HPI); CYL.add(0, 0, 0, .26, .03, .26, s > 0 ? VK.chr : VK.gry); xPop(); }
  // chain + sprockets (left)
  xPush(); M4.translate(X, -.15, .37 - su, -.76); M4.rotZ(X, HPI); CYL.add(0, 0, 0, .3, .02, .3, VK.gry); xPop(); xPush(); M4.translate(X, -.15, .45, -.06); M4.rotZ(X, HPI); CYL.add(0, 0, 0, .12, .025, .12, VK.gry); xPop();
  TUBE(-.15, .51, -.06, -.15, .51 - su, -.76, .012, VK.blk); TUBE(-.15, .39, -.06, -.15, .23 - su, -.76, .012, VK.blk);
  // exhaust: header + muffler on right
  TUBE(.06, .78, .3, .14, .5, .32, .035, VK.chr); TUBE(.14, .5, .32, .19, .44, .05, .035, VK.chr); TUBE(.19, .44, .05, .21, .66, -.32, .04, VK.chr); TUBE(.21, .64, -.3, .21, .84, -.7, .085, VK.blk); TUBE(.21, .84, -.7, .21, .87, -.76, .06, VK.chr); 
  // rear shock with spring
  TUBE(0, .5, -.18, 0, .94, -.12, .03, VK.chr); for (let i = 0; i < 6; i++) { const t = (i + .5) / 6; xPush(); M4.translate(X, 0, .52 + t * .38, -.175 + t * .05); CYL.add(0, 0, 0, .1, .025, .1, VK.red); xPop(); }
  // tank, shrouds, seat, side plates, tail
  xPush(); M4.translate(X, 0, 1.0, .14); M4.rotX(X, .12); RBOX.add(0, 0, 0, .36, .22, .48, Y); RBOX.add(0, .1, -.02, .2, .05, .4, VK.blk); CYL.add(0, .12, .12, .07, .03, .07, VK.chr); xPop();
  for (const s of [-1, 1]) { xPush(); M4.translate(X, s * .19, .9, .3); M4.rotY(X, s * .18); M4.rotX(X, -.25); RBOX.add(0, 0, 0, .05, .26, .38, Y); RBOX.add(s * .015, -.03, .04, .03, .08, .28, VK.blk); xPop(); }
  xPush(); M4.translate(X, 0, 1.0, -.36); M4.rotX(X, .05); RBOX.add(0, 0, 0, .27, .1, .82, VK.blk); RBOX.add(0, -.06, 0, .29, .04, .84, VK.gry); xPop();
  for (const s of [-1, 1]) { xPush(); M4.translate(X, s * .15, .86, -.5); M4.rotX(X, .12); RBOX.add(0, 0, 0, .04, .24, .4, VK.wht); RBOX.add(s * .012, .0, .0, .02, .1, .18, Y); xPop(); BOX.add(s * .2, .47, -.1, .14, .04, .06, VK.blk); BOX.add(s * .22, .58, -.6, .1, .03, .05, VK.blk); }
  xPush(); M4.translate(X, 0, 1.01, -.88); M4.rotX(X, -.28); RBOX.add(0, 0, 0, .22, .05, .46, Y); BOX.add(0, .02, -.2, .12, .05, .04, [1, .12, .08], b.rider ? 2.2 : 1); xPop();
  RBOX.add(0, .8, -1.08, .16, .14, .02, VK.wht); for (const s of [-1, 1]) SPH.add(s * .12, .88, -1.04, .05, .05, .05, [1, .6, .1], 1.2);
  if (!b.rider && !b.sunk && !b.fl) TUBE(-.14, .42, -.06, -.38, .03, -.02, .022, VK.gry);
  if (sp > 4 && d < 40 && b.rider && rnd() < .35) spawnP(b.x - Math.sin(b.yaw) * 1.05 + Math.cos(b.yaw) * .21, b.y + .82, b.z - Math.cos(b.yaw) * 1.05 - Math.sin(b.yaw) * .21, -b.vx * .05, rr(.1, .4), -b.vz * .05, .4, .16, .6, .55, .55, .58, .3, 0, 0);
}
function drawBoatV2(b, d) {
  const sp = Math.abs(b.speed || 0), st = b.steer || 0, H = VK.wht;
  M4.translate(X, 0, -.18, 0); M4.rotX(X, -Math.min(.09, sp * .0025));
  const N = 11, z0 = -2.25, z1 = 2.6, sl = (z1 - z0) / N;
  for (let i = 0; i < N; i++) { const z = z0 + (i + .5) * sl, t = z > .7 ? (z - .7) / (z1 - .7 + .15) : 0, w = 1.9 * Math.sqrt(Math.max(.03, 1 - t * t)), yb = t * t * .55;
    RBOX.add(0, .2 + yb * .75, z, w * .66, .36, sl * 1.18, VK.navy); RBOX.add(0, .56 + yb * .35, z, w, .5 - yb * .25, sl * 1.18, H);
    BOX.add(0, .03 + yb, z, .08, .1, sl * 1.1, VK.blk); RBOX.add(0, .62 + yb * .3, z, w + .05, .07, sl * 1.2, VK.yel); RBOX.add(0, .36 + yb * .6, z, w * .9 + .03, .05, sl * 1.2, VK.yelD);
    if (z < 1.15) BOX.add(0, .82, z, w - .2, .04, sl * 1.02, [.5,.33,.19]); }
  // foredeck + bow rail + nav lights
  xPush(); M4.translate(X, 0, .86, 1.9); M4.rotX(X, -.08); RBOX.add(0, 0, 0, 1.3, .08, 1.5, H); xPop();
  for (const s of [-1, 1]) { TUBE(s * .7, 1.05, 1.1, s * .32, 1.15, 2.35, .022, VK.chr); TUBE(s * .7, .86, 1.1, s * .7, 1.05, 1.1, .02, VK.chr); TUBE(s * .45, .92, 2.0, s * .45, 1.12, 2.0, .02, VK.chr); SPH.add(s * .4, 1.0, 2.38, .07, .07, .07, s < 0 ? [1, .15, .1] : [.1, 1, .3], 2); }
  TUBE(-.32, 1.15, 2.35, .32, 1.15, 2.35, .022, VK.chr); BOX.add(0, .96, 2.5, .1, .05, .25, VK.chr);
  // gunwales + cockpit sides
  for (const s of [-1, 1]) { RBOX.add(s * .88, .9, -.5, .12, .12, 3.3, H); RBOX.add(s * .74, .7, -.55, .14, .3, 3.1, VK.crm); CYL.add(s * .88, .98, .55, .05, .05, .2, VK.chr); CYL.add(s * .88, .98, -1.8, .05, .05, .2, VK.chr); }
  // console, screen, wheel, throttle
  RBOX.add(0, .98, .32, .62, .4, .46, H); xPush(); M4.translate(X, 0, 1.22, .38); M4.rotX(X, -.5); RBOX.add(0, 0, 0, .5, .05, .3, VK.blk); BOX.add(-.1, .03, .02, .16, .01, .1, [.3, .7, .9], 1.3); xPop();
  GLS.add(0, 1.45, .62, 1.2, .5, .03, [.55, .78, .9], .32); TUBE(-.6, 1.2, .6, -.62, 1.7, .64, .018, VK.chr); TUBE(.6, 1.2, .6, .62, 1.7, .64, .018, VK.chr); TUBE(-.62, 1.7, .64, .62, 1.7, .64, .018, VK.chr);
  xPush(); M4.translate(X, -.08, 1.22, .14); M4.rotX(X, -.95); M4.rotY(X, -st * 1.6); CYL.add(0, 0, 0, .34, .035, .34, VK.blk); CYL.add(0, 0, 0, .06, .08, .06, VK.chr); for (let k = 0; k < 3; k++) { BOX.add(0, 0, .08, .025, .025, .16, VK.chr); M4.rotY(X, 2.094); } xPop();
  RBOX.add(.24, 1.2, .14, .05, .14, .05, VK.blk);
  // seats
  RBOX.add(0, .9, -.32, .52, .18, .46, VK.crm); xPush(); M4.translate(X, 0, 1.18, -.56); M4.rotX(X, -.2); RBOX.add(0, 0, 0, .52, .44, .12, VK.crm); xPop(); BOX.add(0, .75, -.32, .2, .3, .2, VK.chr);
  RBOX.add(0, .9, -1.55, 1.5, .2, .55, VK.crm); xPush(); M4.translate(X, 0, 1.18, -1.84); M4.rotX(X, -.15); RBOX.add(0, 0, 0, 1.5, .42, .14, VK.crm); xPop(); RBOX.add(0, .84, -2.08, 1.6, .2, .32, H);
  // outboard motor (steers)
  BOX.add(0, .9, -2.28, .3, .3, .1, VK.gry); xPush(); M4.translate(X, 0, 0, -2.42); M4.rotY(X, -st * .5);
  RBOX.add(0, 1.18, -.1, .46, .52, .6, VK.blk); RBOX.add(0, 1.18, -.1, .48, .08, .62, VK.yel); RBOX.add(0, 1.42, -.12, .36, .08, .44, VK.gry); BOX.add(0, .55, -.1, .16, .7, .2, VK.blk); BOX.add(0, .12, -.1, .44, .03, .42, VK.gry);
  SPH.add(0, -.06, -.1, .16, .16, .4, VK.blk); BOX.add(0, -.24, -.1, .03, .22, .18, VK.blk);
  xPush(); M4.translate(X, 0, -.06, -.34); M4.rotZ(X, R.time * (6 + sp * 2.2)); for (let k = 0; k < 3; k++) { xPush(); M4.rotZ(X, k * 2.094); M4.translate(X, 0, .12, 0); M4.rotY(X, .5); BOX.add(0, 0, 0, .1, .22, .02, VK.chr); xPop(); } SPH.add(0, 0, 0, .07, .07, .1, VK.chr); xPop(); xPop();
  // stern light + Ducky flag
  TUBE(.72, .95, -2.05, .72, 1.95, -2.05, .018, VK.chr); SPH.add(.72, 1.98, -2.05, .07, .07, .07, [1, 1, .9], 2.2);
  for (let k = 0; k < 4; k++) { const wv = Math.sin(R.time * 7 - k * .9 + b.x) * (.03 + k * .025) * (1 + sp * .04); BOX.add(.72 + wv, 1.78, -2.15 - k * .13, .015, .26, .13, k % 2 ? VK.yel : VK.blk); }
  if (sp > 3 && !R.test && R.time - (b.ripT || 0) > .3 && getH(b.x, b.z) < -.3) { b.ripT = R.time; addRipple(b.x - Math.sin(b.yaw) * 2.5, b.z - Math.cos(b.yaw) * 2.5); }
  // spray
  const WL = waterLvl(b.x, b.z); if (sp > 9 && d < 70 && wetAt(b.x, b.z)) { const sy = Math.sin(b.yaw), cy = Math.cos(b.yaw); for (const s of [-1, 1]) if (rnd() < .6) spawnP(b.x + sy * 1.4 + cy * s * .9, WL + .25, b.z + cy * 1.4 - sy * s * .9, cy * s * rr(1.5, 3.5) - b.vx * .2, rr(1.2, 2.8), -sy * s * rr(1.5, 3.5) - b.vz * .2, .8, .3, 1.4, .92, .96, 1, .55, 0, 0);
    if (rnd() < .5) spawnP(b.x - sy * 2.7, WL + .15, b.z - cy * 2.7, rr(-.8, .8), rr(1, 2.5), rr(-.8, .8), .7, .35, 1.2, .95, .98, 1, .5, 0, 0); }
}
function VEHX(b, d) { if (b.boat) drawBoatV2(b, d); else drawBikeV2(b, d); }

// record inputs for steering visuals + engine load
(function () { const ub = updateBike, uo = updateBoat;
  updateBike = function (b, dt, thr, steer, brake) { b.thr = thr; b.steer = steer; b.lastU = R.time; ub(b, dt, thr, steer, brake); };
  updateBoat = function (b, dt, thr, steer, brake) { b.thr = thr; b.steer = steer; b.lastU = R.time; uo(b, dt, thr, steer, brake); }; })();

function vehSink(b) { const r = b.rider; if (r) { r.bike = null; r.vy = 1; if (r === PLAYER) { UI.banner('BIKE SANK', 1.6); SHAKE += .2; } } b.rider = null; b.sunk = true; b.sinkT = 0; b.speed = 0; for (let i = 0; i < 4; i++) splash(b.x + rr(-1, 1), b.z + rr(-1, 1), .8); sfx3('splash', b.x, b.z, .8); }

// engine voices: synthesized single-cylinder 4-stroke bike + 2-stroke outboard
function mkEngine() { if (!AC || !NOISE) return null; try {
  const out = AC.createGain(); out.gain.value = 0; out.connect(MASTER);
  const lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 2.2; lp.frequency.value = 600;
  const ws = AC.createWaveShaper(), cv = new Float32Array(1024); for (let i = 0; i < 1024; i++) { const x = i / 511.5 - 1; cv[i] = Math.tanh(x * 2.6); } ws.curve = cv;
  const am = AC.createGain(); am.gain.value = .6; ws.connect(lp); lp.connect(am); am.connect(out);
  const o1 = AC.createOscillator(), o2 = AC.createOscillator(), o3 = AC.createOscillator(); o1.type = 'sawtooth'; o2.type = 'sawtooth'; o3.type = 'square';
  const g1 = AC.createGain(), g2 = AC.createGain(), g3 = AC.createGain(); g1.gain.value = .5; g2.gain.value = .35; g3.gain.value = .35; o1.connect(g1); o2.connect(g2); o3.connect(g3); g1.connect(ws); g2.connect(ws); g3.connect(ws);
  const lfo = AC.createOscillator(), ld = AC.createGain(); lfo.type = 'triangle'; ld.gain.value = .45; lfo.connect(ld); ld.connect(am.gain);
  const ns = AC.createBufferSource(); ns.buffer = NOISE; ns.loop = true; const nb = AC.createBiquadFilter(); nb.type = 'bandpass'; nb.Q.value = 1.4; const ng = AC.createGain(); ng.gain.value = 0; ns.connect(nb); nb.connect(ng); ng.connect(out);
  const ws2 = AC.createBufferSource(); ws2.buffer = NOISE; ws2.loop = true; const wl = AC.createBiquadFilter(); wl.type = 'lowpass'; wl.frequency.value = 520; const wg = AC.createGain(); wg.gain.value = 0; ws2.connect(wl); wl.connect(wg); wg.connect(MASTER);
  for (const o of [o1, o2, o3, lfo, ns, ws2]) o.start(); return { out, lp, o1, o2, o3, lfo, ld, nb, ng, wg, rpm: 1100, gear: 1 }; } catch (e) { return null; } }
const GEARS = [0, 6.5, 11.5, 16.5, 21.5, 30];
function engVoice(E, b, vol, dt, pm) { pm = pm || 1;
  if (AC.state === 'suspended') try { AC.resume(); } catch (e) { }
  const t = AC.currentTime, s = Math.abs(b.speed || 0), thr = Math.max(0, b.thr || 0), sm = (p, v, k) => p.setTargetAtTime(v, t, k || .04);
  if (!b.boat) {
    let g = 1; while (g < 5 && s > GEARS[g]) g++; if (g !== E.gear) { E.shift = g > E.gear ? .12 : 0; E.gear = g; }
    const lo = GEARS[g - 1], hi = GEARS[g], fr = Math.min(1, Math.max(0, (s - lo) / (hi - lo))), air = !b.onGround && b.rider;
    let tr = s < .5 ? 1150 + thr * 2600 : 2400 + fr * 6400 + thr * 500; if (air) tr = 7000 + thr * 2500; if (b.fl) tr = 1300 + thr * 3200;
    E.shift = Math.max(0, (E.shift || 0) - dt); if (E.shift > 0) tr *= .72; E.rpm += (tr - E.rpm) * Math.min(1, dt * (tr > E.rpm ? 7 : 4));
    const f = E.rpm / 30 * pm; sm(E.o1.frequency, f); sm(E.o2.frequency, f * 1.007); sm(E.o3.frequency, f * .5); sm(E.lfo.frequency, f * .25); sm(E.ld.gain, .45 - thr * .15);
    sm(E.lp.frequency, 900 + E.rpm * .3 + thr * 1600); sm(E.nb.frequency, 600 + E.rpm * .18); sm(E.ng.gain, vol * (.05 + thr * .12)); sm(E.out.gain, vol * (.5 + thr * .45) * (E.shift > 0 ? .55 : 1)); sm(E.wg.gain, b.fl ? vol * .5 : 0);
  } else {
    const wet = getH(b.x, b.z) < -.3, tr = 900 + Math.min(1, s / 42) * 4800 + thr * 1400; E.rpm += (tr - E.rpm) * Math.min(1, dt * 3.5);
    const f = E.rpm / 25 * pm; sm(E.o1.frequency, f); sm(E.o2.frequency, f * 1.5); sm(E.o3.frequency, f * .5); sm(E.lfo.frequency, f * .5); sm(E.ld.gain, .3);
    sm(E.lp.frequency, 900 + E.rpm * .3 + thr * 1200); sm(E.nb.frequency, 1400 + E.rpm * .2); sm(E.ng.gain, vol * (.04 + thr * .06)); sm(E.out.gain, vol * (.38 + thr * .3)); sm(E.wg.gain, wet ? vol * Math.min(1.1, .25 + s * .03) : 0);
    if (wet && s > 10 && rnd() < dt * s * .12) noise(220 + rnd() * 200, 1.2, .12, vol * .25, 'lowpass');
  } }
var ENGV = { me: null, oth: null };
function vehAudio(dt) {
  if (ENGINE) ENGINE.g.gain.value = 0; if (!AC) return;
  if (!ENGV.me) { ENGV.me = mkEngine(); ENGV.oth = mkEngine(); if (!ENGV.me) return; }
  const pb = PLAYER && PLAYER.alive ? PLAYER.bike : null, mute = 1;
  if (pb) engVoice(ENGV.me, pb, .3 * mute, dt); else { ENGV.me.out.gain.setTargetAtTime(0, AC.currentTime, .08); ENGV.me.ng.gain.setTargetAtTime(0, AC.currentTime, .08); ENGV.me.wg.gain.setTargetAtTime(0, AC.currentTime, .08); }
  let nb = null, nd = 70; for (const b of BIKES_L) if (b !== pb && b.rider && !b.sunk) { const dd = Math.hypot(b.x - R.cam[0], b.z - R.cam[2]); if (dd < nd) { nd = dd; nb = b; } }
  if (nb) { const ux = (R.cam[0] - nb.x) / (nd || 1), uz = (R.cam[2] - nb.z) / (nd || 1), vr = (nb.vx || 0) * ux + (nb.vz || 0) * uz, dop = Math.min(1.2, Math.max(.84, 343 / (343 - vr * 3))); ENGV.dop = (ENGV.dop || 1) + (dop - (ENGV.dop || 1)) * Math.min(1, dt * 6); engVoice(ENGV.oth, nb, .35 * mute / (1 + nd / 9), dt, ENGV.dop); } else { ENGV.oth.out.gain.setTargetAtTime(0, AC.currentTime, .1); ENGV.oth.ng.gain.setTargetAtTime(0, AC.currentTime, .1); ENGV.oth.wg.gain.setTargetAtTime(0, AC.currentTime, .1); }
}
function vehTick(dt) {
  for (const b of BIKES_L) { if (!b.home) b.home = [b.x, b.z, b.yaw, b.y];
    if (b.rider && !b.lastU) continue; if (b.rider && R.time - b.lastU > .3) { /* remote rider */ }
    if (b.boat && !b.rider && R.test && inPool(b.x, b.z)) b.y = TPOOL.wl;
    if (!b.boat && !b.rider && !b.sunk) { const g0 = floorAt(b.x, b.z, b.y + .5), wl = waterLvl(b.x, b.z); if (g0 < wl - .55 && b.y < wl + .2) { b.fT = (b.fT || 0) + dt; b.y = wl - .5 + Math.sin(R.time * 2.3 + b.x) * .06; if (b.fT >= 7) vehSink(b); } }
    if (b.sunk) { b.sinkT += dt; const fl = floorAt(b.x, b.z, b.y + .5); b.y = Math.max(fl, b.y - dt * (.6 + b.sinkT * .4)); b.pitchV = Math.min(.5, (b.pitchV || 0) + dt * .2); if (rnd() < dt * 8 && b.sinkT < 4) spawnP(b.x + rr(-.5, .5), .05, b.z + rr(-.5, .5), 0, rr(.5, 1), 0, .3, .15, .8, .85, .95, 1, .5, 0, 0);
      if (b.sinkT > 8 && Math.hypot(b.home[0] - R.cam[0], b.home[1] - R.cam[2]) > 30) { b.x = b.home[0]; b.z = b.home[1]; b.yaw = b.home[2]; b.y = getH(b.x, b.z); b.sunk = false; b.fT = 0; b.fl = 0; b.pitchV = 0; b.speed = 0; } } }
}

function inPool(x, z) { return R.test && x > TPOOL.x0 && x < TPOOL.x1 && z > TPOOL.z0 && z < TPOOL.z1; }
function waterLvl(x, z) { return inPool(x, z) ? TPOOL.wl : 0; }
function wetAt(x, z) { return R.test ? inPool(x, z) : getH(x, z) < -.3; }
function testPoolDraw() { const P = TPOOL, cx = (P.x0 + P.x1) / 2, cz = (P.z0 + P.z1) / 2; xReset(); GLS.add(cx, P.wl, cz, P.x1 - P.x0, .05, P.z1 - P.z0, [.12, .5, .72], .62);
  for (let i = 0; i < 10; i++) { const t = R.time * .6 + i * 1.7, wx = P.x0 + 3 + ((i * 7.3 + t * 2) % (P.x1 - P.x0 - 6)), wz = P.z0 + 3 + ((i * 11.1 + t * 1.3) % (P.z1 - P.z0 - 6)); GLS.add(wx, P.wl + .03, wz, 3 + Math.sin(t) * 1.2, .02, .25, [.8, .95, 1], .22); } }
(function () { const uo = updateBoat; updateBoat = function (b, dt, thr, steer, brake) { if (!R.test) return uo(b, dt, thr, steer, brake);
  const wet = inPool(b.x, b.z), vmax = wet ? 26 : 2.5; if (thr > 0) b.speed += (vmax - b.speed) * Math.min(1, dt * (wet ? .7 : 2)) * thr; else if (thr < 0) b.speed += (-6 - b.speed) * Math.min(1, dt * 1.2); else b.speed *= Math.exp(-dt * (wet ? .5 : 3)); if (brake) b.speed *= Math.exp(-dt * 2.2); if (b.speed > vmax) b.speed += (vmax - b.speed) * Math.min(1, dt * 3);
  b.yaw -= steer * (1.7 - Math.min(1, Math.abs(b.speed) / 42) * .7) * Math.min(1, Math.abs(b.speed) / 5) * Math.sign(b.speed || 1) * dt; b.lean += (steer * Math.min(1, Math.abs(b.speed) / 18) * .3 - b.lean) * Math.min(1, dt * 4);
  b.vx = Math.sin(b.yaw) * b.speed; b.vz = Math.cos(b.yaw) * b.speed; let nx = b.x + b.vx * dt, nz = b.z + b.vz * dt; if (wet && !inPool(nx, nz)) { nx = Math.min(TPOOL.x1 - 1.6, Math.max(TPOOL.x0 + 1.6, nx)); nz = Math.min(TPOOL.z1 - 1.6, Math.max(TPOOL.z0 + 1.6, nz)); if (Math.abs(b.speed) > 6) sfx3('tick', b.x, b.z, .4); b.speed *= .3; }
  b.x = nx; b.z = nz; b.y = wet ? TPOOL.wl + Math.sin(R.time * 2.1 + b.x * .2) * .06 : TA.y; b.vy = 0; b.onGround = true; b.pitchV = Math.min(.14, Math.max(0, b.speed) * .004) + Math.sin(R.time * 1.7) * .02; b.thr = thr; b.steer = steer; b.lastU = R.time;
  if (b.rider) { const r = b.rider; r.x = b.x; r.y = b.y; r.z = b.z; r.vx = b.vx; r.vz = b.vz; r.vy = 0; r.onGround = true; } }; })();
