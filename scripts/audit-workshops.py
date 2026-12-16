"""Parcours tactile, clavier et souris des ateliers et reprise des créations."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/studios'))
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
        p.add_init_script("""window.tones=[];const osc=AudioContext.prototype.createOscillator;
          AudioContext.prototype.createOscillator=function(){
            const o=osc.call(this);const start=o.start;
            o.start=function(t){tones.push([o.frequency.value,t]);start.call(o,t)};return o
          }""")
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
        p.goto(base)
        p.evaluate("""()=>{
          localStorage.setItem('bidule.voice','off');
          localStorage.setItem('bidule.tunes',JSON.stringify([{id:'air-123',keys:[0,7]}]));
          localStorage.setItem('bidule.drawings',JSON.stringify([{id:'art-123',strokes:[{ink:'#ff0088',size:14,points:'50,10 80,180'}]}]));
        }""")
        go(link('ateliers'))
        p.locator('.atlas-books').wait_for()
        snap('hub')
        go(link('creer'))
        paper=p.locator('svg.paper')
        paper.wait_for()
        for tool,x,y in [('Rond',.2,.35),('Carré',.5,.65),('Triangle',.5,.32),('Tampon piaf',.78,.65)]:
            go(btn(tool))
            box=paper.bounding_box()
            pos={'x':int(box['width']*x),'y':int(box['height']*y)}
            if phone:paper.tap(position=pos)
            else:paper.click(position=pos)
        go(btn('Annuler'))
        go(btn('Rétablir'))
        assert paper.locator(':scope > g:first-of-type > *').count()==4
        snap('draw')
        if not phone:
            go(btn('Pinceau'))
            paper.press('ArrowRight')
            paper.press('Space')
            box=paper.bounding_box()
            p.mouse.move(box['x']+40,box['y']+100)
            p.mouse.down()
            p.mouse.move(box['x']+180,box['y']+220,steps=10)
            p.mouse.up()
        with p.expect_download() as dl:go(btn('Télécharger'))
        assert 'pen-target' not in dl.value.path().read_text()
        go(btn('Garder'))
        p.wait_for_url('**/*dessin=art-*')
        go(link('carnet'))
        go(link('creer?dessin=art-123'))
        paper.locator('path[stroke="#ff0088"]').wait_for()
        go(btn('Nouvelle feuille'))
        p.wait_for_timeout(250)
        assert not p.evaluate("localStorage.getItem('bidule.draft.art-123')==='[]'")
        go(link('ateliers'))
        go(link('composer'))
        for label in ['Do','Mi','Sol','Do aigu','Flûte','Lent','Cloche','Rapide']:go(btn(label))
        p.evaluate('tones=[]')
        go(btn('▶ Écouter'))
        btn('■ Arrêter').wait_for()
        btn('▶ Écouter').wait_for()
        tones=p.evaluate('tones')
        assert len(tones)==12 and 0.6<tones[-1][1]-tones[0][1]<1.1,tones
        snap('music')
        go(btn('Garder'))
        p.wait_for_url('**/*air=air-*')
        p.reload()
        p.locator('.score span[style]').first.wait_for()
        assert btn('Cloche').get_attribute('aria-pressed')=='true'
        assert btn('Rapide').get_attribute('aria-pressed')=='true'
        go(link('carnet'))
        go(link('composer?air=air-123'))
        p.locator('.score span[style]').first.wait_for()
        assert btn('Bois').get_attribute('aria-pressed')=='true'
        assert btn('Modéré').get_attribute('aria-pressed')=='true'
        assert not errors,errors
        print(width,'ok',flush=True)
        p.close()
