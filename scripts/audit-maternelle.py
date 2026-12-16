"""Contrôle les écrans d’entrée de la maternelle avec Playwright et Chromium."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

base = os.environ.get('BIDULE_URL', 'http://127.0.0.1:4232/bidule/').rstrip('/') + '/'
report = Path(os.environ.get('BIDULE_REPORT', '/tmp/bidule-audit'))
report.mkdir(exist_ok=True, parents=True)
measure = """() => ({
    overflow:document.documentElement.scrollWidth-innerWidth,
    small:[...document.querySelectorAll('button:enabled,a[href]')].flatMap(b=>{
        const {width:w,height:h}=b.getBoundingClientRect();
        return w && h && Math.min(w,h)<43.9 ? [b.className+':'+(b.ariaLabel||b.innerText).slice(0,15)+' '+Math.round(w)+'x'+Math.round(h)] : [];
    })
})"""
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'), args=['--no-sandbox'])
    p = browser.new_page(viewport={'width':360,'height':740},has_touch=True,reduced_motion='reduce')
    p.set_default_timeout(12000)
    errors = []
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.route('https://**', lambda r:r.abort() if not r.request.url.startswith(base) else r.continue_())
    illustrations = {}
    checks = 0
    issues = []
    for section in ['apprendre','moyenne','grande']:
        assert p.goto(base+section+'/').ok
        p.locator('.library a').first.wait_for()
        p.evaluate("localStorage.setItem('bidule.voice','off')")
        games = p.locator('.library a').evaluate_all("links=>links.map(a=>a.pathname.split('/').filter(Boolean).pop())")
        assert len(set(games)) == len(games)
        pictures = p.locator('.library a').evaluate_all("links=>links.map(a=>a.querySelector('.art').innerHTML)")
        for game,picture in zip(games,pictures,strict=True):
            assert picture and picture not in illustrations, (game,illustrations.get(picture))
            illustrations[picture] = game
        print(section,len(games),flush=True)
        for level,width,height in [('easy',360,740),('plus',320,640)]:
            p.set_viewport_size({'width':width,'height':height})
            p.evaluate("s=>localStorage.setItem('bidule.level',s)",level)
            for game in games:
                card = p.locator('#lesson-'+game)
                card.evaluate('a=>a.click()')
                p.locator('.game-nav').wait_for()
                p.wait_for_function("() => document.querySelector('.instruction')?.innerText.trim() || document.querySelector('main canvas')")
                p.evaluate('document.fonts.ready.then(()=>true)')
                result = p.evaluate(measure)
                if result['overflow']>0 or result['small']:
                    issues.append((game,level,result))
                    print(game,level,result,flush=True)
                if os.environ.get('BIDULE_SHOTS')=='all' or game in os.environ.get('BIDULE_SHOTS','').split(','):
                    p.screenshot(path=report/(game+level+'.png'),full_page=True)
                checks+=1
                p.locator('.game-nav a').first.evaluate('a=>a.click()')
                card.wait_for()
                assert p.url.endswith('#lesson-'+game), p.url
            print(section,level,checks,flush=True)
    print(checks,'écrans',len(issues),'à examiner',errors)
    assert not errors and not issues
