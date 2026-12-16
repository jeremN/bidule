"""Parcours tactile, clavier et souris de découverte du monde et anglais CE2."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/ce2world'))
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
          import * as d from './src/components/ce2Discovery.ts';
          import {labels} from './src/components/wildlife.ts';
          console.log(JSON.stringify({...d,labels,reports:d.days.map((_,i)=>d.report(i))}));
        """]))
        p.add_init_script("window.lines=[];speechSynthesis.speak=u=>lines.push([u.text,u.lang])")
        p.goto(base+'ce2/')
        p.evaluate("v=>localStorage.setItem('bidule.voice',v)",'off' if phone else 'on')
        go(p.get_by_text('Monde et anglais',exact=True))
        snap('hub')
        go(link('ce2-decouverte?theme=1'))
        def status():return p.get_by_role('status').inner_text()
        def quiz(q):
            go(btn(q['answers'][(q['key']+1)%3]))
            assert status()==q['hint']
            go(btn(q['answers'][q['key']]))
            assert status()==q['why']
        for topic in range(5):
            for i in range(4):
                p.locator('.cp-sheet').wait_for()
                snap(str(topic)+'-'+str(i))
                if topic==0:
                    for year in data['years']:
                        go(btn(str(year)))
                        assert btn(str(year)).get_attribute('aria-pressed')=='true'
                        if i==0:snap(str(year))
                    quiz(data['coast'][i])
                if topic==1:
                    if not i:
                        def event(n):
                            e=data['events'][n]
                            go(btn(str(e['year'])+' · '+e['text']))
                        event(1)
                        assert 'année' in status()
                        event(0)
                        go(btn('Annuler'))
                        for j in range(4):event(j)
                    else:
                        go(p.locator('.cp-sheet summary'))
                        go(btn('2000'))
                        quiz(data['history'][i-1])
                if topic==2:
                    chain=data['chains'][i]
                    def choose(n):go(btn(data['labels'][chain['links'][n]]))
                    choose(2)
                    assert status()==chain['fact']
                    choose(0)
                    go(btn('Annuler'))
                    for j in range(3):choose(j)
                    snap('chain'+str(i))
                    quiz(chain['question'])
                if topic==3:
                    if not phone:
                        btn('Réécouter').click()
                        assert p.evaluate('lines.at(-1)')==[data['forecasts'][i]['ask'],'en-GB']
                    j=1 if i==3 else i
                    def answer(n):return 'It’s '+data['skies'][n]+'.'
                    go(btn(data['forecasts'][0]['ask'] if i==3 else answer((j+1)%3)))
                    assert status()==data['forecasts'][i]['hint']
                    go(btn(data['forecasts'][1]['ask'] if i==3 else answer(j)))
                    go(btn(answer(j) if i==3 else str(data['degrees'][j])+' °C'))
                    if not phone:
                        line=' '.join(data['reports']) if i==3 else data['reports'][j]
                        assert p.evaluate('lines.at(-1)')==[line,'en-GB']
                if topic==4:
                    go(btn('2 joueurs' if phone else '3 joueurs'))
                    go(btn('Interview'))
                    go(btn('Redistribuer'))
                    for j in range(3):go(btn(data['roles'][(i+j)%3]))
                    checks=p.locator('.ce-review button')
                    assert ('Joueur 1' if phone else 'Joueur 3') in checks.nth(2).inner_text()
                    for b in checks.all():go(b)
                    if i==3:
                        go(p.locator('.cp-sheet summary'))
                        assert data['reports'][1] in p.locator('.cp-sheet details').inner_text()
                    snap('team'+str(i))
                    go(btn('À l’antenne !'))
                assert status()
                if i==3:snap('finish'+str(topic))
                if i<3:
                    go(btn('Suite →'))
                    if topic==0 and i==0:p.reload()
                elif topic<4:go(p.get_by_text('Thème suivant →',exact=True))
        assert bool(p.evaluate('window.lines.length'))==(not phone)
        assert p.evaluate("Array.from({length:5},(_,i)=>localStorage.getItem('bidule.ce2.world.'+i)).every(v=>v==='4')")
        go(p.get_by_text('Retour au CE2',exact=True))
        p.locator('[aria-label="Découverte du monde et anglais"]').get_by_text('Terminé',exact=False).first.wait_for()
        link('carnet').click()
        link('ce2-decouverte?theme=5').wait_for()
        snap('book')
        go(link('ce2-decouverte?theme=5'))
        btn('2 joueurs').wait_for()
        assert not errors,errors
        print(width,'ok',flush=True)
        p.close()
