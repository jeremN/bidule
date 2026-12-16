"""Contrôle du parcours sciences, citoyenneté et anglais au CM1."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/cm1science'))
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
        data=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
          import * as d from './src/components/cm1Science.ts';
          import {labels} from './src/components/wildlife.ts';
          console.log(JSON.stringify({...d,labels,replies:d.animals.map((_,i)=>d.questions.map((_,j)=>d.reply(i,j)))}));
        """]))
        p.add_init_script("window.lines=[];speechSynthesis.speak=u=>lines.push([u.text,u.lang])")
        p.goto(base+'cm1/')
        p.evaluate("v=>localStorage.setItem('bidule.voice',v)",'off' if phone else 'on')
        go(p.get_by_text('Sciences, débat et anglais',exact=True))
        snap('hub')
        go(link('cm1-sciences?theme=1'))
        def status():return p.get_by_role('status').inner_text()
        for topic in range(4):
            for i in range(4):
                p.locator('.cp-sheet').wait_for()
                snap(str(topic)+'-'+str(i))
                if topic==0:
                    for n in range(5):
                        go(btn(str(n)+' s'))
                        assert btn(str(n)+' s').get_attribute('aria-pressed')=='true'
                        if i==1 and n==2:snap('arc')
                if topic==1:
                    q=data['web'][i]
                    def node(j):go(btn(data['labels'][data['species'][j]]))
                    for n in reversed(range(q['first'],q['end'])):
                        a,b=data['links'][n]
                        node(b)
                        node(a)
                        assert 'Relis' in status()
                        node(a)
                        go(btn('Annuler'))
                        node(a)
                        node(b)
                    snap('network'+str(i))
                if topic<2:
                    q=data['tracks' if topic==0 else 'web'][i]
                    go(btn(q['answers'][(q['key']+1)%3]))
                    assert status()==q['hint']
                    go(btn(q['answers'][q['key']]))
                    assert status()==q['why']
                elif topic==2:
                    d=data['debates'][i]
                    for n,text in enumerate(d['voices']):go(btn('Avis '+str(n+1)+' · '+text))
                    chosen=int(phone)
                    go(btn(d['rules'][1-chosen]))
                    go(btn(d['rules'][chosen]))
                    go(btn(d['reasons'][1-chosen]))
                    assert 'autre règle' in status()
                    go(btn(d['reasons'][chosen]))
                    p.get_by_text(d['limits'][chosen],exact=True).wait_for()
                    snap('debate'+str(i))
                    go(btn('Nous avons débattu'))
                else:
                    r=data['riddles'][i]
                    if not phone:
                        btn('Réécouter').click()
                        assert p.evaluate('lines.at(-1)')==[r['clue'],'en-GB']
                    assert not p.locator('.lab-guess').count()
                    for n,text in enumerate(data['questions']):
                        go(btn(text))
                        reply=data['replies'][r['id']][n]
                        assert reply in p.locator('.ce-review').inner_text()
                        if not phone:assert p.evaluate('lines.at(-1)')==[text+' '+reply,'en-GB']
                    go(btn(data['animals'][(r['id']+1)%4]))
                    assert r['hint'] in status()
                    snap('guess'+str(i))
                    go(btn(data['animals'][r['id']]))
                assert status()
                if i<3:
                    go(btn('Suite →'))
                    if topic==0 and i==0:p.reload()
                elif topic<3:go(p.get_by_text('Thème suivant →',exact=True))
        assert bool(p.evaluate('window.lines.length'))==(not phone)
        assert p.evaluate("Array.from({length:4},(_,i)=>localStorage.getItem('bidule.cm1.sciences.'+i)).every(v=>v==='4')")
        go(p.get_by_text('Retour au CM1',exact=True))
        p.locator('[aria-label="Sciences, citoyenneté et anglais"]').get_by_text('Terminé',exact=False).first.wait_for()
        link('carnet').click()
        link('cm1-sciences?theme=4').wait_for()
        snap('book')
        go(link('cm1-sciences?theme=4'))
        btn(data['questions'][0]).wait_for()
        assert not errors,errors
        print(width,'ok',flush=True)
        p.close()
