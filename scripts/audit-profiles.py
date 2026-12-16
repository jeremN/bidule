"""Anciens carnets, changement de joueur et séparation des sauvegardes."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/profiles'))
out.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'), args=['--no-sandbox'])
    for width in [320,960]:
        ctx=browser.new_context(viewport={'width':width,'height':750},has_touch=True,
            reduced_motion='reduce' if width==320 else 'no-preference')
        ctx.route('https://fonts.**',lambda route:route.abort())
        errors=[]
        def page():
            tab=ctx.new_page()
            tab.set_default_timeout(10000)
            tab.on('pageerror',lambda e: errors.append(str(e)))
            tab.on('console',lambda m:errors.append(m.text[:180]) if m.type=='error' and 'net::' not in m.text else None)
            return tab
        p=page()
        def hit(el):
            el.tap() if width==320 else el.press('Enter')
        def snap(stage):
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),stage
            assert p.locator('.profile-row button').evaluate_all("bs=>bs.every(b=>b.offsetHeight>=44&&b.offsetWidth>=44)")
            p.screenshot(path=out/(str(width)+stage+'.png'))
        p.goto(base)
        p.evaluate("""()=>{Object.assign(localStorage,{'bidule.firstName':'Léa','bidule.busStop':'5',
          'bidule.voice':'off','bidule.tales':'t1011','bidule.level':'plus'})}""")
        assert not p.locator('.home-profiles').count()
        p.goto(base+'parents/')
        p.locator('.profile-row').first.wait_for()
        assert p.locator('.first-name').input_value()=='Léa'
        assert p.locator('article:has(a[href*="busStop"]) strong').inner_text()=='5 parties'
        second=page()
        second.goto(base+'composer/')
        note=second.locator('button[aria-pressed]').first
        note.wait_for()
        hit(note)
        add=p.get_by_text('+ Ajouter un profil',exact=True)
        hit(add)
        snap('choose')
        hit(p.get_by_role('button',name='Lapin',exact=True))
        p.locator('.profile-row button[aria-pressed=true]:has-text("Lapin")').wait_for()
        assert p.locator('.first-name').input_value()==''
        assert p.locator('article:has(a[href*="busStop"]) strong').inner_text()=='0 parties'
        assert p.locator('input[type=checkbox]').first.is_checked()
        p.locator('.first-name').fill('Max')
        p.reload()
        p.get_by_role('button',name='Max · Lapin').wait_for()
        snap('parents')
        hit(second.get_by_text('Garder',exact=True))
        p.wait_for_function("!!localStorage.getItem('bidule.tunes')")
        assert not p.evaluate("localStorage.getItem('bidule.child.1.tunes')")
        second.close()
        p.goto(base+'carnet/')
        p.get_by_text('Mes mondes',exact=True).wait_for()
        assert not p.locator('.my-tales,.tune-preview').count()
        p.goto(base)
        p.get_by_role('button',name='Max · Lapin').wait_for()
        snap('home')
        hit(p.get_by_role('button',name='Léa · Piaf'))
        hit(p.get_by_text('Mon carnet',exact=True))
        p.locator('.my-tales').wait_for()
        assert p.locator('.tune-preview').count()==1
        p.goto(base+'parents/')
        assert p.get_by_role('button',name='Léa · Piaf').get_attribute('aria-pressed')=='true'
        for pet in ['Renarde','Dragon','Robot','Crabe']:
            hit(add)
            hit(p.get_by_role('button',name=pet,exact=True))
        p.locator('.profile-row button[aria-pressed=true]:has-text("Crabe")').wait_for()
        assert not add.count()
        p.locator('.first-name').fill('M'*32)
        p.goto(base)
        p.locator('.home-profiles').wait_for()
        snap('six')
        p.evaluate("()=>{Storage.prototype.setItem=()=>{throw Error('disabled')}}")
        hit(p.get_by_role('button',name='Léa · Piaf'))
        p.locator('[role=alert]').wait_for()
        assert p.locator('.profile-row button[aria-pressed=true]').inner_text()=='M'*32
        assert not errors,errors
        print('OK',width,flush=True)
        ctx.close()
    browser.close()

# Les bulles des dioramas passent par le même profil que le carnet.
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'), args=['--no-sandbox','--enable-unsafe-swiftshader'])
    p=browser.new_page(viewport={'width':360,'height':750},has_touch=True,reduced_motion='reduce')
    p.route('https://fonts.**',lambda route:route.abort())
    p.set_default_timeout(60000)
    p.goto(base)
    p.evaluate("""()=>{Object.assign(localStorage,{'bidule.profiles':'[1,0]','bidule.tags':'off'})}""")
    p.goto(base+'veterinaire/')
    p.locator('#play').tap()
    button=p.locator('#tagsBtn')
    assert button.get_attribute('aria-pressed')=='false'
    button.tap()
    assert p.evaluate("localStorage.getItem('bidule.child.1.tags')")=='off'
    button.tap()
    assert p.evaluate("localStorage.getItem('bidule.child.1.tags')")=='on'
    assert p.evaluate("localStorage.getItem('bidule.tags')")=='off'
    assert p.evaluate("Number(localStorage.getItem('bidule.child.1.visit./veterinaire'))")>0
    assert not p.evaluate("localStorage.getItem('bidule.visit./veterinaire')")
    browser.close()
    print('Bulles et visite OK')
