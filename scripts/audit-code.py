"""Parcours tactile, clavier et souris des programmes et reprise des créations."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/gardens'))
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
        p.evaluate("v=>localStorage.setItem('bidule.voice',v)",'off' if phone else 'on')
        p.evaluate("()=>{window.lines=[];speechSynthesis.speak=u=>lines.push(u.text)}")
        go(link('programmer'))
        btn('Indice').wait_for()
        snap('start')
        arrows=['À gauche','En haut','En bas','À droite']
        def add(d):
            go(btn(arrows[d%4]))
            if d>=4:go(btn('×2'))
        def status():return p.get_by_role('status').inner_text()
        btn('Indice').click()
        assert 'À droite' in status()
        add(4)
        go(btn('Un pas'))
        assert '1/2' in status()
        go(btn('Un pas'))
        assert 'sort du jardin' in status()
        snap('error')
        go(p.locator('.code-strip button').first)
        add(7)
        go(btn('▶ Jouer'))
        go(btn('Ⅱ Pause'))
        go(btn('Un pas'))
        assert '1/2' in status()
        go(btn('▶ Suite'))
        p.get_by_text('Bravo ! Le panier est rempli !',exact=True).wait_for()
        snap('success1')
        assert bool(p.evaluate('window.lines.length'))==(not phone)
        for level,code in enumerate([[7,5],[0,1,4,0,2],[6,7,5,7,6],[5,0,2,4,0,2,5],[4,5,7,7,2,1,4]],start=2):
            go(p.get_by_text('Jardin suivant →',exact=True))
            p.get_by_text('Jardin '+str(level)+'/6',exact=True).wait_for()
            if level==2:
                add(3)
                add(1)
                go(btn('Un pas'))
                go(btn('Un pas'))
                assert 'mare' in status()
                go(btn('Retirer'))
                go(btn('Retirer'))
            for d in code:add(d)
            snap('level'+str(level))
            for i in range(len(code)+sum(d>=4 for d in code)):go(btn('Un pas'))
            assert 'Bravo' in status(),(level,status())
        snap('finish')
        go(link('carnet'))
        link('programmer?jardin=6').wait_for()
        snap('book')
        go(link('programmer?jardin=6'))
        p.locator('.code-strip button').first.wait_for()
        assert p.locator('.code-strip button').count()==7
        assert not errors,errors
        print(width,'ok',flush=True)
        p.close()
