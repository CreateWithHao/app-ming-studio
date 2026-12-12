"""Bundle the mobile studio and its licensed assets into one offline HTML file."""

import base64
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def embedded(path, mime):
    encoded = base64.b64encode((ROOT / path).read_bytes()).decode('ascii')
    return f'data:{mime};base64,{encoded}'


def build():
    page = (ROOT / 'index.html').read_text()
    style = (ROOT / 'style.css').read_text()
    style = re.sub(r'url\((fonts/[^)]+\.(?:ttf|woff2))\)',
                   lambda m: 'url(' + embedded(m[1], 'font/woff2' if m[1].endswith('.woff2') else 'font/ttf') + ')', style)
    style = style.replace('url(fonts/mingjian.svg)', 'url(' + embedded('fonts/mingjian.svg', 'image/svg+xml') + ')')
    page = re.sub(r'<link rel="stylesheet" href="style\.css(?:\?[^"]*)?" />',
                  lambda _: f'<style>{style}</style>', page)
    scripts = []
    script_tag = r'<script defer src="([^"]+)"></script>'
    for src in re.findall(script_tag, page):
        name = src.partition('?')[0]
        script = (ROOT / name).read_text()
        if name == 'photos.js':
            script = re.sub(r"""(['"])(photos/[a-z0-9_-]+\.webp)\1""",
                            lambda m: '"' + embedded(m[2], 'image/webp') + '"', script)
        scripts.append('<script>' + script + '</script>')
    page = re.sub(r'[ \t]*' + script_tag + r'\n?', '', page)
    notices = '\n'.join((ROOT / path).read_text() for path in (
        'CMUdict-LICENSE.txt', 'fonts/DM-Sans-OFL.txt', 'fonts/Instrument-OFL.txt', 'fonts/Ming-Text-OFL.txt'))
    scripts.append('<script type="text/plain" id="licenses">' + notices + '</script>')
    (ROOT / 'Ming-Studio.html').write_text(page.replace('</body>', '\n'.join(scripts) + '</body>'))


if __name__ == '__main__':
    build()
