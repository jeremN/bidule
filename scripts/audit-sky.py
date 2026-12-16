"""Parcours du ciel avec gestes simulés et contrôle des phrases envoyées au navigateur."""
from pathlib import Path
import json,os,subprocess
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/skyAtlas'))
out.mkdir(exist_ok=True,parents=True)
parts=json.loads(subprocess.check_output(['node','--input-type=module','-e',
    "import {sky,spaceVisits} from './src/components/skyAtlas.ts';console.log(JSON.stringify({sky,spaceVisits}))"]))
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
        go(p.locator('.atlas-books a[href*="/ciel"]'))
        p.locator('.sky-catalog').wait_for()
        snap('catalog')
        for part in parts['sky']:
            go(p.locator('[data-id="'+part['id']+'"]'))
            assert part['fact'] in p.locator('.atlas-note').inner_text()
            if phone:assert p.evaluate('lines.at(-1)').endswith(part['fact'])
            if part['id'] in ['sun','saturn','earth','satellite']:snap(part['id'])
            go(p.locator('.atlas-actions button'))
            central='la Terre' if part['id'] in ['moon','satellite'] else 'Soleil'
            assert central in p.locator('.atlas-note h2').inner_text()
            control=p.locator('input[type=range]')
            if phone:
                surface=p.locator('.orbit svg').first
                r=surface.bounding_box()
                surface.tap(position={'x':r['width']/2,'y':r['height']*.12})
                assert abs(int(control.input_value())-90)<2
            else:
                control.press('ArrowRight')
                assert control.input_value()=='1'
                r=p.locator('.orbit svg').first.bounding_box()
                p.mouse.move(r['x']+.82*r['width'],r['y']+.5*r['height'])
                p.mouse.down()
                p.mouse.move(r['x']+.5*r['width'],r['y']+.90*r['height'],steps=6)
                p.mouse.up()
                assert abs(int(control.input_value())-270)<2
            start=int(control.input_value())
            go(p.locator('.orbit-control button'))
            assert int(control.input_value())==start+45
            if part['id']=='moon':snap('orbit')
            go(p.locator('.game-nav button'))
        go(p.get_by_text('Jouer aux devinettes →'))
        for part in parts['sky']:
            assert part['question'] in p.locator('.sky-question').inner_text()
            go(p.locator('.sky-tiles button:not([data-id="'+part['id']+'"])').first)
            assert p.locator('[data-answer=hint]').count()==1
            if part['id']=='mercury':snap('hint')
            go(p.locator('[data-id="'+part['id']+'"]'))
            assert part['fact'] in p.locator('.sky-question').inner_text()
            go(p.locator('.sky-atlas>.engins-link'))
        assert bool(p.evaluate('lines.length'))==phone
        links=p.locator('.sky-visits a').evaluate_all("aa=>aa.map(a=>a.href)")
        assert len(links)==5
        assert not errors,errors
        print(width,'ok',flush=True)
        p.close()
    for part,url in zip(parts['spaceVisits'],links):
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
        p.goto(url.replace('#','?debug&fast#'))
        p.locator('#play').tap()
        p.locator('#sName').wait_for()
        assert p.locator('.card[aria-pressed=true]').get_attribute('data-station')==part['station']
        p.evaluate('for(let i=1;i<=7;i++){if(i===1)window.render=window.__bidule.renderer.render.bind(window.__bidule.renderer);window.__bidule.renderer.render=i===7?window.render:()=>{};window.draw(performance.now()+i*350)}')
        p.screenshot(path=out/(part['station']+'-3d.png'))
        p.locator('#back').tap()
        assert p.locator('.card:visible').count()>=3
        assert not errors,errors
        print(part['station'],'3D ok',flush=True)
        p.close()
