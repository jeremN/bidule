"""Parcours tactile, clavier et souris de français CM1."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/cm1fr'))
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
            "import {stories as tales} from './src/components/cm1French.ts';console.log(JSON.stringify(tales))"]))
        p.add_init_script("window.lines=[];speechSynthesis.speak=u=>lines.push(u.text)")
        p.goto(base+'apprendre/')
        p.evaluate("v=>localStorage.setItem('bidule.voice',v)",'off' if phone else 'on')
        go(link('cp'))
        go(link('cm1'))
        link('cm1-francais?recit=1').wait_for()
        snap('hub')
        go(link('cm1-francais?recit=1'))
        def status():return p.get_by_role('status').inner_text()
        for i,t in enumerate(tales):
            p.locator('.ce-story img').wait_for()
            assert p.locator('.ce-story img').evaluate('img=>img.naturalWidth>0')
            if not phone:p.locator('.ce-controls .atlas-replay').click()
            go(btn('Cacher le récit'))
            go(btn(t['answers'][(t['key']+1)%3]))
            assert status()==t['hint']
            snap('read'+str(i))
            go(btn(t['answers'][t['key']]))
            go(btn('Suite →'))
            if not i:p.reload()
            def select(n):go(btn(t['lines'][n]))
            a,b=t['proof']
            wrong=next(j for j in range(len(t['lines'])) if j not in t['proof'])
            select(b)
            go(btn('Vérifier'))
            assert 'deux passages' in status()
            select(wrong)
            go(btn('Vérifier'))
            assert 'Un de ces' in status()
            select(a)
            assert 'Retire' in status()
            select(wrong)
            select(a)
            snap('proof'+str(i))
            go(btn('Vérifier'))
            assert status()==t['explanation']
            go(btn('Suite →'))
            go(btn('Vérifier'))
            assert status()==t['rule']
            for n,pair in enumerate(t['parts']):
                button=p.locator('.ce-fix button').nth(n)
                if button.inner_text()==pair[1]:go(button)
            go(btn('Vérifier'))
            snap('voice'+str(i))
            go(btn('Suite →'))
            if i==0:p.reload()
            go(p.locator('.cm-notes summary'))
            assert t['lines'][a] in p.locator('.cm-notes').inner_text()
            field=p.locator('textarea')
            field.fill('Je sors. Je souris.')
            go(btn('Me relire'))
            assert 'trois phrases' in status()
            first='Je sors. Je souris. Je cours.'
            field.fill(first)
            if i==0:snap('draft')
            go(btn('Me relire'))
            go(p.locator('.ce-review button').first)
            go(btn('Modifier'))
            assert field.input_value()==first
            final='Je sors. Je souris. Je cours vers mon ami.'
            field.fill(final)
            go(btn('Me relire'))
            assert btn('J’ai relu').is_disabled()
            go(p.locator('.cm-notes summary'))
            assert p.locator('.cm-notes .ce-copy').inner_text()==first
            assert p.locator('.ce-review [aria-pressed=true]').count()==0
            for b in p.locator('.ce-review button').all():go(b)
            snap('review'+str(i))
            with p.expect_download() as save:
                go(btn('Télécharger'))
            assert save.value.path().read_text()==t['title']+' — Mon texte\n\n'+final+'\n'
            go(btn('J’ai relu'))
            assert 'Je sors' not in p.evaluate('JSON.stringify(localStorage)')
            if i==5:snap('done')
            else:go(p.get_by_text('Récit suivant →',exact=True))
        assert bool(p.evaluate('window.lines.length'))==(not phone)
        assert p.evaluate("Array.from({length:6},(_,i)=>localStorage.getItem('bidule.cm1.fr.'+i)).every(v=>v==='5')")
        go(p.get_by_text('Retour au CM1',exact=True))
        link('carnet').click()
        link('cm1-francais?recit=6').wait_for()
        snap('book')
        go(link('cm1-francais?recit=6'))
        btn('Je rédige').wait_for()
        go(btn('Je rédige'))
        assert p.locator('textarea').input_value()==''
        assert not errors,errors
        print(width,'ok',flush=True)
        p.close()
