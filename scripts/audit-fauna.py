"""Parcours des animaux avec gestes simulés et contrôle des phrases envoyées au navigateur."""
from pathlib import Path
import json,os,subprocess
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/fauna'))
out.mkdir(exist_ok=True,parents=True)
parts=json.loads(subprocess.check_output(['node','--input-type=module','-e',
    "import {animals} from './src/components/fauna.ts';console.log(JSON.stringify(animals))"]))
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
        go(p.locator('.atlas-books a[href*="/animaux"]'))
        gallery=p.locator('.fauna-gallery button')
        gallery.first.wait_for()
        def animal(id):return p.locator('.fauna-gallery [data-id="'+id+'"]')
        def action(i=0):go(p.locator('.fauna-controls button').nth(i))
        assert gallery.count()==9
        p.locator('.fauna-gallery img').evaluate_all("imgs=>Promise.all(imgs.map(img=>img.decode()))")
        snap('gallery')
        for part in parts:
            go(animal(part['id']))
            assert p.locator('.fauna-portrait').inner_text()==part['name']
            if part['id']=='duck':snap('single')
            for i,k in enumerate(['home','move','food','young']):
                go(p.locator('.fauna-topics button').nth(i))
                assert part[k]==p.locator('.fauna-caption p').inner_text()
                if phone:assert p.evaluate('lines.at(-1)').endswith(part[k])
            action(1)
        go(animal('rabbit'))
        action()
        assert gallery.count()==8 and not animal('rabbit').count()
        go(animal('butterfly'))
        assert p.locator('.fauna-page').count()==2
        p.locator('summary').first.click()
        snap('compare')
        for i,k in enumerate(['home','move','food','young']):
            go(p.locator('.fauna-topics button').nth(i))
            assert p.locator('.fauna-caption p').all_text_contents()==[parts[j][k] for j in (0,7)]
        action()
        asked=[]
        for i in range(2):
            clue=p.locator('.fauna-prompt').inner_text()
            part=next(a for a in parts if a['clue']==clue)
            asked.append(part['id'])
            go(p.locator('.fauna-portrait:not([data-id="'+part['id']+'"])'))
            assert part['observe'] in p.locator('.fauna-controls').inner_text()
            if phone:assert p.evaluate('lines.at(-1)').endswith(part['observe'])
            go(p.locator('.fauna-portrait[data-id="'+part['id']+'"]'))
            assert p.locator('[data-won=true]').count()==1
            snap('won')
            if not i:action()
        assert len(set(asked))==2
        go(p.locator('.game-nav button'))
        action(1)
        go(animal('fox'))
        assert p.locator('.fauna-portrait strong').all_text_contents()==['Le lapin','Le renard']
        assert bool(p.evaluate('lines.length'))==phone
        assert not errors,errors
        p.close()
        print(width,'ok',flush=True)
