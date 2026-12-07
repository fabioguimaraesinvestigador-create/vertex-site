import sys, pathlib, base64
from playwright.sync_api import sync_playwright

SITE = pathlib.Path('/home/claude/vertex-site/public')
OUT = pathlib.Path(sys.argv[1]); OUT.mkdir(parents=True, exist_ok=True)

def b64(p): return 'data:image/png;base64,' + base64.b64encode(p.read_bytes()).decode()
MARK = b64(SITE / 'logo-vertex-mark.png')
WORD = b64(SITE / 'logo-vertex-wordmark.png')

WA = '<svg width="40" height="40" viewBox="0 0 24 24"><path fill="#141a28" d="M12 2C6.5 2 2 6 2 11c0 2.6 1.2 4.9 3.2 6.5L4.5 22l4.3-2.2c1 .3 2.1.4 3.2.4 5.5 0 10-4 10-9S17.5 2 12 2z"/></svg>'

CSS = """
*{margin:0;padding:0;box-sizing:border-box}
body{width:%(w)dpx;height:%(h)dpx;background:#141a28;font-family:'Inter';color:#f2ede4;position:relative;overflow:hidden}
.frame{position:absolute;inset:40px;border:1.5px solid #2c3447}
.tri{position:absolute;right:0;top:230px}
.wrap{position:absolute;left:88px;right:88px;top:%(top)dpx;bottom:%(bot)dpx;display:flex;flex-direction:column}
.logo{display:flex;align-items:center;gap:16px}
.logo img.m{height:64px}.logo img.w{height:46px}
.pg{position:absolute;right:88px;top:105px;color:#aab2c3;font-size:24px;letter-spacing:2px}
.mid{flex:1;display:flex;flex-direction:column;justify-content:center}
.lab{color:#c8a460;font-weight:600;font-size:27px;letter-spacing:8px;text-transform:uppercase;margin-bottom:34px}
h1{font-family:'Crimson Text';font-weight:600;font-size:%(hs)dpx;line-height:1.08;color:#f2ede4;max-width:860px;margin-bottom:34px}
.sub{color:#aab2c3;font-size:34px;line-height:1.5;max-width:900px}
ul{list-style:none;margin-top:6px}
li{font-size:32px;line-height:1.4;color:#f2ede4;padding:18px 0 18px 44px;border-top:1px solid #2c3447;position:relative}
li:before{content:'';position:absolute;left:4px;top:34px;width:14px;height:14px;border:2px solid #c8a460;transform:rotate(45deg)}
.note{color:#f2ede4;font-size:30px;line-height:1.45;margin-top:30px}
.btn{display:inline-flex;align-items:center;gap:22px;background:#c8a460;color:#141a28;font-weight:600;font-size:46px;padding:26px 40px;margin-top:40px;align-self:flex-start}
.site{font-size:32px;margin-top:22px}.reg{font-size:27px;color:#aab2c3;margin-top:16px}
.foot{display:flex;justify-content:space-between;align-items:center;border-top:1px solid #2c3447;padding-top:28px;color:#aab2c3;font-size:25px}
.foot .g{color:#c8a460;font-weight:600;letter-spacing:3px}
"""

TRI = '''<svg class="tri" width="320" height="330" viewBox="0 0 320 330"><g fill="none" stroke="#c8a460" stroke-opacity=".55" stroke-width="2">
<path d="M2 2 L318 2 M2 2 L170 320 L318 40"/><path d="M60 36 L170 245 L280 36"/><circle cx="262" cy="118" r="33"/></g></svg>'''

def page(w, h, body, hs=104, top=90, bot=90, pg=''):
    css = CSS % dict(w=w, h=h, top=top, bot=bot, hs=hs)
    pgh = f'<div class="pg">{pg}</div>' if pg else ''
    return f'''<html><head><meta charset="utf-8"><style>{css}</style></head><body>
<div class="frame"></div>{TRI}{pgh}
<div class="wrap"><div class="logo"><img class="m" src="{MARK}"><img class="w" src="{WORD}"></div>{body}</div></body></html>'''

def contact(): return f'''<div class="btn">{WA}(69) 99993-8050</div>
<div class="site">vertexinvestigacoes.com.br</div><div class="reg">Porto Velho e todo o estado de Rondônia</div>'''

FOOT_SWIPE = '<div class="foot"><span>@vertex.investigacoes</span><span class="g">ARRASTE →</span></div>'
FOOT_LAW = '<div class="foot"><span>@vertex.investigacoes</span><span>Lei 13.432/2017 · LGPD</span></div>'

def render(items):
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        for name, w, h, html in items:
            pg = b.new_page(viewport={'width': w, 'height': h})
            pg.set_content(html); pg.wait_for_timeout(400)
            pg.screenshot(path=str(OUT / name), type='jpeg', quality=90)
            pg.close()
        b.close()

if __name__ == '__main__':
    import importlib.util
    spec = importlib.util.spec_from_file_location('c', sys.argv[2]); c = importlib.util.module_from_spec(spec)
    c.__dict__.update(page=page, contact=contact, FOOT_SWIPE=FOOT_SWIPE, FOOT_LAW=FOOT_LAW)
    spec.loader.exec_module(c)
    render(c.ITEMS)
