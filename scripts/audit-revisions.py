"""Contrôle du carnet et des choix de découverte, au doigt simulé et au clavier."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/revisions'))
out.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'), args=['--no-sandbox'])
    for width in [320,960]:
        p=browser.new_page(viewport={'width':width,'height':750},has_touch=True,
            reduced_motion='reduce' if width==320 else 'no-preference')
        p.route('https://fonts.**',lambda route:route.abort())
        errors=[]
        p.set_default_timeout(10000)
        p.on('pageerror',lambda e: errors.append(str(e)))
        p.on('console',lambda m:errors.append(m.text[:180]) if m.type=='error' and 'net::' not in m.text else None)
        p.add_init_script("window.lines=[];speechSynthesis.speak=u=>lines.push(u.text)")
        p.goto(base+'carnet/')
        def hit(el):
            el.tap() if width==320 else el.press('Enter')
        def choose(topic):hit(p.locator('.interest-grid').get_by_role('button',name=topic,exact=True))
        def suggestion(id):p.locator('.discovery-pick a[href*="/mission/'+id+'"]').wait_for()
        def snap(stage):
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),stage
            assert p.locator('.interest-grid button,.notebook-picks a,.discovery-pick a').evaluate_all("bs=>bs.every(b=>b.offsetHeight>=44&&b.offsetWidth>=44)")
            p.screenshot(path=out/(str(width)+stage+'.png'),full_page=True)
        p.locator('.interest-grid').wait_for()
        assert p.locator('.interest-grid button').count()==6
        assert not p.locator('.again-list').count()
        choose('Animaux')
        suggestion('babies')
        choose('Engins')
        suggestion('words')
        assert 'Engins' in p.evaluate("lines.at(-1)")
        snap('first')
        p.reload()
        suggestion('words')
        choose('Engins')
        suggestion('babies')
        p.evaluate("""()=>{
          for(const [i,key] of ['words','animals','sky','busStop','sudoku','mirror'].entries()){
            localStorage.setItem('bidule.'+key,'1')
            localStorage.setItem('bidule.series.'+key,'1')
            localStorage.setItem('bidule.review.'+key,String(Date.now()-10000+i*500))
          }
        }""")
        p.reload()
        p.locator('.again-list a[href*="animals"]').wait_for()
        assert p.locator('.again-list a').count()==5
        snap('due')
        hit(p.locator('.again-list a[href*="animals"]'))
        p.locator('.instruction').wait_for()
        p.goto(base+'apprendre/')
        p.locator('#lesson-animals .review').wait_for()
        p.goto(base+'parents/')
        select=p.get_by_role('combobox',name='Découvertes')
        p.locator('.profile-row').wait_for()
        select.select_option('grande')
        hit(p.get_by_text('Choisir les thèmes →',exact=True))
        suggestion('burrow')
        p.evaluate("()=>{Storage.prototype.setItem=()=>{throw Error('disabled')}}")
        choose('Nature')
        p.locator('.my-interests [role=alert]').wait_for()
        assert p.locator('.interest-grid button[aria-pressed=true]').count()==1
        assert not errors,errors
        print('OK',width,flush=True)
        p.close()
    browser.close()
