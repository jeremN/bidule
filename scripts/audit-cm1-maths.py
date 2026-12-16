"""Parcours tactile, clavier et souris de mathématiques CM1."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/cm1maths'))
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
          import * as d from './src/components/cm1Maths.ts';
          console.log(JSON.stringify({...d,prices:d.shop.map((_,i)=>d.price(i)),plots:d.gardens.map((_,i)=>d.garden(i))}));
        """]))
        p.add_init_script("window.lines=[];speechSynthesis.speak=u=>lines.push(u.text)")
        p.goto(base+'cm1/')
        p.evaluate("v=>localStorage.setItem('bidule.voice',v)",'off' if phone else 'on')
        go(p.get_by_text('Maths',exact=True))
        snap('hub')
        go(link('cm1-maths?atelier=1'))
        def status():return p.get_by_role('status').inner_text()
        def verify():go(btn('Vérifier'))
        def answer(n):p.locator('input').fill(str(n).replace('.',',' if phone else '.'))
        for topic in range(4):
            for i in range(6):
                p.locator('.cp-sheet').wait_for()
                snap(str(topic)+'-'+str(i))
                if not phone:p.locator('.atlas-replay').first.click()
                verify()
                assert status()
                if topic==0:
                    a,b=data['fractions'][i]
                    value=100*a//b
                    if i==0:
                        go(btn('Ajouter unité'))
                        verify()
                        assert 'Retire' in status()
                        go(btn('Retirer unité'))
                    for unit,label in zip([100,10,1],data['places']):
                        for _ in range(value//unit%10):go(btn('Ajouter '+label))
                    verify()
                    assert 'virgule' in status()
                    answer(value/100)
                elif topic==1:
                    op=data['shop'][i]['op']
                    names=['Addition','Soustraction','Multiplication','Division']
                    go(btn(names[(op+1)%4]))
                    verify()
                    assert status()==data['shop'][i]['hint']
                    go(btn(names[op]))
                    answer(0)
                    verify()
                    assert 'signe est juste' in status()
                    answer(data['prices'][i]/100)
                elif topic==2:
                    plot=data['plots'][i]
                    names=['Rangée '+str(j+1) for j in range(plot['h'])] if plot['area'] else ['Haut','Droite','Bas','Gauche']
                    for n in names:go(btn(n))
                    go(btn(names[0]))
                    verify()
                    assert status()
                    go(btn(names[0]))
                    answer(plot['answer'])
                else:
                    def point(n):go(btn('ABCDE'[n%5]+str(n//5+1)))
                    points=data['drawings'][i]['points']
                    go(p.locator('summary').first)
                    point(points[0])
                    point(points[-1])
                    assert 'Sommet 2' in status()
                    go(btn('Annuler'))
                    point(points[0])
                    go(btn('Effacer'))
                    for n in points:point(n)
                verify()
                assert status(),(topic,i)
                snap('finish'+str(topic)+'-'+str(i))
                if i<5:
                    go(btn('Suite →'))
                    if topic==0 and i==0:p.reload()
                elif topic<3:go(p.get_by_text('Atelier suivant →',exact=True))
        assert bool(p.evaluate('window.lines.length'))==(not phone)
        assert p.evaluate("Array.from({length:4},(_,i)=>localStorage.getItem('bidule.cm1.math.'+i)).every(v=>v==='6')")
        go(p.get_by_text('Retour au CM1',exact=True))
        p.locator('[aria-label="Mathématiques"]').get_by_text('Terminé',exact=False).first.wait_for()
        link('carnet').click()
        link('cm1-maths?atelier=4').wait_for()
        snap('book')
        go(link('cm1-maths?atelier=4'))
        btn('A1').wait_for()
        assert not errors,errors
        print(width,'ok',flush=True)
        p.close()
