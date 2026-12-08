#!/usr/bin/env python3
"""Recompila Emanú desde el código fuente.

Uso (desde la raíz del repositorio):
    python3 tools/build.py

Qué hace:
  1. Inserta src/emanu-script.js dentro de src/emanu-template.html.
  2. Incrusta las fuentes de src/fonts para que funcione sin internet.
  3. Escribe www/index.html (la app web / Android / Hostinger).
  4. Actualiza la lista de archivos del modo sin conexión (www/sw.js).

Después:
  - Probar en la computadora: abrir www/index.html con doble clic.
  - Android: hacer push a master; GitHub compila el APK y lo publica en Releases.
  - Hostinger: subir el contenido de www/ a la carpeta del dominio.
"""
import base64, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, WWW = os.path.join(ROOT, 'src'), os.path.join(ROOT, 'www')

tpl = open(os.path.join(SRC, 'emanu-template.html'), encoding='utf-8').read()
script = open(os.path.join(SRC, 'emanu-script.js'), encoding='utf-8').read()
i = tpl.index('<script>\n') + len('<script>\n'); j = tpl.rindex('</script>')
html = tpl[:i] + script + '\n' + tpl[j:]

html = re.sub(r'<link rel="preconnect"[^>]*>\s*<link href="https://fonts.googleapis.com[^>]*>', '', html)
html = html.replace('<title>Emanú · Evaluación inicial</title>', '''<title>Emanú</title>
<meta name="theme-color" content="#bfead3">
<meta name="description" content="Emanú: evaluación y programa diario de lectura y concentración para niños.">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icons/icon-192.png">
<link rel="apple-touch-icon" href="icons/apple-180.png">''', 1)
fonts = [('Baloo 2', 'baloo-2', [600, 800]), ('Nunito', 'nunito', [500, 700, 800])]
ff = ''
for fam, d, wts in fonts:
    for wt in wts:
        data = base64.b64encode(open(os.path.join(SRC, 'fonts', f'{d}-latin-{wt}-normal.woff2'), 'rb').read()).decode()
        ff += f"@font-face{{font-family:'{fam}';font-weight:{wt};font-style:normal;font-display:swap;src:url(data:font/woff2;base64,{data}) format('woff2')}}\n"
html = html.replace('<style>', '<style>\n' + ff, 1)
k = html.rfind('</body>')
html = html[:k] + """<script>
if('serviceWorker' in navigator && location.protocol==='https:' && !window.Capacitor){window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))}
</script>
</body>""" + html[k + 7:]
open(os.path.join(WWW, 'index.html'), 'w', encoding='utf-8').write(html)

sw_path = os.path.join(WWW, 'sw.js'); sw = open(sw_path, encoding='utf-8').read()
v = int(re.search(r"emanu-v(\d+)", sw).group(1)) + 1
files = sorted('./' + os.path.relpath(os.path.join(r, f), WWW).replace(os.sep, '/')
               for r, _, fs in os.walk(WWW) for f in fs if f not in ('sw.js', '.htaccess'))
files = ['./' if f == './index.html' else f for f in files]
sw = re.sub(r"const V='[^']+';const PRE=\[.*?\];", lambda m: f"const V='emanu-v{v}';const PRE=" + json.dumps(files) + ";", sw, flags=re.S)
open(sw_path, 'w', encoding='utf-8').write(sw)
print(f'Listo: www/index.html y sw.js (versión {v}, {len(files)} archivos)')
