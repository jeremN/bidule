"""Création, modification, archivage et reprise de récits inventés."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/tales'))
out.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'), args=['--no-sandbox'])
    for width in [320,960]:
        mobile=width==320
        p=browser.new_page(viewport={'width':width,'height':650 if mobile else 750},
            has_touch=True,reduced_motion='reduce' if mobile else 'no-preference')
        errors=[]
        p.set_default_timeout(7000)
        p.route('https://fonts.**',lambda route:route.abort())
        p.on('pageerror',lambda e: errors.append(str(e)))
        p.on('console',lambda m:errors.append(m.text[:180]) if m.type=='error' and 'net::' not in m.text else None)
        p.add_init_script("window.lines=[];speechSynthesis.speak=line=>{lines.push(line);line.onstart?.()}")
        p.goto(base+'lire/')
        if not mobile:p.evaluate("localStorage.setItem('bidule.voice','off')")
        def hit(el):
            el.tap() if mobile else el.press('Enter')
        def snap(name):
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"),name
            assert p.locator('.reader button').evaluate_all("bs=>bs.every(b=>b.offsetWidth>=44&&b.offsetHeight>=44)"),name
            p.screenshot(path=out/(str(width)+name+'.png'),full_page=True)
        options=p.locator('.tale-options button')
        cards=p.locator('.my-tales a')
        def choose(i):
            hit(options.nth(i))
        for i in range(3):
            p.goto(base+'lire/')
            hit(p.locator('.invent-link'))
            options.first.wait_for()
            if mobile:
                hit(p.get_by_text('Écouter les choix',exact=False))
                assert 'Moka' in p.evaluate("lines.at(-1).text")
            else:
                assert not p.get_by_text('Écouter les choix',exact=False).count()
            if i==0:
                choose(2)
                hit(p.locator('.tale-strip button'))
            for step in range(4):
                p.locator('.tale-strip span[aria-current]').get_by_text(str(step+1),exact=True).wait_for()
                if not i:snap('choice'+str(step))
                choose(i)
            for page in range(4):
                p.get_by_text(f'{page+1} / 4',exact=True).wait_for()
                if page==1:
                    p.reload()
                    p.get_by_text('2 / 4',exact=True).wait_for()
                if mobile:p.locator('.spoken').wait_for()
                snap(str(i)+'p'+str(page))
                if page<3:hit(p.locator('.forward'))
            assert p.locator('.story-end a').last.get_attribute('href').rstrip('/').endswith(['/foret','/mer','/montagne'][i])
        hit(p.get_by_text('Changer la fin ↻'))
        choose(1)
        p.get_by_text('1 / 4',exact=True).wait_for()
        assert p.evaluate("localStorage.getItem('bidule.tales')")=='t2221,t2222,t1111,t0000'
        for page in ['lire','carnet']:
            p.goto(base+page+'/')
            cards.first.wait_for()
            assert cards.count()==4
            snap(page)
        hit(cards.first)
        p.get_by_text('1 / 4',exact=True).wait_for()
        assert 't2221' in p.url
        p.goto(base+'inventer/?livre=t6666')
        options.first.wait_for()
        p.evaluate("()=>{Storage.prototype.setItem=()=>{throw Error('disabled')}}")
        for i in [1,2,1,1]:choose(i)
        p.locator('.tale-warning').wait_for()
        hit(p.locator('.forward'))
        p.get_by_text('2 / 4',exact=True).wait_for()
        assert not errors,errors
        print('OK',width,flush=True)
        p.close()
    browser.close()
