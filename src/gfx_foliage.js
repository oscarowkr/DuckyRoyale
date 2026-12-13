// ===== BETA foliage pass: small/large bushes, shrub clusters, reeds, flowering shrubs (own RNG, runs after scatter) =====
function fBush(x, z, col, s, kind) { const g = GEON(x, z), y = getH(x, z); if (y < .45) return; g.mat = 4;
  if (kind === 'small') { g.lump(x, y + .25 * s, z, s * .55, .42 * s, s * .55, shade(col, .62), .32, rnd() * 50, .3); leafy(x, y + .32 * s, z, s * .72, .5 * s, s * .72, col, 6, x * .31 + z, false, .4); }
  else if (kind === 'large') { const n = 3 + (rnd() * 3 | 0); for (let i = 0; i < n; i++) { const a = rnd() * 6.283, r = s * rr(.3, .9), bx = x + Math.cos(a) * r, bz = z + Math.sin(a) * r, by = getH(bx, bz), bs = s * rr(.7, 1.05), c = shade(col, rr(.86, 1.14));
      g.lump(bx, by + .55 * bs, bz, bs * .85, .75 * bs, bs * .85, shade(c, .6), .36, rnd() * 50, .35); leafy(bx, by + .7 * bs, bz, bs * 1.05, .85 * bs, bs * 1.05, c, 9, bx * .37 + bz, false, .42); } }
  else if (kind === 'flower') { g.lump(x, y + .4 * s, z, s * .75, .6 * s, s * .75, shade(col, .6), .32, rnd() * 50, .3); leafy(x, y + .45 * s, z, s * .95, .7 * s, s * .95, col, 8, x * .29 + z, false, .4); g.mat = 0; const fc = pick([[1, .45, .6], [1, .9, .35], [.95, .95, 1], [.75, .5, 1], [1, .55, .3]]);
    for (let i = 0; i < 14; i++) { const a = rnd() * 6.283, e = rr(.2, 1.3), r = s * .85 * Math.cos(e * .7); g.blob(x + Math.cos(a) * r, y + .45 * s + Math.sin(e) * .55 * s, z + Math.sin(a) * r, .1, .08, .1, fc, 0, 0); } }
  else if (kind === 'reed') { g.mat = 0; for (let i = 0; i < 16; i++) { const fx = x + rr(-1.2, 1.2), fz = z + rr(-1.2, 1.2), fy = getH(fx, fz), h = rr(1.1, 1.9), lx = rr(-.2, .2); g.beam(fx, fy - .2, fz, fx + lx, fy + h, fz + rr(-.15, .15), .05, .05, pick([[.42, .56, .24], [.5, .6, .28], [.62, .62, .32]]), .3); if (rnd() < .35) g.beam(fx + lx * .8, fy + h * .78, fz, fx + lx, fy + h * .95, fz, .09, .09, [.42, .26, .14], .2); } }
  else if (kind === 'conifer') { g.mat = 8; for (let i = 0; i < 3; i++) { const t = i / 3; leafy(x, y + (.35 + t * .7) * s, z, s * (.85 - t * .3), .45 * s, s * (.85 - t * .3), shade(col, .85 + t * .25), 5, x + z + i * 7, true, .5); } g.cyl(x, y + .1 * s, z, .55 * s, 0, 1.6 * s, 7, shade(col, .7), .2); }
  g.mat = 0; }
var FOLI_N = 0;
function foliagePass() {
  const R0 = rnd; rnd = mulberry(9137 + (typeof MATCH_SEED !== 'undefined' ? MATCH_SEED | 0 : 0)); const st = 4.3;
  try { for (let gx = 8; gx < WS - 8; gx += st) for (let gz = 8; gz < WS - 8; gz += st) { const x = gx + rr(-2.4, 2.4), z = gz + rr(-2.4, 2.4), h = getH(x, z), r = rnd();
      if (h < .5 || h > 80) continue; if (typeof CITY !== 'undefined' && Math.hypot(x - CITY.x, z - CITY.z) < 52) continue; if (roadDist(x, z) < 5 || (typeof trackDist === 'function' && trackDist(x, z) < 8)) continue; if (!footClear(x, z, 2.2) || slopeAt(x, z) > 1.0) continue;
      const b = biomeAt(x, z), cl = fbm(x / 40 + 7, z / 40 + 3, 2);
      const nearW = h < 2.5 && (LAKES.some(l => Math.hypot(x - l[0], z - l[1]) - l[2] < 6) || RIVERS.some(rv => polyDist(x, z, rv) < 9));
      if (nearW && b !== 'snow' && b !== 'beach') { if (r < .28) { fBush(x, z, null, 1, 'reed'); FOLI_N++; } continue; }
      let p = b === 'forest' ? .4 : b === 'autumn' ? .34 : b === 'sakura' ? .28 : b === 'snow' ? .14 : b === 'dry' ? .1 : b === 'beach' ? .02 : b === 'coast' ? .14 : (cl > .5 ? .3 : .13); p *= 1.4; if (r > p) continue;
      const q = rnd(); let col = b === 'autumn' ? pick([[.86, .42, .12], [.95, .66, .16], [.72, .26, .1], [.5, .58, .2]]) : b === 'sakura' ? pick([[.98, .7, .82], [.34, .56, .24]]) : b === 'snow' ? [.2, .36, .28] : b === 'dry' ? pick([[.5, .54, .26], [.6, .56, .3]]) : pick([[.26, .52, .2], [.32, .6, .22], [.22, .46, .2], [.4, .62, .24]]);
      if (b === 'snow') fBush(x, z, col, rr(.7, 1.2), 'conifer');
      else if (q < .5) fBush(x, z, col, rr(.75, 1.15), 'small');
      else if (q < .82) fBush(x, z, col, rr(1.5, 2.4), 'large');
      else if (b !== 'dry') fBush(x, z, col, rr(1.0, 1.4), 'flower');
      else fBush(x, z, col, rr(.6, 1), 'small');
      FOLI_N++; } } catch (e) { console.log('foliage', e); }
  rnd = R0; }
(function () { const sn = scatterNature; scatterNature = function () { sn(); foliagePass(); }; })();
