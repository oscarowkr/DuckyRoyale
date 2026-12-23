// ===== Ducky Royale site. OWKR =====
// WHEN A DOWNLOAD IS READY: paste its link between the quotes. The button goes live by itself.
const LINKS = { Android: '', Windows: '', Browser: '' };
{
const $ = i => document.getElementById(i), A = 'a/', small = matchMedia('(max-width:820px)').matches, cl = (x, a, b) => x < a ? a : x > b ? b : x;
const fig = (src, n, c) => `<figure${c ? ` style="--c:${c}"` : ''}><img src="${A}${src}.webp" loading="lazy" decoding="async" alt=""><figcaption>${n}</figcaption></figure>`;
$('places').innerHTML = [['colossal', 'Colossal Castle'], ['sunbelt', 'Sunbelt Strip'], ['kamo', 'Kamo Quarter'], ['windmill', 'Windmill Meadows'], ['hangry', 'Hangry Hotel'], ['tropical', 'Tropical Tides'], ['guzzler', 'Guzzler Gulch'], ['gondola', 'Gondola Gorge'], ['ammo', 'Ammo Assembly'], ['corny', 'Corny Croft'], ['big', 'Big Red Bridge']].map(p => fig((small ? 'q_' : 'p_') + p[0], p[1])).join('');
$('skins').innerHTML = [[16, 'Ribby', '#06240f'], [17, 'Gus Guzzler', '#2d1003'], [23, 'Oscar', '#04261f'], [18, 'Rusty', '#2d0805'], [19, 'Akari', '#2b0b35'], [20, 'Otto', '#1a0a33'], [21, 'Owl Duck', '#2b1a04'], [22, 'Sir Colossus', '#041b34']].map(s => fig((small ? 't' : 's') + s[0], s[1], s[2])).join('');
$('guns').innerHTML = [['rapid', 'Rapid Rifle'], ['lightning', 'Lightning Shotgun'], ['ranger', 'Ranger Rifle'], ['drum', 'Drum Shotgun'], ['dual', 'Dual Pistols'], ['revolver', 'Revolver'], ['micro', 'Micro SMG'], ['autosniper', 'Auto Sniper']].map(g => fig('g_' + g[0], g[1])).join('');
$('snacks').innerHTML = [['toast', 'Duck Toast'], ['egg', 'Sunny Skillet'], ['float', 'Ducky Float'], ['tea', 'Kamo Tea']].map(g => fig('h_' + g[0], g[1])).join('');
$('trk').innerHTML = ['Sundown Speedway', 'Lantern Drift', 'Daybreak Dash'].map((t, i) => fig('r' + i, t, 'rgba(6,50,64,.92)')).join('');
$('dl').innerHTML = Object.entries(LINKS).map(([n, u]) => u ? `<a href="${u}">${n}</a>` : `<div>${n}</div>`).join(''); if (Object.values(LINKS).some(Boolean)) document.querySelector('#download h2').textContent = 'Drop in';

// trailer: phones get a lighter copy, and nothing loads until you press play
$('play').onclick = () => { const f = $('film'); f.src = A + (small ? 'trailer_s.mp4' : 'trailer.mp4'); f.controls = true; $('vid').classList.add('on'); const p = f.play(); if (p) p.catch(() => { }); };
new IntersectionObserver(E => { const f = $('film'); if (!E[0].isIntersecting && !f.paused && !document.fullscreenElement) f.pause(); }).observe($('vid'));

// ---------- Barry: the longer you hold, the higher he goes ----------
let AC = null; const BUF = {}, load = n => BUF[n] = BUF[n] || fetch('s/' + n + '.mp3').then(r => r.arrayBuffer()).then(b => AC.decodeAudioData(b)), snd = (n, v, rate) => { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state !== 'running') AC.resume(); load(n).then(b => { const s = AC.createBufferSource(), g = AC.createGain(); s.buffer = b; s.playbackRate.value = rate || 1; g.gain.value = v; s.connect(g); g.connect(AC.destination); s.start(); }).catch(() => { delete BUF[n]; }); } catch (e) { } }, buzz = n => { try { navigator.vibrate && navigator.vibrate(n); } catch (e) { } };
const S = $('barry'), J = $('jump'), Y = $('by'), im = Y.firstElementChild, sky = $('sky'), sea = S.querySelector('.sea.f'), M = $('mt'); let ch = 0, hold = false, air = false, h = 0, v = 0, top = 0, best = 0, last = 0, raf = 0, wob = 0, wv = 0, H = 700;
const tick = t => { const dt = cl((t - last) / 1000, .001, .033); last = t; if (hold) ch = Math.min(1, ch + dt / 1.3);
  if (air) { v -= 26 * dt; h += v * dt; if (h > top) { top = h; M.textContent = Math.round(top) + ' m'; } if (h <= 0) { h = 0; air = false; wv = 9; snd('bboing2', .5, .8); buzz(35); if (Math.round(top) > best) best = Math.round(top); M.textContent = Math.round(top) + ' m' + (best > Math.round(top) ? ', best ' + best : ''); } }
  wv += (-wob * 190 - wv * 9) * dt; wob += wv * dt; const sq = air ? cl(-v * .006, -.12, .12) : -ch * .34 + wob * .5;
  Y.style.transform = `translate3d(0,${-Math.min(h * 9, H * .2) + (hold ? Math.sin(t * .05) * ch * 3 : 0)}px,0) rotate(${air ? cl(v * .5, -14, 10) : 0}deg)`; im.style.transform = `scale(${1 - sq * .7},${1 + sq})`; sky.style.transform = sea.style.transform = `translate3d(0,${h * 26}px,0)`; J.style.setProperty('--c', ch);
  raf = hold || air || Math.abs(wob) + Math.abs(wv) > .01 ? requestAnimationFrame(tick) : 0; };
const run = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
const down = () => { if (air || hold) return; H = S.clientHeight; hold = true; ch = 0; snd('bcharge', .5); run(); }, up = () => { if (!hold) return; hold = false; v = 9 + ch * 27; ch = 0; top = 0; air = true; M.classList.add('n'); snd('bhappy', .6); buzz(40); run(); };
J.addEventListener('pointerdown', e => { if (e.button) return; e.preventDefault(); try { J.setPointerCapture(e.pointerId); } catch (x) { } down(); }); for (const t of ['pointerup', 'pointercancel', 'lostpointercapture', 'keyup', 'blur']) J.addEventListener(t, up); J.addEventListener('contextmenu', e => e.preventDefault()); J.addEventListener('keydown', e => { if ((e.code === 'Space' || e.code === 'Enter') && !e.repeat) { e.preventDefault(); down(); } });
}
