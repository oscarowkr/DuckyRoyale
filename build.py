# Builds web/index.html from src/shell.html + src/*.js (game.js first, then any gfx_*.js upgrades)
import glob, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
sh = open('src/shell.html').read()
parts = ['src/game.js'] + sorted(glob.glob('src/gfx_*.js'))
js = '\n'.join(open(p).read() for p in parts)
open('web/index.html', 'w').write(sh.replace('/*__JS__*/', js))
print('built', len(js))
