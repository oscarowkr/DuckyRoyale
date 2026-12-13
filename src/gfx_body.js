// ===== BETA: bodycam-style first person — chest-mounted camera bob/roll, fisheye lens, landing impact =====
var BODY = { roll: 0, lens: 0, dip: 0, vy0: 0, ph: 0 };
{ const _uc = updateCamera; updateCamera = function (dt) { _uc(dt); const e = PLAYER;
    const fp = GSTATE === 'play' && e && e.alive && !e.inBus && !e.dive && !e.glide && !e.bike && !e.down;
    const scoped = CAMK.scoped, ads = VM.ads || 0;
    BODY.lens += ((fp && !scoped ? .15 * (1 - ads * .6) : 0) - BODY.lens) * Math.min(1, dt * 8);
    if (!fp) { BODY.roll *= Math.exp(-dt * 6); BODY.dip = 0; return; }
    const sp = Math.hypot(e.vx || 0, e.vz || 0), mv = e.onGround ? Math.min(1.25, sp / 5.5) : 0; BODY.ph = e.walk || 0;
    if (e.onGround && BODY.vy0 < -6.5) BODY.dip = Math.min(.28, -BODY.vy0 * .022); BODY.vy0 = e.onGround ? 0 : (e.vy || 0); BODY.dip *= Math.exp(-dt * 7);
    const step = Math.abs(Math.sin(BODY.ph)), sw = Math.sin(BODY.ph), calm = 1 - ads * .75;
    const f = CAMD; let rx = -f[2], rz = f[0]; const l = Math.hypot(rx, rz) || 1; rx /= l; rz /= l;
    CAMP[1] += (-step * .05 * mv - BODY.dip + Math.sin(R.time * 1.7) * .006) * calm; CAMP[0] += rx * sw * .028 * mv * calm; CAMP[2] += rz * sw * .028 * mv * calm;
    const tr = (sw * .016 * mv + clamp(-(IN.mx || 0), -1, 1) * .024 + (e.slideT > 0 ? .06 : 0) + Math.sin(R.time * .9) * .003) * calm;
    BODY.roll += (tr - BODY.roll) * Math.min(1, dt * 9); }; }
