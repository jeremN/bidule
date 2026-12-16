"""Parcours tactile, clavier et souris de découverte du monde et anglais CP."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/cpworld'))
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
        trails=json.loads(subprocess.check_output(['node','--input-type=module','-e',
            "import {trails} from './src/components/cpDiscovery.ts';console.log(JSON.stringify(trails))"]))
        p.add_init_script("window.lines=[];speechSynthesis.speak=u=>lines.push([u.text,u.lang])")
        p.goto(base+'cp/')
        p.evaluate("v=>localStorage.setItem('bidule.voice',v)",'off' if phone else 'on')
        go(p.get_by_text('Monde et anglais',exact=True))
        snap('hub')
        go(link('cp-decouverte?theme=1'))
        def status():return p.get_by_role('status').inner_text()
        for topic,trail in enumerate(trails):
            for i,t in enumerate(trail['tasks']):
                p.get_by_text(t['prompt'],exact=True).first.wait_for()
                if not phone:
                    btn('Réécouter').click()
                    assert p.evaluate('lines.at(-1)')==[t['prompt'],t.get('lang','fr-FR')]
                snap(str(topic)+'-'+str(i))
                go(btn('Indice'))
                assert status()==t['hint']
                if 'adjust' in t:
                    go(btn('Vérifier'))
                    assert 'Monte' in status()
                    for _ in range(5):go(btn('+ 1 °C'))
                    go(btn('Vérifier'))
                    assert 'Redescends' in status()
                    go(btn('− 1 °C'))
                    go(btn('Vérifier'))
                else:
                    def pick(n):go(btn(t['choices'][n]))
                    pick((t['path'][0]+1)%len(t['choices']))
                    assert status()==t['hint']
                    if len(t['path'])>1:
                        pick(t['path'][0])
                        go(btn('Annuler'))
                    for n in t['path']:pick(n)
                assert status()==t['result'],status()
                if i==3:snap('finish'+str(topic))
                if i<3:
                    go(btn('Suite →'))
                    if topic==0 and i==0:p.reload()
                elif topic<5:go(p.get_by_text('Thème suivant →',exact=True))
        assert bool(p.evaluate('window.lines.length'))==(not phone)
        assert p.evaluate("Array.from({length:6},(_,i)=>localStorage.getItem('bidule.cp.world.'+i)).every(v=>v==='4')")
        go(p.get_by_text('Retour au CP',exact=True))
        p.locator('[aria-label="Découverte du monde et anglais"]').get_by_text('Terminé',exact=False).first.wait_for()
        link('carnet').click()
        link('cp-decouverte?theme=5').wait_for()
        snap('book')
        go(link('cp-decouverte?theme=5'))
        btn('Le coton').wait_for()
        assert not errors,errors
        print(width,'ok',flush=True)
        p.close()
