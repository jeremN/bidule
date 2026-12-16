"""Vitraux, repérage sur plan et comparaison d'essais de grande section."""
from pathlib import Path
import json,os,subprocess
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/upper-discovery'))
out.mkdir(exist_ok=True,parents=True)
data=json.loads(subprocess.check_output(['node','--input-type=module','-e',
    "import {places,walks,objects} from './src/components/upperDiscovery.ts';console.log(JSON.stringify({places,walks,objects}))"]))
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'), args=['--no-sandbox'])
    for hard in [True,False]:
        p=browser.new_page(viewport={'width':320,'height':650} if hard else {'width':960,'height':750},
            has_touch=True,reduced_motion='reduce' if hard else 'no-preference')
        errors=[]
        p.set_default_timeout(12000)
        p.route('https://fonts.**',lambda route:route.abort())
        p.on('pageerror',lambda e: errors.append(str(e)))
        p.on('console',lambda m:errors.append(m.text[:180]) if m.type=='error' and 'net::' not in m.text else None)
        p.add_init_script("window.lines=[];speechSynthesis.speak=line=>lines.push(line.text)")
        p.goto(base+'grande/')
        p.evaluate("""hard=>{
          localStorage.setItem('bidule.level',hard?'plus':'easy')
          localStorage.setItem('bidule.voice',hard?'off':'on')
        }""",hard)
        def snap(name):
            p.wait_for_timeout(175)
            assert not errors,errors
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),name
            small=p.evaluate("""[...document.querySelectorAll('button:enabled,a[href]')].filter(b=>{
                const r=b.getBoundingClientRect();return Math.min(r.width,r.height)<43.9
            }).map(el=>[el.className,el.offsetWidth,el.offsetHeight])""")
            assert not small,(name,small)
            p.screenshot(path=out/(name+('-plus' if hard else '')+'.png'),full_page=True)
        def go(b):
            if hard:b.tap()
            else:b.press('Enter')
        def win(id):
            p.locator('.bravo-bird').wait_for()
            assert p.evaluate("id=>localStorage.getItem('bidule.'+id)",id)=='1'
            snap(id+'-won')
        go(p.locator('#lesson-stainedGlass'))
        grid=p.locator('.glass-grid button')
        grid.first.wait_for()
        snap('tiles')
        go(p.get_by_text('Un indice'))
        assert p.locator('[data-help=true]').count()==1
        for n in range(3):
            for i in range(grid.count()):
                for _ in range(3):
                    a,b=grid.nth(i).get_attribute('aria-label').split('. Modèle, ')
                    if a.endswith(b):break
                    go(grid.nth(i))
            if n<2:go(p.get_by_text('Suite →'))
        win('stainedGlass')
        go(p.get_by_text('‹ Activités'))
        go(p.locator('#lesson-parkMap'))
        p.locator('.map-stops').wait_for()
        snap('map')
        for n,route in enumerate(data['walks'][int(hard)]):
            def stop(i):
                go(p.get_by_role('button',name=data['places'][i],exact=True))
            if not n:
                stop((route[0]+1)%6)
                assert p.locator('[data-help=true]').count()==1
            for i in route:stop(i)
            go(p.get_by_text('Un exemple'))
            if not n:snap('explain')
            go(p.get_by_text('J’ai raconté !'))
        win('parkMap')
        go(p.get_by_text('‹ Activités'))
        go(p.locator('#lesson-rolling'))
        p.locator('.gs-scene').wait_for()
        snap('slope')
        for i in range(4 if hard else 3):
            go(p.locator('.gs-actions button').nth(int(data['objects'][i]['rolls'])))
            go(p.get_by_text('▶ Lâcher'))
            p.locator('.trial-list>div').nth(i).wait_for()
            if i==1:snap('record')
            go(p.locator('.gs-actions button').last)
        win('rolling')
        assert p.evaluate('lines.length>0')!=hard
        go(p.get_by_text('Au labo · La petite pente →'))
        p.locator('.lab-demo').wait_for()
        p.goto(base+'carnet/')
        p.locator('.trial-list').wait_for()
        assert p.locator('.trial-list>div').count()==(4 if hard else 3)
        assert not errors,errors
        print('Défi' if hard else 'Découverte','OK',flush=True)
        p.close()
    browser.close()
