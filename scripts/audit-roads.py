"""Parcours tactile, clavier et souris des circuits et reprise des créations."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/roads'))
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
        p.goto(base+'ateliers/')
        p.locator('.atlas-books').wait_for()
        snap('hub')
        go(link('circuits'))
        grid=p.locator('.road-grid')
        grid.wait_for()
        snap('empty')
        def cell(i):return grid.locator('button').nth(i)
        def path():return p.evaluate("JSON.parse(localStorage.getItem('bidule.track.new')).path")
        box=grid.bounding_box()
        def pos(i):
            return dict(x=box['x']+(i%5+.5)*box['width']/5,y=box['y']+(i//5+.5)*box['height']/5)
        route=[6,7,8,13,18]
        if phone:
            cdp=p.context.new_cdp_session(p)
            def touch(event,points):cdp.send('Input.dispatchTouchEvent',dict(type=event,touchPoints=points))
            touch('touchStart',[pos(6)])
            for i in [8,18]:touch('touchMove',[pos(i)])
            touch('touchEnd',[])
        else:
            p.mouse.move(**pos(6))
            p.mouse.down()
            for i in route[1:]:p.mouse.move(**pos(i),steps=5)
            p.mouse.up()
        assert path()==route,path()
        go(cell(0))
        assert path()==route
        go(btn('Bus'))
        go(btn('▶ Rouler'))
        snap('ride')
        go(btn('■ Arrêter'))
        go(btn('▶ Rouler'))
        p.get_by_text('Arrivée !',exact=True).wait_for()
        snap('arrived')
        for i in [17,16,11,6]:go(cell(i))
        assert path()==route+[17,16,11,6],path()
        go(btn('Tracteur'))
        go(btn('Annuler'))
        go(btn('Refaire'))
        go(btn('Effacer'))
        assert path()==[]
        go(btn('Annuler'))
        p.reload()
        p.get_by_text('La boucle est fermée !',exact=True).wait_for()
        snap('loop')
        go(btn('▶ Rouler'))
        p.get_by_text('Arrivée !',exact=True).wait_for()
        go(btn('Garder'))
        p.wait_for_url('**/*circuit=road-*')
        go(link('carnet'))
        link('circuits?circuit=').wait_for()
        snap('book')
        go(link('circuits?circuit='))
        p.get_by_text('La boucle est fermée !',exact=True).wait_for()
        assert btn('Tracteur').get_attribute('aria-pressed')=='true'
        go(btn('Annuler'))
        assert 'Reviens au départ' in p.get_by_role('status').inner_text()
        go(cell(6))
        go(btn('Voiture'))
        go(btn('Garder'))
        go(p.get_by_text('Nouveau circuit',exact=True))
        p.get_by_text('Touche une case pour partir.',exact=True).wait_for()
        assert p.evaluate("JSON.parse(localStorage.getItem('bidule.circuits'))[0].vehicle")==0
        assert not errors,errors
        print(width,'ok',flush=True)
        p.close()
