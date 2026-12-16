"""Parcours tactile, clavier et souris de construction et reprise des créations."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/buildings'))
out.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'), args=['--no-sandbox'])
    for width,height in [(320,650),(960,750)]:
        phone=width==320
        p=browser.new_page(viewport={'width':width,'height':height},has_touch=phone,
            reduced_motion='reduce' if phone else 'no-preference')
        errors=[]
        p.set_default_timeout(6000)
        p.on('pageerror',lambda e: errors.append(str(e)))
        def snap(name):
            p.wait_for_timeout(300)
            assert not errors,errors
            p.screenshot(path=out/(str(width)+'-'+name+'.png'),full_page=True)
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),name
            small=p.evaluate("""[...document.querySelectorAll('button:enabled,a[href]')].filter(b=>{
                const r=b.getBoundingClientRect();return r.width && Math.min(r.width,r.height)<43.9
            }).map(el=>[el.className,el.offsetWidth,el.offsetHeight])""")
            assert not small,(name,small)
        def go(b):
            if phone:b.tap()
            else:b.press('Enter')
        def btn(name):return p.get_by_role('button',name=name,exact=True)
        def link(path):return p.locator('a[href*="/'+path+'"]').first
        p.goto(base+'ateliers/')
        p.locator('.atlas-books').wait_for()
        snap('hub')
        go(link('construire'))
        def cell(i):return p.locator('[data-slot="'+str(i)+'"]')
        def status():return p.get_by_role('status').inner_text()
        cell(0).wait_for()
        snap('empty')
        go(cell(0))
        go(btn('Fenêtres'))
        go(cell(0))
        go(btn('Toit'))
        go(cell(0))
        go(cell(0))
        assert 'Retire le toit' in status(),status()
        go(btn('Vue du dessus'))
        go(btn('Bleu'))
        go(btn('Tour ronde'))
        for i in [3,3,3,3,3]:go(cell(i))
        assert 'quatre étages' in status()
        go(btn('Cube'))
        go(btn('Jaune'))
        for i in [1,2,4,8,7,11,12,15]:go(cell(i))
        go(btn('Fenêtres'))
        for i in [1,2,12,15]:go(cell(i))
        go(btn('Violet'))
        go(btn('Toit tourné'))
        for i in [12,15]:go(cell(i))
        snap('plan')
        go(btn('Voir en 3D'))
        snap('castle')
        for i in range(4):
            go(btn('Tourner à droite'))
            snap('turn'+str(i))
        go(btn('Retirer'))
        go(cell(15))
        assert status()=='20 pièces',status()
        go(btn('Annuler'))
        go(btn('Refaire'))
        go(btn('Annuler'))
        go(btn('Tout retirer'))
        go(btn('Annuler'))
        p.reload()
        p.get_by_text('21 pièces',exact=True).wait_for()
        go(btn('Garder'))
        p.wait_for_url('**/*modele=blocks-*')
        go(link('carnet'))
        link('construire?modele=').wait_for()
        snap('book')
        go(link('construire?modele='))
        p.get_by_text('21 pièces',exact=True).wait_for()
        go(btn('Vue du dessus'))
        cell(5).click()
        go(btn('Garder'))
        go(p.get_by_text('Nouvelle construction',exact=True))
        p.get_by_text('Touche une case pour commencer !',exact=True).wait_for()
        go(link('carnet'))
        go(link('construire?modele='))
        p.get_by_text('22 pièces',exact=True).wait_for()
        assert not errors,errors
        print(width,'ok',flush=True)
        p.close()
