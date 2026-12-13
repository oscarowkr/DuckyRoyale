// ===== BETA: gun model upgrade — bevelled bodies + rails, ejection port, muzzle device, trigger guard =====
VB.push(new Batch(4, 260)); // rounded-box batch for the first-person viewmodel
(() => {
  const DK = [.07, .07, .08], MG = [.2, .2, .22], ST = [.36, .37, .4];
  const isAcc = c => c === ACC || (c && c.rar);
  for (const id in ITEM) { const it = ITEM[id]; if (it.type !== 'gun' || !it.model || it.detailed) continue; it.detailed = true; const M = it.model;
    let rec = null, rv = 0, bar = null, bl = 0;
    for (const p of M) {
      if (p[0] === 0 && !isAcc(p[7]) && Math.min(p[4], p[5], p[6]) >= .045 && !p[8] && !p[9]) { p[0] = 4; const v = p[4] * p[5] * p[6]; if (v > rv && p[6] > .2) { rv = v; rec = p; } }
      if (p[0] === 1 && p[8] && p[5] > bl && Math.abs(p[8] - HPI) < .01) { bl = p[5]; bar = p; } }
    const add = [];
    if (rec) { const [, x, y, z, sx, sy, sz] = rec, top = y + sy / 2;
      const n = Math.max(3, Math.min(9, Math.floor(sz * .55 / .055))); for (let i = 0; i < n; i++) add.push([0, x, top + .012, z - sz * .28 + i * .055, sx * .5, .022, .028, DK]);
      add.push([0, x, top + .004, z - sz * .05, sx * .55, .008, sz * .6, MG]);
      add.push([0, x + sx / 2 + .003, y + sy * .12, z + sz * .08, .008, sy * .32, sz * .22, DK]);
      add.push([0, x + sx / 2 + .006, y + sy * .12, z + sz * .08 - sz * .13, .01, sy * .12, .02, ST]);
      add.push([0, x, y - sy / 2 - .045, z - sz * .02, .016, .014, .15, MG]); add.push([0, x, y - sy / 2 - .02, z + sz * .05, .016, .05, .014, MG]); }
    if (bar && !it.proj) { const zf = bar[3] + bar[5] / 2, r = bar[4];
      add.push([1, bar[1], bar[2], zf + .03, r * 1.55, .07, r * 1.55, DK, HPI]); add.push([1, bar[1], bar[2], zf - .05, r * 1.35, .04, r * 1.35, MG, HPI]);
      for (let k = 0; k < 3; k++) add.push([0, bar[1] + r * .72, bar[2], zf + .015 + (k - 1) * .022, .01, r * .9, .008, [.02, .02, .02]]); }
    M.push(...add); }
  for (const k in MODELS) delete MODELS[k];
})();
