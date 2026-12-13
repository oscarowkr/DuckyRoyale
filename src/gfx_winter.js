// ===== Winter map (Dec 20–27, client date) + dev winter playtest/drone + soft snowfall =====
var SNOW_ACC = 0;
function snowFall(dt) { SNOW_ACC += dt * 85; const c = R.cam, wx = .7 + Math.sin(R.time * .13) * .5, wz = .35 + Math.cos(R.time * .09) * .4;
  while (SNOW_ACC >= 1) { SNOW_ACC--; const x = c[0] + rr(-26, 26), z = c[2] + rr(-26, 26), y = c[1] + rr(-3, 15); spawnP(x, y, z, wx + rr(-.35, .35), rr(-1.1, -1.8), wz + rr(-.35, .35), rr(5, 7), rr(.045, .085), 0, 1, 1, 1, rr(.6, .9), 0, 0); } }
(function () { const ed = emitDynamics; emitDynamics = function (dt) { ed(dt); if (snowOn() && !R.bgMode && (GSTATE === 'play' || GSTATE === 'explore' || GSTATE === 'drop')) snowFall(Math.min(dt || .016, .05)); };
  const ex = exitMode; exitMode = function () { const was = SNOW_FORCE; SNOW_FORCE = false; const r = ex.apply(this, arguments); if (was && !SNOW_AUTO) loadMaps(() => {}); return r; };
  const go = (fn) => { SNOW_FORCE = true; loadMaps(() => {}); fn(); };
  try { $('aWinPlay').addEventListener('click', () => { closeAdmin(); audioInit(); go(() => { OPT.duos = false; showDrop(); }); }); $('aWinDrone').addEventListener('click', () => { closeAdmin(); go(() => startExplore()); }); } catch (e) { } })();
// snow cover map: top-down depth of static geometry so interiors/under-roof surfaces stay snow-free
var COV = null;
function buildCover() { if (COV || !R.chunks || !R.chunks.length) return; try {
  const S = 1536, tex = gl.createTexture(), fb = gl.createFramebuffer(); gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, S, S, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
  gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, tex, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE);
  if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) { gl.bindFramebuffer(gl.FRAMEBUFFER, null); return; }
  const v = M4.create(), pj = M4.create(), vp = M4.create(), sv = R.vp.slice(), sc = R.cam.slice(); M4.lookAt(v, 384, 600, 384, 384, 0, 384, 0, 0, -1); M4.ortho(pj, -392, 392, -392, 392, 1, 900); M4.mul(vp, pj, v);
  R.vp.set(vp); R.cam[0] = 384; R.cam[1] = 600; R.cam[2] = 384; gl.viewport(0, 0, S, S); gl.colorMask(false, false, false, false); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.disable(gl.CULL_FACE); gl.disable(gl.BLEND); gl.clearDepth(1); gl.clear(gl.DEPTH_BUFFER_BIT);
  gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, null); gl.activeTexture(gl.TEXTURE0); gl.useProgram(P.stat.p); const u = P.stat.u; const keep = COV; COV = null; setCommon(P.stat); COV = keep; if (u.uCovPass) gl.uniform1f(u.uCovPass, 1); for (const c of R.chunks) for (const m of [c.props, c.near]) if (m) { gl.bindVertexArray(m.vao); gl.drawElements(gl.TRIANGLES, m.count, gl.UNSIGNED_INT, 0); }
  gl.colorMask(true, true, true, true); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(fb); R.vp.set(sv); R.cam[0] = sc[0]; R.cam[1] = sc[1]; R.cam[2] = sc[2]; gl.viewport(0, 0, gl.canvas.width, gl.canvas.height); gl.activeTexture(gl.TEXTURE0);
  COV = { tex, vp }; } catch (e) { console.log('cover', e); COV = null; } }
(function () { const gw = generateWorld; generateWorld = function () { const r = gw.apply(this, arguments); if (SNOW_AUTO) buildCover(); return r; };
  for (const id of ['aWinPlay', 'aWinDrone']) try { $(id).addEventListener('click', buildCover, true); } catch (e) { } })();
// overcast winter light: greyer sky/fog, softer cooler sun, brighter cold ambient
(function () { const st = setTOD; setTOD = function (t) { st(t); if (!snowOn()) return; const M = (o, c, k) => { for (let q = 0; q < 3; q++) o[q] = o[q] + (c[q] - o[q]) * k; };
  const lum = (R.sunCol[0] + R.sunCol[1] + R.sunCol[2]) / 3; M(R.sunCol, [lum * .8, lum * .86, lum * .95], .75); M(R.fog, [.7, .74, .8], .75); M(R.zen, [.58, .63, .7], .8); M(R.skyA, [.62, .66, .74], .5); M(R.gndA, [.55, .57, .62], .5); }; })();
