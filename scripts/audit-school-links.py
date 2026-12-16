"""Ouverture directe d’une leçon autre que la première depuis le site statique."""
import os
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'), args=['--no-sandbox'])
    p=browser.new_page(viewport={'width':375,'height':750})
    p.set_default_timeout(6000)
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    for grade in ['cp','ce1','ce2','cm1','cm2']:
        p.goto(base+grade+'/')
        p.locator('.atlas-books').first.wait_for()
        links=p.locator('.atlas-books a[href*="=2"]').evaluate_all("aa=>aa.map(a=>[a.href,a.querySelector('h2').innerText])")
        assert len(links)>=2,(grade,links)
        for url,title in links:
            p.goto(url)
            p.locator('.cp-sheet').wait_for()
            heading=p.locator('h1').inner_text()
            if 'cp-francais' in url:assert heading.startswith('2'),heading
            else:assert heading==title,(url,heading,title)
            assert not errors,(url,errors)
        print(grade,len(links),flush=True)
    browser.close()
