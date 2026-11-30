"""Genera index.html y sw.js de la versión instalable a partir de src/ y packs.json.

Uso (desde la raíz del repositorio):  python3 tools/build.py
Solo hace falta al cambiar el código de la app (src/). Para añadir contenido basta con editar packs.json.
"""
import hashlib, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'src')


def read(*p):
    with open(os.path.join(*p), encoding='utf-8') as f:
        return f.read()


def strip(s):
    return re.sub(r"\nif \(typeof module !== 'undefined'\).*\n?", "\n", s)


HEAD = '''<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" href="icons/favicon-32.png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Hoops">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="description" content="Aprende inglés leyendo sobre la NBA.">'''

shell = read(SRC, 'shell.html')
# fuentes alojadas en el propio sitio: sin peticiones a Google y disponibles sin conexión
shell = re.sub(r'<link rel="preconnect"[^>]*>\n', '', shell)
shell = re.sub(r'<link href="https://fonts\.googleapis\.com[^>]*>\n', HEAD + '\n', shell)
css = read(SRC, 'fonts.css') + read(SRC, 'style.css')
packs = json.loads(read(ROOT, 'packs.json'))['packs']
emb = 'const EMBEDDED_PACKS = ' + json.dumps(packs, ensure_ascii=False).replace('</', '<\\/') + ';\n'
js = 'const HOOPS_PWA = true;\n' + strip(read(SRC, 'content.js')) + '\n' + strip(read(SRC, 'engine.js')) + '\n' + emb + read(SRC, 'app.js')
html = shell.replace('/*CSS*/', css).replace('/*JS*/', js)
with open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8') as f:
    f.write(html)

assets = ['./', 'index.html', 'packs.json', 'manifest.webmanifest']
assets += ['icons/' + n for n in sorted(os.listdir(os.path.join(ROOT, 'icons')))]
assets += ['fonts/' + n for n in sorted(os.listdir(os.path.join(ROOT, 'fonts'))) if n.endswith('.woff2')]
ver = hashlib.sha256(html.encode('utf-8')).hexdigest()[:10]
sw = read(SRC, 'sw.template.js').replace('__VERSION__', ver).replace('__ASSETS__', json.dumps(assets))
with open(os.path.join(ROOT, 'sw.js'), 'w', encoding='utf-8') as f:
    f.write(sw)
print('index.html', len(html), 'bytes · sw', ver, '·', len(assets), 'archivos en caché')
