"""Contrôle du parcours histoire, géographie et arts au CM1."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/cm1culture'))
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
        import json,subprocess
        data=json.loads(subprocess.check_output(['node','--input-type=module','-e',
            "import * as d from './src/components/cm1Culture.ts';console.log(JSON.stringify(d))"]))
        p.add_init_script("window.lines=[];speechSynthesis.speak=u=>lines.push([u.text,u.lang])")
        p.goto(base+'cm1/')
        p.evaluate("v=>localStorage.setItem('bidule.voice',v)",'off' if phone else 'on')
        go(p.get_by_text('Histoire, géo et arts',exact=True))
        snap('hub')
        go(link('cm1-culture?theme=1'))
        def status():return p.get_by_role('status').inner_text()
        for topic in range(4):
            for i in range(4):
                p.locator('.cp-sheet').wait_for()
                snap(str(topic)+'-'+str(i))
                if not phone:p.locator('.cp-order .atlas-replay').first.click()
                if topic==0:
                    for name,meaning in data['glossary']:
                        go(btn("Traduire "+name))
                        assert meaning in p.locator('.cm-scroll').inner_text()
                    go(p.locator('.cm-source summary'))
                    assert data['translation'] in p.locator('.cm-source').inner_text()
                    if not i:snap('translation')
                elif topic==2:
                    for j,name in enumerate(['Hokusai','Homer']):
                        go(btn(name))
                        frame=p.locator('.cm-frame img')
                        p.wait_for_function("document.querySelector('.cm-frame img').naturalWidth===600")
                        for n,detail in enumerate(data['works'][j]['details']):
                            go(btn(detail[0]))
                            assert frame.get_attribute('alt')==detail[0]
                            if not i:snap(name+str(n))
                        go(btn('Vue entière'))
                        assert frame.get_attribute('alt')==data['works'][j]['alt']
                if topic<3:
                    q=data['quizzes'][topic][i]
                    go(btn(q['answers'][(q['key']+1)%3]))
                    assert status()==q['hint']
                    go(btn(q['answers'][q['key']]))
                    assert status()==q['why']
                else:
                    label=data['labels'][i]
                    go(btn(data['exhibits'][(i+1)%4]))
                    assert status()
                    go(btn(data['exhibits'][i]))
                    go(btn(data['captions'][1-label['kind']]))
                    assert status()
                    go(btn(data['captions'][label['kind']]))
                    if i<3:assert status()==label['why']
                    else:
                        def choose(j):go(p.locator('.ce-options button').filter(has_text=data['exhibits'][j]))
                        for j in [0,2,1,3]:choose(j)
                        go(btn('Vérifier'))
                        assert '800' in status()
                        for _ in range(2):go(btn('Annuler'))
                        for j in [3,1]:choose(j)
                        go(btn('Vérifier'))
                        snap('timeline')
                if i<3:
                    go(btn('Suite →'))
                    if topic==0 and i==0:p.reload()
                elif topic<3:go(p.get_by_text('Thème suivant →',exact=True))
        assert bool(p.evaluate('window.lines.length'))==(not phone)
        assert p.evaluate("Array.from({length:4},(_,i)=>localStorage.getItem('bidule.cm1.culture.'+i)).every(v=>v==='4')")
        go(p.get_by_text('Retour au CM1',exact=True))
        p.locator('[aria-label="Histoire, géographie et arts"]').get_by_text('Terminé',exact=False).first.wait_for()
        link('carnet').click()
        link('cm1-culture?theme=4').wait_for()
        snap('book')
        go(link('cm1-culture?theme=4'))
        btn('Le capitulaire').wait_for()
        assert not errors,errors
        print(width,'ok',flush=True)
        p.close()
