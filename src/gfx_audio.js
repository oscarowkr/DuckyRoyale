// ===== BETA: sample-based sound (physically modelled guns with near/far versions, foley, footsteps) =====
var SAMP = {}, SAMP_LOADING = false;
function sampLoad() { if (SAMP_LOADING || !AC || typeof SAMP_DATA === 'undefined') return; SAMP_LOADING = true;
  for (const k in SAMP_DATA) { try { const b = atob(SAMP_DATA[k]), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
      const p = AC.decodeAudioData(u.buffer, buf => { SAMP[k] = buf; }, () => { }); if (p && p.catch) p.catch(() => { }); } catch (e) { } } }
function sampPlay(k, v, rate) { const buf = SAMP[k]; if (!buf || !AC) return false; try { const s = AC.createBufferSource(); s.buffer = buf; s.playbackRate.value = rate || (.95 + Math.random() * .1);
    const g = AC.createGain(); g.gain.value = v; s.connect(g); g.connect(OUT || MASTER); s.start(AC.currentTime + (SDEL || 0)); return true; } catch (e) { return false; } }
{ const _ai = audioInit; audioInit = function () { _ai.apply(this, arguments); sampLoad(); }; }
(() => {
  const gunS = (k, base) => { const old = SFX[base]; return v => { const d = (SDEL || 0) * 343, far = Math.min(1, Math.max(0, (d - 30) / 90));
      const a = sampPlay(k, v * 1.05 * (1 - far * .7)); if (far > .02) sampPlay(k + '_far', v * 1.6 * far, .98 + Math.random() * .04); if (!a && old) old(v); }; };
  SFX.ar = gunS('ar', 'ar'); SFX.pistol = gunS('pistol', 'pistol'); SFX.sg = gunS('sg', 'sg'); SFX.sniper = gunS('sniper', 'sniper'); SFX.cannon = gunS('cannon', 'cannon');
  { const old = SFX.boom; SFX.boom = v => { const d = (SDEL || 0) * 343; if (!sampPlay(d > 60 ? 'boom_far' : 'boom', v * 1.25, .92 + Math.random() * .12) && old) old(v); }; }
  { const old = SFX.launch; SFX.launch = v => { if (!sampPlay('launch', v * .9) && old) old(v); }; }
  for (const k of ['magout', 'magin', 'rack', 'shellin', 'pumpr', 'boltup', 'rocketin', 'reload', 'chest', 'glass', 'splash', 'hit', 'jump']) { const old = SFX[k]; SFX[k] = v => { if (!sampPlay(k, v * (k === 'hit' ? .7 : .85)) && old) old(v); }; }
  for (const k of ['stepg', 'stepn']) { const old = SFX[k]; SFX[k] = v => { if (!sampPlay(k + ((Math.random() * 3) | 0), v * .9, .9 + Math.random() * .2) && old) old(v); }; }
})();
