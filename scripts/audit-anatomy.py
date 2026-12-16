"""Parcours de la silhouette avec gestes simulés et contrôle des phrases envoyées au navigateur."""
from pathlib import Path
import json,os,subprocess
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/anatomy'))
out.mkdir(exist_ok=True,parents=True)
parts=json.loads(subprocess.check_output(['node','--input-type=module','-e',
    "import {anatomy} from './src/components/anatomy.ts';console.log(JSON.stringify(anatomy))"]))
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'), args=['--no-sandbox'])
    for width,height in [(320,650),(960,750)]:
        phone=width==320
        p=browser.new_page(viewport={'width':width,'height':height},has_touch=True,
            reduced_motion='reduce' if phone else 'no-preference')
        errors=[]
        p.set_default_timeout(10000)
        p.on('pageerror',lambda e: errors.append(str(e)))
        p.add_init_script("window.lines=[];speechSynthesis.speak=line=>lines.push(line.text)")
        p.goto(base+('apprendre/' if phone else 'lire/'))
        p.evaluate("v=>localStorage.setItem('bidule.voice',v)",'on' if phone else 'off')
        def snap(name):
            p.wait_for_timeout(220)
            assert not errors,errors
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),name
            small=p.evaluate("""[...document.querySelectorAll('button:enabled,a[href],summary')].filter(b=>{
                const r=b.getBoundingClientRect();return r.width && Math.min(r.width,r.height)<43.9
            }).map(el=>[el.className,el.offsetWidth,el.offsetHeight])""")
            assert not small,(name,small)
            p.screenshot(path=out/(str(width)+'-'+name+'.png'),full_page=True)
        def go(b):
            if phone:b.tap()
            else:b.press('Enter')
        go(p.locator('.atlas-entry'))
        book=p.locator('.atlas-books a[href*="/corps"]')
        book.wait_for()
        snap('shelf')
        go(book)
        buttons=p.locator('.body-map button')
        buttons.first.wait_for()
        snap('body')
        assert buttons.count()==6
        for n,part in enumerate(parts):
            go(buttons.nth(n))
            assert part['role'] in p.locator('.atlas-note').inner_text()
            assert p.locator('.atlas-related a').first.get_attribute('href').rstrip('/').endswith('/'+part['game'])
            if phone:
                p.locator('.atlas-replay').tap()
                assert p.evaluate('lines.at(-1)').endswith(part['tryIt'])
            else:assert not p.locator('.atlas-replay').count()
        p.locator('summary').click()
        snap('detail')
        p.locator('[data-part="brain"]').tap()
        assert buttons.first.get_attribute('aria-pressed')=='true'
        play=p.locator('.atlas-actions .engins-link')
        go(play)
        snap('riddle')
        seen=set()
        for i in range(6):
            if phone:
                p.wait_for_function("document.querySelector('.body-map').getBoundingClientRect().top>=0")
            question=p.locator('.atlas-note h2').inner_text()
            n=next(j for j,r in enumerate(parts) if r['question']==question)
            assert n not in seen
            seen.add(n)
            go(buttons.nth((n+1)%6))
            assert parts[n]['hint'] in p.locator('.atlas-note').inner_text()
            assert not p.locator('.body-map [aria-pressed=true]').count()
            go(buttons.nth(n))
            assert 'Bravo' in p.locator('.atlas-note h2').inner_text()
            go(play)
        assert not p.locator('.atlas-actions .plain').count()
        go(play)
        go(p.locator('.atlas-actions .plain'))
        assert bool(p.evaluate('lines.length'))==phone
        p.locator('.atlas-related a').first.click()
        p.wait_for_url('**/mission/**')
        assert not errors,errors
        print(width,'ok',flush=True)
        p.close()
