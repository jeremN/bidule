"""Parcours tactile, clavier et souris de mathématiques CE1."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/ce1maths'))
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
          import {buildNumbers,operations,plan,groups,slices} from './src/components/ce1Maths.ts';
          console.log(JSON.stringify([buildNumbers,operations.map(({a,b,sign})=>({
            actions:plan(a,b,sign).map(s=>s.action.index),sign,goal:a+b*sign})),groups,slices]));
        """]))
        p.add_init_script("window.lines=[];speechSynthesis.speak=u=>lines.push(u.text)")
        p.goto(base+'ce1/')
        p.evaluate("v=>localStorage.setItem('bidule.voice',v)",'off' if phone else 'on')
        go(p.get_by_text('Maths',exact=True))
        snap('hub')
        go(link('ce1-maths?atelier=1'))
        def status():return p.get_by_role('status').inner_text()
        def answer(n):
            field=p.get_by_label('Ma réponse')
            field.fill('0')
            go(btn('Vérifier'))
            assert 'Vérifie' in status(),status()
            field.fill(str(n))
            field.press('Enter')
        for track,group in enumerate(tracks):
            for i,t in enumerate(group):
                p.locator('.cp-steps [aria-current=step]').filter(has_text=str(i+1)).wait_for()
                if track==0:
                    go(btn('Indice'))
                    if i==0:
                        go(btn('Ajouter 10'))
                        go(btn('Retirer 10'))
                        go(btn('Vérifier'))
                        assert 'colonne' in status()
                    for value in [100,10,1]:
                        for _ in range(t//value if value==100 else t//value%10):go(btn('Ajouter '+str(value)))
                    if t==1000:
                        snap('thousand')
                        go(btn('Grouper 10 centaines'))
                    go(btn('Vérifier'))
                elif track==1:
                    if i>2:
                        right=t['sign']==1
                        go(btn('Soustraire' if right else 'Additionner'))
                        assert status()
                        go(btn('Additionner' if right else 'Soustraire'))
                    for j,k in enumerate(t['actions']):
                        opts=p.locator('.ce-options button')
                        if j==0:
                            go(opts.nth((k+1)%3))
                            assert 'colonne' in status()
                            go(btn('Indice'))
                        if j==1:snap('calc'+str(i))
                        go(opts.nth(k))
                    answer(t['goal'])
                elif track==2:
                    if i==0:
                        go(btn('Assiette 1'))
                        go(btn('Retirer'))
                        go(btn('Assiette 1'))
                        go(btn('Ajouter'))
                    for k in range(t['each']):
                        for j in range(t['plates']):
                            slot=1 if i==3 and k==2 and j==2 else j+1
                            go(btn('Assiette '+str(slot)))
                    if i==3:
                        assert 'inégales' in status()
                        go(btn('Retirer'))
                        go(btn('Assiette 1'))
                        go(btn('Ajouter'))
                        go(btn('Assiette 3'))
                    if i in [0,5]:snap('piles'+str(i))
                    answer(t['plates']*t['each'] if i<3 else t['each'])
                else:
                    go(btn(('3' if t['parts']==2 else '2')+' parts'))
                    assert 'nombre' in status()
                    go(btn(str(t['parts'])+' parts'))
                    for j in range(t['take']):go(btn('Part '+str(j+1)))
                    top=p.get_by_label('Numérateur')
                    bottom=p.get_by_label('Dénominateur')
                    top.fill(str(t['parts']))
                    bottom.fill(str(t['take']))
                    go(btn('Vérifier'))
                    assert 'bas' in status()
                    bottom.fill(str(t['parts']))
                    go(btn('Vérifier'))
                    assert 'haut' in status()
                    top.fill(str(t['take']))
                    if i in [0,5]:snap('fraction'+str(i))
                    go(btn('Vérifier'))
                if i==5:snap('final'+str(track))
                if i<5:
                    go(btn('Suite →'))
                    if track==0 and i==0:p.reload()
                elif track<3:go(p.get_by_text('Atelier suivant →',exact=True))
        assert bool(p.evaluate('window.lines.length'))==(not phone)
        assert p.evaluate("Array.from({length:4},(_,i)=>localStorage.getItem('bidule.ce1.math.'+i)).every(v=>v==='6')")
        go(p.get_by_text('Retour au CE1',exact=True))
        link('carnet').click()
        link('ce1-maths?atelier=3').wait_for()
        snap('book')
        go(link('ce1-maths?atelier=3'))
        btn('Assiette 1').wait_for()
        assert not errors,errors
        print(width,'ok',flush=True)
        p.close()
