"""Parcours tactile, clavier et souris de français CE2."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/ce2fr'))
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
        tales=json.loads(subprocess.check_output(['node','--input-type=module','-e',
            "import {stories as tales} from './src/components/ce2French.ts';console.log(JSON.stringify(tales))"]))
        p.add_init_script("window.lines=[];speechSynthesis.speak=u=>lines.push(u.text)")
        p.goto(base+'apprendre/')
        p.evaluate("v=>localStorage.setItem('bidule.voice',v)",'off' if phone else 'on')
        go(link('cp'))
        go(link('ce2'))
        link('ce2-francais?recit=1').wait_for()
        snap('hub')
        go(link('ce2-francais?recit=1'))
        def status():return p.get_by_role('status').inner_text()
        for i,t in enumerate(tales):
            assert p.locator('.proof strong').inner_text()==t['pronoun']
            if not phone:p.locator('.ce-controls .atlas-replay').click()
            go(btn('Cacher le récit'))
            go(btn(t['people'][(t['key']+1)%3]))
            assert t['lines'][t['at']] in p.locator('.proof').inner_text()
            snap('read'+str(i))
            go(btn(t['people'][t['key']]))
            assert status()==t['why']
            go(btn('Suite →'))
            if i==0:p.reload()
            go(btn(t['lines'][(t['proof']+1)%6]))
            assert 'précis' in status()
            go(btn('Indice'))
            snap('proof'+str(i))
            go(btn(t['lines'][t['proof']]))
            assert status()==t['reason']
            go(btn('Suite →'))
            go(btn('Vérifier'))
            assert status()==t['rule']
            snap('fix'+str(i))
            for n,pair in enumerate(t['plural']):
                b=p.locator('.ce-fix button').nth(n)
                if b.inner_text()==pair[1]:go(b)
            go(btn('Vérifier'))
            go(btn('Suite →'))
            field=p.locator('textarea')
            if i==0:p.reload()
            go(btn(t['starters'][0]))
            assert field.input_value().strip()==t['starters'][0]
            field.fill('il chante')
            go(btn('Me relire'))
            assert 'majuscule' in status()
            field.fill('Il chante.')
            go(btn('Me relire'))
            assert 'deux phrases' in status()
            field.fill('Il chante. Le piaf écoute.')
            go(btn('Me relire'))
            go(p.locator('.ce-review button').first)
            go(btn('Modifier'))
            assert field.input_value()=='Il chante. Le piaf écoute.'
            field.fill('Le piaf imagine une autre aventure. Il sourit.')
            if i==2:snap('write')
            go(btn('Me relire'))
            assert btn('J’ai relu').is_disabled()
            assert p.locator('.ce-review [aria-pressed=true]').count()==0
            for b in p.locator('.ce-review button').all():go(b)
            snap('review'+str(i))
            with p.expect_download() as save:
                go(btn('Télécharger'))
            assert save.value.path().read_text()==t['title']+' — Mon texte\n\nLe piaf imagine une autre aventure. Il sourit.\n'
            go(btn('J’ai relu'))
            assert 'Le piaf imagine' not in p.evaluate('JSON.stringify(localStorage)')
            if i==5:snap('done')
            else:go(p.get_by_text('Récit suivant →',exact=True))
        assert bool(p.evaluate('window.lines.length'))==(not phone)
        assert p.evaluate("Array.from({length:6},(_,i)=>localStorage.getItem('bidule.ce2.fr.'+i)).every(v=>v==='5')")
        go(p.get_by_text('Retour au CE2',exact=True))
        link('carnet').click()
        link('ce2-francais?recit=6').wait_for()
        snap('book')
        go(link('ce2-francais?recit=6'))
        btn('Je rédige').wait_for()
        go(btn('Je rédige'))
        assert p.locator('textarea').input_value()==''
        assert not errors,errors
        print(width,'ok',flush=True)
        p.close()
