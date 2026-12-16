"""Parcours tactile, clavier et souris de mathématiques CM2."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/cm2maths'))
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
            assert p.evaluate("""[...document.querySelectorAll('.ce-board button')].every((b,i)=>{
                const r=b.getBoundingClientRect(), grid=b.parentElement.querySelector('svg').getBoundingClientRect();
                return Math.abs(r.x+r.width/2-grid.x-grid.width*((i%5+.5)/5))<1 &&
                    Math.abs(r.y+r.height/2-grid.y-grid.height*((Math.floor(i/5)+.5)/5))<1
            })"""),name
        def go(b):
            if phone:b.tap()
            else:b.press('Enter')
        def btn(name):return p.get_by_role('button',name=name,exact=True)
        def link(path):return p.locator('a[href*="/'+path+'"]').first
        import json,subprocess
        data=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
          import * as d from './src/components/cm2Maths.ts';
          console.log(JSON.stringify({...d,recipes:d.ratios.map((_,i)=>[d.ratioPlan(i,0),d.ratioPlan(i,1)]),
            strips:d.ribbons.map((_,i)=>d.ribbon(i)),estimates:d.decimals.map((_,i)=>d.estimate(i))}));
        """]))
        p.add_init_script("window.lines=[];speechSynthesis.speak=u=>lines.push(u.text)")
        p.goto(base+'cm2/')
        p.evaluate("v=>localStorage.setItem('bidule.voice',v)",'off' if phone else 'on')
        go(p.get_by_text('Maths',exact=True))
        snap('hub')
        go(link('cm2-maths?atelier=1'))
        def status():return p.get_by_role('status').inner_text()
        def verify():go(btn('Vérifier'))
        def answer(n):p.locator('input').fill(str(n).replace('.',',' if phone else '.'))
        for topic in range(4):
            for i in range(6):
                p.locator('.cp-sheet').wait_for()
                snap(str(topic)+'-'+str(i))
                if not phone:p.locator('.atlas-replay').first.click()
                if topic==0:
                    m=int(phone)
                    plan=data['recipes'][i][m]
                    go(btn(data['methods'][m]))
                    verify()
                    assert 'Divise' in status()
                    answer(plan['mid'])
                    verify()
                    assert p.locator('input').input_value()==''
                    verify()
                    assert 'calcul' in status()
                    answer(plan['result'])
                    verify()
                    go(btn(data['recipes'][i][1-m]['reason']))
                    assert 'autre méthode' in status()
                    snap('method'+str(i))
                    go(btn(plan['reason']))
                if topic==1:
                    r=data['strips'][i]
                    go(btn('2'))
                    assert 'barres' in status()
                    go(btn(str(r['den'])))
                    go(btn('+ 1 part'))
                    go(btn('− 1 part'))
                    verify()
                    assert 'numérateurs' in status()
                    for _ in range(r['answer']):go(btn('+ 1 part'))
                    verify()
                if topic==2:
                    n=data['estimates'][i]
                    go(btn(data['ranges'][(n+1)%3]))
                    assert 'Arrondis' in status()
                    go(btn(data['ranges'][n]))
                    verify()
                    assert status()==data['decimals'][i]['why']
                    answer(data['decimals'][i]['answer'])
                    verify()
                if topic==3:
                    def point(n):go(btn('ABCDE'[n%5]+str(n//5+1)))
                    plan=data['plans'][i]
                    point(plan['points'][(plan['index']+1)%len(plan['points'])])
                    assert 'déjà' in status()
                    point(plan['wrong'])
                    point(plan['wrong'])
                    assert status()==plan['hint']
                    go(btn('Recommencer'))
                    point(plan['wrong'])
                    point(plan['points'][plan['index']])
                    go(btn(plan['reasons'][1-plan['key']]))
                    assert 'propriété' in status()
                    go(btn(plan['reasons'][plan['key']]))
                assert status()
                snap('finish'+str(topic)+'-'+str(i))
                if i<5:
                    go(btn('Suite →'))
                    if topic==0 and i==0:p.reload()
                elif topic<3:go(p.get_by_text('Atelier suivant →',exact=True))
        assert bool(p.evaluate('window.lines.length'))==(not phone)
        assert p.evaluate("Array.from({length:4},(_,i)=>localStorage.getItem('bidule.cm2.math.'+i)).every(v=>v==='6')")
        go(p.get_by_text('Retour au CM2',exact=True))
        p.locator('[aria-label="Mathématiques"]').get_by_text('Terminé',exact=False).first.wait_for()
        link('carnet').click()
        link('cm2-maths?atelier=4').wait_for()
        snap('book')
        go(link('cm2-maths?atelier=4'))
        btn('A1').wait_for()
        assert not errors,errors
        print(width,'ok',flush=True)
        for grade in ['ce2','cm1']:
            p.goto(base+grade+'-maths/?atelier=4')
            btn('A1').wait_for()
            go(btn('A1'))
            snap(grade+'-grid')
        p.close()
