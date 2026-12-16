"""Projet de collège, téléchargement, oral et reprise des 16 étapes."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/cm2project'))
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
            elif b.evaluate('el=>el.tagName')=='BUTTON':b.press('Enter')
            else:b.click()
        def btn(name):return p.get_by_role('button',name=name,exact=True)
        def link(path):return p.locator('a[href*="/'+path+'"]').first
        p.add_init_script("window.lines=[];speechSynthesis.speak=u=>lines.push([u.text,u.lang])")
        p.goto(base+'cm2/')
        p.evaluate("localStorage.setItem('bidule.voice','on')")
        go(p.get_by_text('Mon projet',exact=True))
        snap('menu')
        go(p.locator('.atlas-books a[href*="cm2-culture"]').first)
        first=int(phone)
        for t,keys in enumerate([[0,1,2,1],[2,first,1,2],[None,0,first,2],[1,None,2,0]]):
            for i,key in enumerate(keys):
                sheet=p.locator('.cp-sheet')
                sheet.wait_for()
                snap(f'{t}-{i}')
                go(btn('Indice'))
                status=sheet.locator('[role=status]')
                assert status.inner_text()
                buttons=sheet.locator('.ce-options button')
                if t==1:
                    go(buttons.nth(key))
                    go(btn('Valider mon choix'))
                    if i==3:
                        with p.expect_download() as dl:go(sheet.locator('a[download]'))
                        text=dl.value.path().read_text()
                        assert text.startswith('Au loin') and text.count('CC0')==2
                        assert ('Homer' in text.split('\n\n')[1])==phone,text
                        assert 'Fuji' in text and 'requins' in text
                elif t==2 and i==0:
                    go(buttons.first)
                    assert 'Welcome' in status.inner_text()
                    for n in [3,1,0,2]:go(buttons.nth(n))
                    go(sheet.locator('.atlas-replay').last)
                    line,lang=p.evaluate('lines.at(-1)')
                    assert lang=='en-GB' and ('sharks' in line.split('.')[1])==phone,(line,lang)
                elif t==3 and i==1:
                    controls=sheet.locator('.ce-signs button')
                    for n in [0,1,2]:go(controls.nth(n))
                    go(btn('Vérifier mon sac'))
                    assert 'Retire' in status.inner_text()
                    go(controls.nth(1))
                    go(btn('Vérifier mon sac'))
                    assert 'manque' in status.inner_text()
                    go(controls.nth(3))
                    go(btn('Vérifier mon sac'))
                else:
                    go(sheet.locator('.atlas-replay').first)
                    assert p.evaluate('lines.at(-1)[1]')==('en-GB' if t==2 else 'fr-FR')
                    go(buttons.nth((key+1)%3))
                    assert buttons.nth(key).is_enabled()
                    go(buttons.nth(key))
                snap(f'done{t}-{i}')
                if i==1:
                    go(p.get_by_text('Mon carnet',exact=True))
                    go(p.locator('a[href*="cm2-culture"]').nth(t))
                    p.locator('.cp-steps [aria-current=step]').get_by_text('3',exact=True).wait_for()
                elif i<3:go(btn('Suite →'))
                elif t<3:go(p.get_by_text('Thème suivant →',exact=True))
                else:go(p.get_by_text('Retour au CM2',exact=True))
        p.locator('.atlas-books a[href*="cm2-culture"]').first.wait_for()
        assert p.get_by_text('Terminé · Rejouer',exact=True).count()==4
        print(width,'ok',flush=True)
        p.close()
    browser.close()
