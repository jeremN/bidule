"""Contrôle les cinq menus et génère une planche des illustrations à leur taille mobile."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

base = os.environ.get('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
report = Path(os.environ.get('BIDULE_REPORT','/tmp/bidule-audit'))
report.mkdir(exist_ok=True, parents=True)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'), args=['--no-sandbox'])
    p = browser.new_page(viewport={'width':320,'height':640},has_touch=True)
    p.set_default_timeout(12000)
    errors = []
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.route('https://**', lambda r:r.abort() if not r.request.url.startswith(base) else r.continue_())
    cards = {}
    pictures = {}
    for section in ['apprendre','moyenne','grande','jouer','anglais']:
        assert p.goto(base+section+'/').ok
        p.locator('.library a').first.wait_for()
        p.evaluate('document.fonts.ready.then(()=>true)')
        assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
        entries = p.locator('.library a').evaluate_all("""links=>links.map(a=>{
          const art=a.querySelector('.art'), rect=a.getBoundingClientRect()
          return [a.id, art.innerHTML, a.outerHTML, Math.min(rect.height,rect.width),art.querySelectorAll('svg').length]
        })""")
        print(section,len(entries),flush=True)
        for key,picture,markup,size,svg in entries:
            assert key not in cards and size>=44 and svg, key
            assert picture not in pictures, (key,pictures.get(picture))
            cards[key]=markup
            pictures[picture]=key
    # Une copie statique à part laisse les menus de l’application intacts.
    sheet = browser.new_page(viewport={'width':980,'height':800})
    sheet.set_content('<meta charset="utf-8"><main class="hub activity"><div class="library doors"></div></main>')
    for style in p.locator('link[rel=stylesheet]').evaluate_all('links=>links.map(l=>l.href)'):
        sheet.add_style_tag(url=style)
    sheet.add_style_tag(content='.hub.activity{max-width:none;padding:8px}.activity .library{grid-template-columns:repeat(6,1fr);gap:12px}.library .world-title{display:none}')
    sheet.locator('.library').evaluate('(el,cards)=>el.innerHTML=cards', ''.join(cards.values()))
    sheet.evaluate('document.fonts.ready.then(()=>true)')
    sheet.screenshot(path=report/'cartes.png',full_page=True)
    print(len(cards),'illustrations distinctes',flush=True)
    assert not errors,errors
    browser.close()
