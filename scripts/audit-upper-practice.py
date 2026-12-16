"""Contrôle des gestes cursifs et des problèmes de grande section."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/upper-practice'))
out.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'), args=['--no-sandbox'])
    for hard in [False,True]:
        p=browser.new_page(viewport={'width':960,'height':750} if hard else {'width':320,'height':650},
            has_touch=True,reduced_motion='no-preference' if hard else 'reduce')
        errors=[]
        p.set_default_timeout(12000)
        p.route('https://fonts.**',lambda route:route.abort())
        p.on('pageerror',lambda e: errors.append(str(e)))
        p.on('console',lambda m:errors.append(m.text[:180]) if m.type=='error' and 'net::' not in m.text else None)
        p.add_init_script("window.lines=[];speechSynthesis.speak=line=>lines.push(line.text)")
        p.goto(base+'grande/')
        p.evaluate("""hard=>{
          localStorage.setItem('bidule.level',hard?'plus':'easy');
          localStorage.setItem('bidule.voice',hard?'off':'on')
        }""",hard)
        def snap(name):
            p.wait_for_timeout(120)
            assert not errors,errors
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),name
            assert p.evaluate("""[...document.querySelectorAll('button:enabled,a[href]')].every(b=>{
                const r=b.getBoundingClientRect();return Math.min(r.width,r.height)>=43.9
            })"""),name
            p.screenshot(path=out/(name+('-plus' if hard else '')+'.png'),full_page=True)
        def go(button):
            if hard:button.press('Enter')
            else:button.tap()
        def finish(game):
            p.locator('.bravo-bird').wait_for()
            saved=p.evaluate("id=>localStorage.getItem('bidule.'+id)",game)
            assert saved=='1',(game,saved)
            snap(game+'-done')
            go(p.locator('.instruction button'))
            p.locator('.bravo-bird').wait_for(state='detached')
            go(p.get_by_text('‹ Activités',exact=True))
            p.locator('#lesson-'+game).wait_for()
            assert p.url.endswith('#lesson-'+game)
        snap('catalogue')
        go(p.locator('#lesson-cursive'))
        board=p.locator('.writing-pad svg')
        board.wait_for()
        snap('cursive')
        go(p.get_by_text('Un petit pas →'))
        assert int(board.get_attribute('aria-valuenow'))>0
        go(p.get_by_text('↺ Effacer'))
        assert board.get_attribute('aria-valuenow')=='0'
        session=p.context.new_cdp_session(p)
        def touch(kind,point=None):
            session.send('Input.dispatchTouchEvent',{'type':'touch'+kind,'touchPoints':[point] if point else []})
        def trace(letter):
            print(letter,hard,flush=True)
            if not p.locator('.letter-shelf').count():snap('blocked-'+letter)
            go(p.locator('.letter-shelf').get_by_text(letter,exact=True))
            board.scroll_into_view_if_needed()
            paths=board.locator('[data-stroke]')
            for part in range(paths.count()):
                coords=paths.nth(part).evaluate("""el=>{
                  const len=el.getTotalLength(),n=Math.ceil(len/3);
                  return Array.from({length:n+1},(_,i)=>{
                    const {x,y}=el.getPointAtLength(i*len/n).matrixTransform(el.getScreenCTM());
                    return {x,y};
                  })
                }""")
                if hard:
                    for _ in range(60):
                        board.press('ArrowRight')
                        if p.locator('.bravo-bird').count() or p.get_by_text('Suite →').count():break
                    break
                touch('Start',coords[0])
                for i,point in enumerate(coords[1:],1):
                    if len(coords)>6 and i==len(coords)//2:
                        touch('End')
                        assert int(board.get_attribute('aria-valuenow'))>0
                        touch('Start',coords[i-1])
                    touch('Move',point)
                touch('End')
                p.wait_for_timeout(80)
                if part==0 and len(coords)>3 and letter in ('i','t'):snap('lift-'+letter)
            assert board.get_attribute('aria-valuenow')==board.get_attribute('aria-valuemax'),letter
        for i,letter in enumerate('eit'):
            trace(letter)
            if i<2:
                go(p.get_by_text('Suite →'))
                p.locator('.letter-shelf').wait_for()
                assert p.evaluate("localStorage.getItem('bidule.cursive')===null")
                assert board.get_attribute('aria-valuenow')=='0',board.get_attribute('aria-valuenow')
        finish('cursive')
        if not hard:
            go(p.locator('#lesson-cursive'))
            for letter in 'louam':
                trace(letter)
                go(p.get_by_text('Suite →') if letter!='u' else p.locator('.instruction button'))
            go(p.get_by_text('‹ Activités',exact=True))
        for game in ['burrow','busStop']:
            print(game,hard,flush=True)
            go(p.locator('#lesson-'+game))
            tasks=([(1,4),(1,6),(1,3)] if hard else [(1,1),(1,3),(1,2)]) if game=='burrow' else (
                [(4,9),(3,7),(4,10)] if hard else [(1,3),(2,3),(2,5)])
            for index,(moves,total) in enumerate(tasks):
                p.locator('.gs-scene').wait_for()
                if not index:snap(game)
                for _ in range(moves):go(p.locator('.gs-actions button').last)
                dots=p.locator('.gs-dots button')
                assert dots.count()==(10 if hard else 6)
                if index==0:
                    snap(game+'-answer')
                    go(p.locator('.gs-actions button').last)
                    go(p.get_by_text('Un indice'))
                    go(dots.first)
                    go(dots.first)
                for n in range(total):go(dots.nth(n))
                go(p.locator('.gs-actions button').last)
                if index<2:go(p.get_by_text('Suite →'))
            finish(game)
        p.goto(base+'parents/')
        p.locator('a[href*="feuilles-gs"]').click()
        p.wait_for_selector('.sheet-line')
        snap('sheets')
        if hard:
            p.pdf(path=out/'famille.pdf',prefer_css_page_size=True,print_background=True)
        assert not errors,errors
        p.close()
    browser.close()
