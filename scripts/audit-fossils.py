"""Parcours des fossiles avec gestes simulés et contrôle des phrases envoyées au navigateur."""
from pathlib import Path
import json,os,subprocess
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/fossils'))
out.mkdir(exist_ok=True,parents=True)
parts=json.loads(subprocess.check_output(['node','--input-type=module','-e',
    "import {fossils} from './src/components/fossils.ts';console.log(JSON.stringify(fossils))"]))
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'), args=['--no-sandbox','--enable-unsafe-swiftshader'])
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
        go(p.locator('.atlas-books a[href*="/fossiles"]'))
        p.locator('.quarry').wait_for()
        snap('dig')
        for n,part in enumerate(parts):
            if n==0 and not phone:
                rect=p.locator('.quarry').bounding_box()
                def move(x,y):
                    p.mouse.move(rect['x']+x*rect['width'],rect['y']+y*rect['height'],steps=8)
                move(.14,.25)
                p.mouse.down()
                move(.87,.25)
                move(.87,.75)
                move(.14,.75)
                p.mouse.up()
            else:
                for i in [3,0,4,1,2,5]:
                    go(p.locator('.clods button').nth(i))
            options=p.locator('.find-owner button')
            options.first.wait_for()
            wrong=p.locator('.find-owner [data-id]:not([data-id="'+part['id']+'"])')
            go(wrong)
            assert part['hint'] in p.locator('.fauna-prompt').inner_text()
            snap(part['id']+'-find')
            go(p.locator('.find-owner [data-id="'+part['id']+'"]'))
            assert part['seen'] in p.locator('article').first.inner_text()
            assert part['imagined'] in p.locator('article').last.inner_text()
            assert p.locator('a[href*="dinosaures"]').get_attribute('href').endswith('#fossile-'+part['id'])
            if phone:assert p.evaluate('lines.at(-1)').endswith(part['imagined'])
            snap(part['id'])
            go(p.get_by_text('Comparer',exact=True))
            assert p.locator('.other-fossils button').count()==5
            go(p.locator('.other-fossils button').nth(3))
            if n==3:snap('compare')
            go(p.get_by_text('Autre fouille →'))
        assert bool(p.evaluate('lines.length'))==phone
        assert not errors,errors
        print(width,'ok',flush=True)
        p.close()
    for part in parts:
        p=browser.new_page(viewport={'width':390,'height':750},has_touch=True,reduced_motion='reduce')
        p.set_default_timeout(60000)
        p.on('pageerror',lambda e: errors.append(str(e)))
        p.add_init_script("""const raf=window.requestAnimationFrame.bind(window);
        window.requestAnimationFrame=cb=>{
          if(!window.__bidule)return raf(cb);
          if(!window.draw)window.draw=cb;
          else if(cb===window.draw)return 0;
          return raf(cb);
        };""")
        p.goto(base+'dinosaures/?debug&fast#fossile-'+part['id'])
        p.locator('#play').tap()
        p.locator('#sName').wait_for()
        assert p.locator('.card[aria-pressed=true]').get_attribute('data-station')==part['id']
        p.evaluate('for(let i=1;i<=7;i++){if(i===1)window.render=window.__bidule.renderer.render.bind(window.__bidule.renderer);window.__bidule.renderer.render=i===7?window.render:()=>{};window.draw(performance.now()+i*350)}')
        p.screenshot(path=out/(part['id']+'-3d.png'))
        p.locator('#back').tap()
        assert p.locator('.card:visible').count()==24
        assert not errors,errors
        print(part['id'],'3D ok',flush=True)
        p.close()
