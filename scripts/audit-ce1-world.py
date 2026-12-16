"""Parcours tactile, clavier et souris de découverte du monde et anglais CE1."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/ce1world'))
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
        series,chats,rules,motifs=json.loads(subprocess.check_output(['node','--input-type=module','-e',
            "import {series,chats,rules,motifs} from './src/components/ce1Discovery.ts';console.log(JSON.stringify([series,chats,rules,motifs]))"]))
        p.add_init_script("window.lines=[];speechSynthesis.speak=u=>lines.push([u.text,u.lang])")
        p.goto(base+'ce1/')
        p.evaluate("v=>localStorage.setItem('bidule.voice',v)",'off' if phone else 'on')
        go(p.get_by_text('Monde et anglais',exact=True))
        snap('hub')
        go(link('ce1-decouverte?theme=1'))
        def status():return p.get_by_role('status').inner_text()
        for topic in range(5):
            for i in range(4):
                p.locator('.cp-sheet').wait_for()
                snap(str(topic)+'-'+str(i))
                if topic<3:
                    dates=series[topic]['dates']
                    if not i:
                        go(btn(dates[2]))
                        assert 'Compare' in status()
                        go(btn(dates[0]))
                        go(btn('Annuler'))
                        for date in dates:go(btn(date))
                    else:
                        t=series[topic]['probes'][i-1]
                        go(btn(dates[i-1]))
                        p.locator('.ce-zoom').wait_for()
                        go(btn(t['answers'][(t['key']+1)%3]))
                        assert status()==t['hint']
                        go(btn(t['answers'][t['key']]))
                        assert status()==t['why']
                elif topic==3:
                    c=chats[i]
                    if not phone:
                        btn('Réécouter').click()
                        assert p.evaluate('lines.at(-1)')==[c['ask'],'en-GB']
                    go(btn(c['replies'][(c['correct']+1)%3]))
                    assert status()==c['translation']
                    go(btn(c['replies'][c['correct']]))
                    go(btn(c['ask']))
                    assert status()==c['translation']
                else:
                    for n in sorted(set(rules[i])):go(btn(motifs[n]))
                    go(btn(motifs[7]))
                    assert 'pointillé' in status()
                    go(btn(motifs[0]))
                    go(btn('Annuler'))
                    for n in rules[i]:go(btn(motifs[n]))
                    assert 'prête' in status()
                if i==3:snap('finish'+str(topic))
                if i<3:
                    go(btn('Suite →'))
                    if topic==0 and i==0:p.reload()
                elif topic<4:go(p.get_by_text('Thème suivant →',exact=True))
        assert bool(p.evaluate('window.lines.length'))==(not phone)
        assert p.evaluate("Array.from({length:5},(_,i)=>localStorage.getItem('bidule.ce1.world.'+i)).every(v=>v==='4')")
        go(p.get_by_text('Retour au CE1',exact=True))
        p.locator('[aria-label="Découverte du monde et anglais"]').get_by_text('Terminé',exact=False).first.wait_for()
        link('carnet').click()
        link('ce1-decouverte?theme=5').wait_for()
        snap('book')
        go(link('ce1-decouverte?theme=5'))
        go(p.locator('summary').first)
        p.locator('details[open] .ce-strip').wait_for()
        assert not errors,errors
        print(width,'ok',flush=True)
        p.close()
