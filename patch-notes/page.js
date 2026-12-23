// draws whichever update you are reading from notes.js. OWKR
{
const im = (s, a) => `<img src="${s}" loading="lazy" decoding="async" alt="${a || ''}">`, h3 = b => b.title ? `<h3>${b.title}</h3>` : '';
const FACES = ['Ribby', 'Gus Guzzler', 'Oscar', 'Rusty', 'Akari', 'Otto', 'Owl Duck', 'Sir Colossus'], TYPES = ['Wrap', 'Glider', 'Emote', 'Anthem', 'Pickaxe', 'Stance', 'Boost', 'Contrail', 'Style'];
const K = {
  compare: b => `<div class="cmps">${b.items.map(t => `<figure class="cmp"><div class="bx"><img src="a/c_${t[0]}_n.webp" loading="lazy" decoding="async" width="1100" height="688" alt="${t[1]} now"><img class="old" src="a/c_${t[0]}_b.webp" loading="lazy" decoding="async" width="1100" height="688" alt="${t[1]} in the beta"><span>Beta</span><span>Now</span><u></u><input type="range" min="0" max="100" value="50" step=".5" aria-label="${t[1]}: slide between the beta and now"></div><figcaption><b>${t[1]}</b>${t[2]}</figcaption></figure>`).join('')}</div>`,
  map: b => `<div class="mp"><img src="${b.img}" srcset="${b.small} 1300w,${b.img} 2000w" sizes="(max-width:699px) 112vw,1000px" width="2000" height="2000" loading="lazy" decoding="async" alt="${b.alt}"></div>`,
  art: b => `<div class="art"><picture><source media="(max-width:699px)" srcset="${b.tall}"><img src="${b.img}" loading="lazy" decoding="async" alt="${b.alt}"></picture></div>`,
  tiles: b => `<div class="tiles">${b.items.map(t => `<figure>${im(t[0])}<figcaption><b>${t[1]}</b>${t[2]}</figcaption></figure>`).join('')}</div>`,
  cards: b => `${h3(b)}<div class="cards">${b.items.map(t => `<figure>${im(t[0], t[1])}<figcaption><b>${t[1]}</b>${t[2]}</figcaption></figure>`).join('')}</div>`,
  photo: b => `<figure class="photo">${im(b.img)}<figcaption><b>${b.title}</b>${b.text}</figcaption></figure>`,
  split: b => `<div class="split${b.cut ? ' cut' : ''}">${im(b.img)}<div><h3>${b.title}</h3><p>${b.text}</p></div></div>`,
  versus: b => `<div class="versus">${[b.a, b.b].map((t, i) => `<div class="${i ? 'mad' : ''}">${im(t[0])}<h3>${t[1]}</h3><p>${t[2]}</p></div>`).join('')}</div>`,
  stats: b => `<div class="guns">${b.items.map(t => `<div>${im(t[0])}<h3>${t[1]}</h3><p>${t[2]}</p>${b.names.map((n, i) => `<dl><dt>${n}</dt><dd><i style="--w:${(i ? t[4] : t[5] ? t[3] * 9 / 2 : t[3]) / b.max[i] * 100}%"></i></dd><dd>${i ? t[4] : t[5] || t[3]}</dd></dl>`).join('')}</div>`).join('')}</div><p class="nt">${b.note}</p>`,
  snacks: b => `<div class="snk">${b.items.map(t => `<div>${im(t[0])}<b class="n">${t[2]}</b><span>${t[3]} in ${t[4]}</span><h3>${t[1]}</h3></div>`).join('')}</div>`,
  pass: b => `<div class="pp">${b.items.map((t, n) => `<article style="--c:${t[1]}"><img src="../a/b${n}.webp" loading="lazy" decoding="async" alt="${t[0]}"><div><h3>${t[0]}</h3><p>Tiers ${n * 10 + 1} to ${n * 10 + 10}</p><dl>${t[2].split(',').map((q, i) => `<div><dt>${TYPES[i]}</dt><dd>${q}</dd></div>`).join('')}</dl></div></article>`).join('')}</div>`,
  boosts: b => `${h3(b)}<p class="ct">${b.text}</p><div class="bst">${b.items.map(t => `<div>${im('a/b_' + t[0] + '.webp')}<b>${t[1]}</b><span>${t[2]}</span></div>`).join('')}</div>`,
  bars: b => `${h3(b)}<div class="xp">${b.items.map(t => `<div><i style="--w:${Math.max(2, t[1] / b.items[0][1] * 100)}%"></i><span>${t[0]}</span><b>${t[1].toLocaleString('en-GB')}</b></div>`).join('')}</div><p class="nt">${b.note}</p>`,
  shots: b => `<div class="shots${b.wide ? ' w' : ''}">${b.items.map(t => `<figure>${im(t[0], t[1])}<figcaption>${t[1]}</figcaption></figure>`).join('')}</div>`,
  list: b => `<div class="lst${b.out ? ' out' : ''}">${h3(b)}<ul>${b.items.map(t => `<li>${t}</li>`).join('')}</ul>${b.note ? `<p>${b.note}</p>` : ''}</div>`
};
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-'), root = document.getElementById('pn');
const draw = () => { const want = location.hash.slice(1).split('/'), U = UPDATES.find(u => u.id === want[0]) || UPDATES[0], rest = UPDATES.filter(u => u !== U); if (root.dataset.u !== U.id) { root.dataset.u = U.id; document.title = `${U.tag} patch notes | Ducky Royale`;
    root.innerHTML = `<header class="top"><img class="bgi" src="${U.hero}" fetchpriority="high" alt=""><div>${U.logo ? `<img class="lg" src="${U.logo}" alt="${U.tag}, ${U.name}">` : ''}<h1>${U.tag}<br>patch notes</h1><p>${U.intro}</p></div></header>
<div class="jump" role="navigation" aria-label="Sections">${U.parts.map(p => `<a href="#${U.id}/${slug(p.nav)}">${p.nav}</a>`).join('')}</div>
${U.parts.map(p => `<section class="pt hill${p.dark ? ' dk' : ''}" id="${U.id}/${slug(p.nav)}" style="background:${p.bg}"><h2>${p.title}</h2>${p.sub ? `<p class="ct sub">${p.sub}</p>` : ''}${p.blocks.map(b => K[b.k](b)).join('')}</section>`).join('')}
<section class="pt hill dk end" style="background:#ffcb1f">${rest.length ? `<h2>More updates</h2><div class="cards">${rest.map(u => `<a href="#${u.id}"><figure>${im(u.hero)}<figcaption><b>${u.tag}</b>${u.name}</figcaption></figure></a>`).join('')}</div>` : '<h2>That is everything</h2><p class="ct sub">The next update lands right here.</p><a class="btn" href="../">Back to the game</a>'}</section>`;
    const chips = [...root.querySelectorAll('.jump a')], see = new IntersectionObserver(E => E.forEach(e => { if (!e.isIntersecting) return; const c = chips.find(a => a.hash === '#' + e.target.id); chips.forEach(a => a.classList.toggle('on', a === c)); if (c) c.parentNode.scrollTo({ left: c.offsetLeft - c.parentNode.clientWidth / 2 + c.offsetWidth / 2, behavior: 'smooth' }); }), { rootMargin: '-30% 0px -65% 0px' }); root.querySelectorAll('.pt[id]').forEach(s => see.observe(s)); if (!want[1]) scrollTo(0, 0); }
  if (want[1]) { const t = document.getElementById(want.join('/')); if (t) t.scrollIntoView(); } };
root.addEventListener('input', e => { if (e.target.type === 'range') e.target.parentNode.style.setProperty('--x', e.target.value + '%'); });
addEventListener('hashchange', draw); draw();
}
