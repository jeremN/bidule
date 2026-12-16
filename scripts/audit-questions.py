"""Parcours des grandes questions avec gestes simulés et contrôle des phrases envoyées au navigateur."""
from pathlib import Path
import json,os,subprocess
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/questions'))
out.mkdir(exist_ok=True,parents=True)
parts=json.loads(subprocess.check_output(['node','--input-type=module','-e',
    "import {questions} from './src/components/questions.ts';console.log(JSON.stringify(questions))"]))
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
        go(p.locator('.atlas-books a[href*="/questions"]'))
        tiles=p.locator('.wonder-grid button')
        tiles.first.wait_for()
        assert tiles.count()==len(parts)
        p.locator('.wonder-grid img').evaluate_all("imgs=>Promise.all(imgs.map(img=>img.decode()))")
        snap('gallery')
        for q in parts:
            go(p.locator('[data-id="'+q['id']+'"]'))
            answer=p.locator('.wonder-caption')
            assert q['answer'] in answer.inner_text()
            if phone:assert p.evaluate('lines.at(-1)').endswith(q['answer'])
            if q['id']=='shadow':snap('shadow-answer')
            for i,step in enumerate(q['steps']):
                go(p.locator('.wonder-scene') if i!=1 else p.locator('.atlas-actions .engins-link'))
                assert step in answer.inner_text()
                if phone:assert p.evaluate('lines.at(-1)')==step
                if phone or i==1:snap(q['id']+str(i))
            p.locator('.atlas-actions .engins-link').click()
            assert q['steps'][0] in answer.inner_text()
            go(p.locator('.atlas-actions .plain'))
            assert q['answer'] in answer.inner_text()
            if phone:
                p.locator('.wonder-home button').tap()
                assert p.evaluate('lines.at(-1)')==q['together']
            p.locator('summary').click()
            assert q['more'] in p.locator('details').inner_text()
            assert p.locator('.atlas-related a').first.get_attribute('href').rstrip('/').endswith('/experience/'+q['experiment'])
            assert p.locator('.atlas-related a').last.get_attribute('href').rstrip('/').endswith(q['world'])
            go(p.locator('.wonder-more'))
            assert p.locator('h1').inner_text()!=q['question']
            go(p.locator('.game-nav button'))
        assert bool(p.evaluate('lines.length'))==phone
        assert not errors,errors
        print(width,'ok',flush=True)
        p.close()
