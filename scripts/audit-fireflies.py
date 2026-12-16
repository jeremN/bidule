"""Parcours tactile, clavier et souris des lucioles et reprise des créations."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/fireflies'))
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
            small=p.evaluate("""[...document.querySelectorAll('button,a[href]')].filter(b=>{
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
        go(link('lucioles'))
        cells=p.locator('.fly-board button')
        def lit():return cells.evaluate_all("bs=>bs.flatMap((b,i)=>b.ariaPressed==='true'?[i]:[])")
        def status():return p.get_by_role('status').inner_text()
        def find():
            return next(i for i,s in enumerate(cells.evaluate_all("bs=>bs.map(b=>b.ariaLabel)")) if s in status())
        def check_hint(target,n):
            go(btn('Indice'))
            actual=cells.evaluate_all("bs=>bs.flatMap((b,i)=>b.dataset.lit==='true'?[i]:[])")
            assert actual==[i for i in range(n*n) if i//n==target//n or i%n==target%n]
        for n in [2,3,4]:
            p.get_by_text('Trouve la case',exact=False).wait_for()
            target=find()
            go(cells.nth(target//n*n+(target+1)%n))
            assert 'Bonne ligne' in status(),status()
            check_hint(target,n)
            snap('hint'+str(n))
            go(cells.nth(target))
            for _ in range(n-1):go(cells.nth(find()))
            assert 'Bravo' in status()
            old=lit()
            go(btn('Rejouer'))
            assert lit()==[]
            for _ in range(n):go(cells.nth(find()))
            assert lit()!=old
            if n<4:go(btn('Plus grand →'))
        go(btn('Mémoire'))
        for n in [4,3,2]:
            go(btn(f'{n} × {n}'))
            btn('Cacher').wait_for()
            old=lit()
            assert len(old)==n
            snap('look'+str(n))
            go(btn('Cacher'))
            assert lit()==[]
            go(cells.nth(next(i for i in range(n*n) if i not in old)))
            assert 'Essaie' in status()
            go(cells.nth(old[-1]))
            go(btn('Revoir'))
            assert lit()==old
            go(btn('Cacher'))
            assert lit()==[old[-1]]
            go(btn('Indice'))
            for i in old[:-1]:go(cells.nth(i))
            assert 'Bravo' in status()
        go(btn('Libre'))
        for n in [2,3,4]:
            go(btn(f'{n} × {n}'))
            for i in [0,1,1,n*n-1]:go(cells.nth(i))
            assert lit()==[0,n*n-1]
            go(btn('Défier un proche'))
            go(btn('Cacher'))
            for i in [0,n*n-1]:go(cells.nth(i))
            assert 'Bravo' in status()
            go(btn('Modifier'))
            snap('custom'+str(n))
        assert bool(p.evaluate('window.lines.length'))==(not phone)
        if not phone:btn('Réécouter').click()
        go(link('carnet'))
        link('lucioles?taille=3').wait_for()
        snap('book')
        go(link('lucioles?taille=3'))
        btn('Défier un proche').wait_for()
        assert lit()==[0,8]
        assert not errors,errors
        print(width,'ok',flush=True)
        p.close()
