"""Parcours tactile, clavier et souris de français CP et reprise des créations."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/cpfrench'))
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
        lessons=json.loads(subprocess.check_output(['node','--input-type=module','-e',
            "import {readings,units} from './src/components/cpFrench.ts';console.log(JSON.stringify(readings.map(l=>({...l,parts:units(l.word)}))))"]))
        p.add_init_script("window.lines=[];speechSynthesis.speak=u=>lines.push(u.text)")
        p.goto(base+'apprendre/')
        p.evaluate("v=>localStorage.setItem('bidule.voice',v)",'off' if phone else 'on')
        for section in ['moyenne','grande','apprendre']:
            go(link(section))
            p.locator('.school-level a[aria-current=page][href*="/'+section+'"]').wait_for()
        snap('menu')
        go(link('cp'))
        p.locator('.atlas-books').wait_for()
        snap('hub')
        go(link('cp-francais?lecon=1'))
        def status():return p.get_by_role('status').inner_text()
        def tile(name):return p.locator('.cp-tiles').get_by_role('button',name=name,exact=True)
        for i,l in enumerate(lessons):
            word=l['word']
            parts=l['parts']
            tile(word[1]).wait_for()
            go(tile('a' if word[1]!='a' else 'i'))
            assert l['cue'] in status()
            go(btn('Indice'))
            if i==0:snap('blend')
            go(tile(word[1]))
            tile(parts[0]).wait_for()
            go(tile(parts[-1]))
            assert l['cue'] in status()
            go(btn('Indice'))
            if i==0:snap('syllable')
            for s in parts:go(tile(s))
            go(btn('Suite →'))
            if i==0:p.reload()
            btn(l['other']).wait_for()
            p.locator('.cp-sentence div button').first.click()
            go(btn(l['other']))
            assert 'Relis' in status()
            if i in (0,2,4):snap('read'+str(i))
            go(btn(word))
            go(btn('Suite →'))
            go(btn(word))
            assert 'Compare' in status()
            if i==3:snap('verb')
            go(btn(l['verb']))
            go(btn('Suite →'))
            field=p.locator('.cp-sheet input')
            field.fill('zz')
            go(btn('Vérifier'))
            assert 'lettre' in status()
            field.fill('')
            go(btn('Indice'))
            if i==2:snap('model')
            if phone:
                for c in word:go(tile(c))
            else:field.fill(word)
            go(btn('Vérifier'))
            go(btn('Suite →'))
            go(btn('Cacher et écrire'))
            line=l['line']
            if phone:
                for w in line[:-1].split(' '):go(tile(w))
            else:field.fill(line[:-1])
            go(btn('Vérifier'))
            assert 'point' in status()
            if i==5:snap('write')
            go(tile('.'))
            field.press('Enter')
            assert 'majuscule' in status()
            if i==0:snap('final')
            if i<5:go(p.get_by_text('Leçon suivante →',exact=True))
        assert bool(p.evaluate('window.lines.length'))==(not phone)
        assert p.evaluate("Array.from({length:6},(_,i)=>localStorage.getItem('bidule.cp.fr.'+i)).every(v=>v==='5')")
        go(p.get_by_text('Retour au CP',exact=True))
        p.get_by_text('Terminé',exact=False).first.wait_for()
        assert p.get_by_text('Terminé',exact=False).count()==6
        go(link('carnet'))
        link('cp-francais?lecon=6').wait_for()
        snap('book')
        go(link('cp-francais?lecon=6'))
        tile('o').wait_for()
        assert not errors,errors
        print(width,'ok',flush=True)
        p.close()
