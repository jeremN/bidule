"""Parcours tactile, clavier et souris de mathématiques CE2."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/ce2maths'))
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
        counts,problems,figures,offsets,lengths=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
          import {counts,problems,figures,offsets,measurement,calculation} from './src/components/ce2Maths.ts';
          console.log(JSON.stringify([counts,problems.map(p=>[calculation(p,0),calculation(p,1)]),
            figures,offsets,offsets.map((_,i)=>measurement(i).answer)]));
        """]))
        p.add_init_script("window.lines=[];speechSynthesis.speak=u=>lines.push(u.text)")
        p.goto(base+'ce2/')
        p.evaluate("v=>localStorage.setItem('bidule.voice',v)",'off' if phone else 'on')
        go(p.get_by_text('Maths',exact=True))
        snap('hub')
        go(link('ce2-maths?atelier=1'))
        def status():return p.get_by_role('status').inner_text()
        def verify():go(btn('Vérifier'))
        for topic in range(4):
            for i in range(6):
                p.locator('.cp-sheet').wait_for()
                snap(str(topic)+'-'+str(i))
                if not phone:p.locator('.atlas-replay').first.click()
                verify()
                assert status()
                if topic==0:
                    start,target=counts[i]
                    if not i:
                        go(btn('Ajouter 1000'))
                        go(btn('Repartir'))
                    for unit in [1000,100,10,1]:
                        while abs(target-start)>=unit:
                            go(btn(('Ajouter ' if target>start else 'Retirer ')+str(unit)))
                            start+=unit if target>start else -unit
                    verify()
                elif topic==1:
                    for part,calc in enumerate(problems[i]):
                        go(btn(dict(zip('+−×÷',['Addition','Soustraction','Multiplication','Division']))[calc['op']]))
                        p.locator('input').fill('0')
                        verify()
                        assert 'signe est juste' in status()
                        p.locator('input').fill(str(calc['result']))
                        if part==1:snap('second'+str(i))
                        verify()
                elif topic==2:
                    assert 'zéro' in status()
                    for _ in range(abs(offsets[i])//10):
                        go(btn('← Gauche' if offsets[i]>0 else 'Droite →'))
                    verify()
                    assert 'Compte' in status()
                    p.locator('input').fill(str(lengths[i]))
                    verify()
                else:
                    def point(x,y):go(btn('ABCDE'[x]+str(y+1)))
                    point(1,1)
                    go(btn('Annuler'))
                    f=figures[i]
                    w,h=f['a'],f['b']
                    if not i:
                        for x,y in [(0,0),(2,0),(0,2),(2,2)]:point(x,y)
                        verify()
                        assert 'intervalles' in status()
                        go(btn('Effacer'))
                    point(0,0)
                    point(w,0)
                    if not f.get('triangle'):point(w,h)
                    point(0,h)
                    verify()
                assert status(),(topic,i)
                if i==5 or topic==3:snap('finish'+str(topic)+'-'+str(i))
                if i<5:
                    go(btn('Suite →'))
                    if topic==0 and i==0:p.reload()
                elif topic<3:go(p.get_by_text('Atelier suivant →',exact=True))
        assert bool(p.evaluate('window.lines.length'))==(not phone)
        assert p.evaluate("Array.from({length:4},(_,i)=>localStorage.getItem('bidule.ce2.math.'+i)).every(v=>v==='6')")
        go(p.get_by_text('Retour au CE2',exact=True))
        p.locator('[aria-label="Mathématiques"]').get_by_text('Terminé',exact=False).first.wait_for()
        link('carnet').click()
        link('ce2-maths?atelier=4').wait_for()
        snap('book')
        go(link('ce2-maths?atelier=4'))
        btn('A1').wait_for()
        assert not errors,errors
        print(width,'ok',flush=True)
        p.close()
