"""Parcours tactile, clavier et souris de mathématiques CP."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/cpmaths'))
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
        tracks=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
          import {problems,advice,moves,move,ready} from './src/components/cpMaths.ts';
          console.log(JSON.stringify(problems.map(group=>group.map(t=>{
            let s=t.stock;const actions=[];
            while(!ready(t,s)&&actions.length<30){
              const i=advice(t,s);actions.push(moves[i]);s=move(s,i);
            }
            return {...t,actions};
          }))));
        """]))
        p.add_init_script("window.lines=[];speechSynthesis.speak=u=>lines.push(u.text)")
        p.goto(base+'cp/')
        p.evaluate("v=>localStorage.setItem('bidule.voice',v)",'off' if phone else 'on')
        go(p.get_by_text('Maths',exact=True))
        snap('hub')
        go(link('cp-maths?atelier=1'))
        def status():return p.get_by_role('status').inner_text()
        for track,group in enumerate(tracks):
            for i,t in enumerate(group):
                p.get_by_text(t['prompt'],exact=True).first.wait_for()
                if track==3:
                    snap('story'+str(i))
                    go(btn('Retirer' if t['change']>0 else 'Ajouter'))
                    assert status()==t['help']
                    go(btn('Ajouter' if t['change']>0 else 'Retirer'))
                if i==0:
                    go(btn(t['actions'][0]))
                    go(btn('Annuler'))
                    go(btn('Repartir'))
                    if track==3:go(btn('Ajouter'))
                go(btn('Indice'))
                if i in (0,2,4):snap(str(track)+'-'+str(i))
                for j,a in enumerate(t['actions']):
                    go(btn(a))
                    if track==2 and i==2 and j==0:
                        go(btn('Indice'))
                        assert 'Retirer 1' in status(),status()
                        snap('unpack')
                options=p.locator('.cp-tiles button')
                assert options.count()==3
                goal=str(t['goal'])
                go(next(b for b in options.all() if b.inner_text()!=goal))
                assert 'Compte' in status()
                go(btn(goal))
                assert goal+' pommes' in status()
                if i==4:snap('finish'+str(track))
                if i<4:
                    go(btn('Suite →'))
                    if track==0 and i==0:p.reload()
                elif track<3:go(p.get_by_text('Atelier suivant →',exact=True))
        assert bool(p.evaluate('window.lines.length'))==(not phone)
        assert p.evaluate("Array.from({length:4},(_,i)=>localStorage.getItem('bidule.cp.math.'+i)).every(v=>v==='5')")
        go(p.get_by_text('Retour au CP',exact=True))
        p.locator('[aria-label="Mathématiques"]').get_by_text('Terminé',exact=False).first.wait_for()
        link('carnet').click()
        link('cp-maths?atelier=3').wait_for()
        snap('book')
        go(link('cp-maths?atelier=3'))
        btn('Ajouter 1').wait_for()
        assert not errors,errors
        print(width,'ok',flush=True)
        p.close()
