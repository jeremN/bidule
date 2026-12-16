"""Parcours tactile, clavier et souris de français CE1."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/ce1fr'))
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
            "import {tales} from './src/components/ce1French.ts';console.log(JSON.stringify(tales))"]))
        p.add_init_script("window.lines=[];speechSynthesis.speak=u=>lines.push(u.text)")
        p.goto(base+'apprendre/')
        p.evaluate("v=>localStorage.setItem('bidule.voice',v)",'off' if phone else 'on')
        go(link('cp'))
        go(link('ce1'))
        p.locator('.atlas-books').wait_for()
        snap('hub')
        go(link('ce1-francais?recit=1'))
        def status():return p.get_by_role('status').inner_text()
        for i,t in enumerate(tales):
            for j,quiz in enumerate([t['literal'],t['infer']]):
                p.get_by_text(quiz['ask'],exact=True).wait_for()
                if not phone:p.locator('.ce-controls .atlas-replay').click()
                go(btn('Cacher le récit'))
                go(btn(quiz['answers'][(quiz['key']+1)%3]))
                assert t['lines'][quiz['line']] in p.locator('.proof').inner_text()
                if j==0:snap('read'+str(i))
                go(btn(quiz['answers'][quiz['key']]))
                assert status()==quiz['why']
                go(btn('Suite →'))
                if i==0 and j==0:p.reload()
            go(btn(t['events'][1]))
            assert 'avant' in status()
            go(btn('Indice'))
            for event in t['events']:go(btn(event))
            go(btn('Suite →'))
            go(btn('Vérifier'))
            assert status()==t['rule']
            if i==0:snap('fix')
            for n,pair in enumerate(t['fix']):
                b=p.locator('.ce-fix button').nth(n)
                if b.inner_text()==pair[1]:go(b)
            go(btn('Vérifier'))
            go(btn('Suite →'))
            field=p.locator('textarea')
            field.fill('il chante')
            go(btn('Me relire'))
            assert 'majuscule' in status()
            field.fill('Il chante')
            go(btn('Me relire'))
            assert 'point' in status()
            field.fill('')
            for w in [t['starts'][0],t['words'][0],'.']:go(btn(w))
            go(btn('Me relire'))
            go(btn('Modifier'))
            field.fill('Le piaf imagine une autre aventure.')
            if i==2:snap('write')
            go(btn('Me relire'))
            with p.expect_download() as save:
                go(btn('Télécharger'))
            assert save.value.path().read_text()==t['title']+' — Ma suite\n\nLe piaf imagine une autre aventure.\n'
            go(btn('J’ai relu'))
            assert 'Le piaf imagine' not in p.evaluate('JSON.stringify(localStorage)')
            if i==5:snap('done')
            else:go(p.get_by_text('Récit suivant →',exact=True))
        assert bool(p.evaluate('window.lines.length'))==(not phone)
        assert p.evaluate("Array.from({length:6},(_,i)=>localStorage.getItem('bidule.ce1.fr.'+i)).every(v=>v==='5')")
        go(p.get_by_text('Retour au CE1',exact=True))
        link('carnet').click()
        link('ce1-francais?recit=6').wait_for()
        snap('book')
        go(link('ce1-francais?recit=6'))
        btn('J’invente').wait_for()
        go(btn('J’invente'))
        assert p.locator('textarea').input_value()==''
        assert not errors,errors
        print(width,'ok',flush=True)
        p.close()
