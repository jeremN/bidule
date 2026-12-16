"""Vallée et expériences au CM2."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/cm2science'))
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
        import json,subprocess
        data=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
          import * as d from './src/components/cm2Inquiry.ts';
          console.log(JSON.stringify([d.history,d.travel,...d.labs.map(l=>[null,...l.questions])]));
        """]))
        p.add_init_script("window.lines=[];speechSynthesis.speak=u=>lines.push(u.text)")
        p.goto(base+'cm2/')
        p.evaluate("localStorage.setItem('bidule.voice','on')")
        go(p.get_by_text('Enquêtes',exact=True))
        snap('menu')
        go(p.locator('.atlas-books a[href*="cm2-sciences"]').first)
        for t,theme in enumerate(data):
            for i,q in enumerate(theme):
                sheet=p.locator('.cp-sheet')
                sheet.wait_for()
                snap(f'{t}-{i}')
                if t<2:
                    for n in [1,2]:go(sheet.locator('.ce-signs button').nth(n))
                if t==1:assert sheet.locator('tbody tr').last.locator('td').first.inner_text()=='45 min'
                if i==0:
                    go(sheet.locator('.atlas-replay'))
                    p.wait_for_function('window.lines.length>0')
                if q:
                    go(btn('Indice'))
                    buttons=sheet.locator('.ce-options button')
                    go(buttons.nth((q['key']+1)%len(q['answers'])))
                    assert sheet.locator('[role=status]').inner_text()==q['hint']
                    go(buttons.nth(q['key']))
                    assert sheet.locator('[role=status]').inner_text()==q['why']
                else:
                    controls=sheet.locator('.ce-signs button')
                    for n,msg in [(None,'identiques'),(3-t,'Teste'),(t-2,'Deux choses'),(3-t,'Une seule')]:
                        if n!=None:go(controls.nth(n))
                        go(btn('Tester'))
                        assert msg in sheet.locator('[role=status]').inner_text(),msg
                snap(f'done{t}-{i}')
                if i==1:
                    go(p.get_by_text('Mon carnet',exact=True))
                    go(p.locator('a[href*="cm2-sciences"]').nth(t))
                    p.locator('.cp-steps [aria-current=step]').get_by_text('3',exact=True).wait_for()
                elif i<3:go(btn('Suite →'))
                elif t<3:go(p.get_by_text('Thème suivant →',exact=True))
                else:go(p.get_by_text('Retour au CM2',exact=True))
        p.locator('.atlas-books a[href*="cm2-sciences"]').first.wait_for()
        assert p.get_by_text('Terminé · Rejouer',exact=True).count()==4
        print(width,'ok',flush=True)
        p.close()
    browser.close()
