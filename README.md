# Ducky Royale
Battle royale by **OWKR** — Season 1 · BETA.

- `web/index.html` — the game (WebGL, single file; also playable in any browser)
- `app/` — Android wrapper (WebView, fullscreen landscape, gamepad + back-button support)
- Every push to `main` builds `DuckyRoyale.apk` and publishes it to the **latest** release.

## Source layout
- `src/shell.html` + `src/game.js` + `src/gfx_*.js` → `python3 build.py` → `web/index.html`
- `src/gfx_post.js` — post-processing (bloom, ambient occlusion, sun shafts, grade). Auto-scales: full on desktop, lite on phones, off on Low.
