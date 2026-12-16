"""Parcours familial, consignes et impression A4 des fiches."""
from pathlib import Path
import os,json,subprocess,re
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/family'))
out.mkdir(exist_ok=True,parents=True)
sheets=json.loads(subprocess.check_output(['node','--input-type=module','-e',
    "import {family} from './src/components/family.ts';console.log(JSON.stringify(family))"]))
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'), args=['--no-sandbox'])
    for width in [320,960]:
        p=browser.new_page(viewport={'width':width,'height':750},has_touch=True,reduced_motion='reduce' if width==320 else 'no-preference')
        p.route('https://fonts.**',lambda route:route.abort())
        errors=[]
        p.set_default_timeout(10000)
        p.on('pageerror',lambda e: errors.append(str(e)))
        p.on('console',lambda m:errors.append(m.text[:180]) if m.type=='error' and 'net::' not in m.text else None)
        p.add_init_script("window.lines=[];window.notes=[];const osc=OscillatorNode.prototype.start;OscillatorNode.prototype.start=function(t){notes.push(t);osc.call(this,t)};speechSynthesis.speak=u=>lines.push(u.text);window.print=()=>window.printed=true")
        def hit(el):
            el.tap() if width==320 else el.press('Enter')
        def check_pdf(name,expected):
            assert p.evaluate("window.printed")
            path=out/(name+'.pdf')
            p.pdf(path=path,prefer_css_page_size=True,print_background=True)
            meta=subprocess.check_output(['pdfinfo',path]).decode()
            assert 'A4' in meta,meta
            assert int(re.search(r'Pages:\s+(\d+)',meta).group(1))==len(expected),meta
            extracted=subprocess.check_output(['pdftotext',path,'-']).decode().split('\f')
            for n,item in enumerate(expected):
                page=' '.join(extracted[n].split())
                assert item['title'] in page and 'À toi de dessiner' in page,(name,page)
                assert 'Imprimer' not in page
            p.evaluate("window.printed=false;dispatchEvent(new Event('afterprint'))")
        p.goto(base+'parents/')
        p.evaluate("localStorage.setItem('bidule.grade','grande');localStorage.setItem('bidule.interests','2,3')")
        hit(p.get_by_text('Fiches en famille →',exact=True))
        p.locator('.family-themes button[aria-pressed=true]:has-text("Musique")').wait_for()
        assert p.locator('select').input_value()=='2'
        for i,sheet in enumerate(sheets):
            hit(p.locator('.family-themes button').nth(i))
            active=p.locator('.family-sheet:visible')
            assert active.locator('h2').inner_text()==sheet['title']
            for j,game in enumerate(sheet['games']):
                p.locator('select').select_option(str(j))
                assert active.locator('[aria-current=true] p').inner_text()==sheet['steps'][j]
                hit(p.get_by_role('button',name='Écouter'))
                assert sheet['steps'][j] in p.evaluate("lines.at(-2)")
                assert game in p.locator('.family footer a').first.get_attribute('href')
            if i==3:
                hit(p.get_by_role('button',name='Jouer le rythme'))
                p.wait_for_function('notes.length===4')
                assert p.evaluate('notes.slice(1).every((t,i)=>Math.abs(t-notes[i]-.68)<.01)')
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
            assert p.locator('.family button,.family a,.family select').evaluate_all("bs=>bs.every(b=>b.offsetHeight>=44&&b.offsetWidth>=44)")
            p.screenshot(path=out/(str(width)+'-'+str(i)+'.png'),full_page=True)
            if width==960:
                hit(p.get_by_text('Imprimer la fiche',exact=True))
                check_pdf('fiche-'+str(i),[sheet])
        hit(p.get_by_text('Imprimer les 6 fiches',exact=True))
        check_pdf('livret-'+str(width),sheets)
        hit(p.get_by_text('‹ Carnet',exact=True))
        p.locator('.family-choice').wait_for()
        assert sheets[3]['title'] in p.locator('.family-choice').inner_text()
        hit(p.get_by_role('button',name='Engins',exact=True))
        p.evaluate("localStorage.setItem('bidule.voice','off')")
        hit(p.locator('.family-choice'))
        p.locator('.family-themes button[aria-pressed=true]:has-text("Engins")').wait_for()
        assert not p.get_by_role('button',name='Écouter').count()
        hit(p.locator('.family footer a'))
        p.locator('.instruction').wait_for()
        assert not errors,errors
        print('OK',width,flush=True)
        p.close()
    browser.close()
