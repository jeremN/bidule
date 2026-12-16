"""Vérifie le lien du menu vers le parcours en anglais et le retour, sans accès externe."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/english'))
out.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'), args=['--no-sandbox','--enable-unsafe-swiftshader'])
    p=browser.new_page(viewport={'width':320,'height':650},has_touch=True,reduced_motion='reduce')
    p.route('https://**',lambda route:route.abort() if not route.request.url.startswith(base) else route.continue_())
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.set_default_timeout(60000)
    p.goto(base+'anglais/')
    p.wait_for_function('document.querySelector(".english-worlds a")')
    links=p.locator('.english-worlds a')
    assert links.count()==8
    assert links.evaluate_all("as=>as.every(a=>a.hash==='#english'&&a.offsetHeight>=44&&a.offsetWidth>=44)")
    assert p.locator('.library a').count()==10
    assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
    p.screenshot(path=out/'english-menu.png',full_page=True)
    p.locator('a[href="#word-games"]').tap()
    p.wait_for_function('document.querySelector("#word-games").getBoundingClientRect().top < innerHeight')
    links.first.tap()
    p.locator('#play').wait_for()
    assert p.locator('#play').inner_text()=='Jouer en anglais'
    p.locator('#play').tap()
    assert 'Find the dog.' in p.locator('.mission-banner').inner_text()
    p.locator('.top .home').tap()
    links.first.wait_for()
    assert p.url.rstrip('/')==base+'anglais'
    assert not errors,errors
    print('Menu, accès direct et retour OK')
    browser.close()
