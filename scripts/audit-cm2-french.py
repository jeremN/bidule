"""Parcours tactile, clavier et souris de français CM2."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/cm2fr'))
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
            "import {stories as tales} from './src/components/cm2French.ts';console.log(JSON.stringify(tales))"]))
        p.add_init_script("window.lines=[];speechSynthesis.speak=u=>lines.push(u.text)")
        p.goto(base+'apprendre/')
        p.evaluate("v=>localStorage.setItem('bidule.voice',v)",'off' if phone else 'on')
        go(link('cp'))
        go(link('cm2'))
        link('cm2-francais?recit=1').wait_for()
        snap('hub')
        go(link('cm2-francais?recit=1'))
        def status():return p.get_by_role('status').inner_text()
        for i,t in enumerate(tales):
            p.locator('.cm-cover svg image').wait_for()
            assert p.locator('.cm-cover svg image').get_attribute('href')
            for j,q in enumerate([t['shared'],t['contrast']]):
                p.locator('.cm-docs').wait_for()
                if not phone:p.locator('.cm-docs .atlas-replay').nth(j).click()
                go(btn('Masquer les textes'))
                go(btn(q['answers'][(q['key']+1)%3]))
                assert status()==q['hint']
                snap('read'+str(i)+'-'+str(j))
                go(btn(q['answers'][q['key']]))
                go(btn('Suite →'))
                if i==0 and j==0:p.reload()
            go(btn('Vérifier'))
            assert 'Texte A' in status()
            for j,doc in enumerate(t['docs']):
                go(btn(doc['lines'][(doc['quote']+1)%4]))
                go(btn('Vérifier'))
                assert 'plus précis' in status()
                go(btn(doc['lines'][doc['quote']]))
            snap('quotes'+str(i))
            go(btn('Vérifier'))
            go(btn('Suite →'))
            if not i:p.reload()
            values=['Je propose un essai.','Le premier texte décrit un avantage.','Le second souligne un risque.','Nous pouvons essayer.']
            for j,v in enumerate(values):
                go(btn('Me relire'))
                assert 'Développe' in status()
                assert p.locator('textarea').nth(j).evaluate('el=>el===document.activeElement')
                p.locator('textarea').nth(j).fill(v)
            snap('draft'+str(i))
            go(btn('Me relire'))
            go(p.locator('.ce-review button').first)
            go(btn('Modifier'))
            assert p.locator('textarea').last.input_value()==values[3]
            final='Nous pouvons consulter les deux groupes.'
            p.locator('textarea').last.fill(final)
            go(btn('Me relire'))
            assert btn('J’ai relu').is_disabled()
            go(p.locator('.cm-notes summary'))
            assert values[3] in p.locator('.cm-notes .ce-copy').inner_text()
            assert p.locator('.ce-review [aria-pressed=true]').count()==0
            for b in p.locator('.ce-review button').all():go(b)
            snap('review'+str(i))
            with p.expect_download() as save:
                go(btn('Télécharger'))
            text=save.value.path().read_text()
            assert text.endswith(final+'\n') and values[3] not in text
            for doc in t['docs']:
                assert doc['author'] in text and doc['lines'][doc['quote']] in text
            go(btn('J’ai relu'))
            assert 'Je propose un essai' not in p.evaluate('JSON.stringify(localStorage)')
            if i==5:snap('done')
            else:go(p.get_by_text('Dossier suivant →',exact=True))
        assert bool(p.evaluate('window.lines.length'))==(not phone)
        assert p.evaluate("Array.from({length:6},(_,i)=>localStorage.getItem('bidule.cm2.fr.'+i)).every(v=>v==='5')")
        go(p.get_by_text('Retour au CM2',exact=True))
        link('carnet').click()
        link('cm2-francais?recit=6').wait_for()
        snap('book')
        go(link('cm2-francais?recit=6'))
        go(btn('Je donne mon avis'))
        assert p.locator('textarea').first.input_value()==''
        assert not errors,errors
        print(width,'ok',flush=True)
        p.close()
