"""Parcours de lecture, marque-pages, interruptions de voix et ancien embranchement."""
from pathlib import Path
import json,os,subprocess
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/albums'))
out.mkdir(exist_ok=True,parents=True)
books=json.loads(subprocess.check_output(['node','--input-type=module','-e',
    "import {albums} from './src/components/albums.ts';console.log(JSON.stringify(albums))"]))
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'), args=['--no-sandbox'])
    for voice in [True,False]:
        p=browser.new_page(viewport={'width':320,'height':650} if voice else {'width':960,'height':750},
            has_touch=True,reduced_motion='reduce')
        errors=[]
        p.set_default_timeout(7000)
        p.route('https://fonts.**',lambda route:route.abort())
        p.on('pageerror',lambda e: errors.append(str(e)))
        p.on('console',lambda m:errors.append(m.text[:180]) if m.type=='error' and 'net::' not in m.text else None)
        p.add_init_script("window.lines=[];speechSynthesis.speak=line=>{lines.push(line);line.onstart?.()}")
        p.goto(base+'lire/')
        p.evaluate("localStorage.setItem('bidule.voice',"+("'on'" if voice else "'off'")+")")
        def hit(el):
            el.first.tap() if voice else el.first.press('Enter')
        def snap(name):
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"),name
            assert p.locator('.reader button').evaluate_all("bs=>bs.every(b=>b.offsetWidth>=44&&b.offsetHeight>=44)"),name
            p.screenshot(path=out/(name+('' if voice else '-tab')+'.png'),full_page=True)
        assert p.locator('.shelf a.world').count()==9
        snap('shelf')
        nextpage=p.locator('.forward')
        for book in books:
            key=book['id']
            p.goto(base+'livre/'+key+'/')
            for n,lines in enumerate(book['pages']):
                p.get_by_text(f'{n+1} / 4',exact=True).wait_for()
                if n==1:
                    p.reload()
                    p.get_by_text('2 / 4',exact=True).wait_for()
                assert p.locator('.story-copy').text_content().strip()==' '.join(lines)
                if voice:
                    p.locator('.story-copy .spoken').wait_for()
                    assert p.evaluate('lines.at(-1).text')==lines[0]
                    p.evaluate('lines.at(-1).onend()')
                    p.locator('.story-copy>span.spoken:nth-child(2)').wait_for()
                    assert p.evaluate('lines.at(-1).text')==lines[1]
                    if book['kind']=='lecture':
                        words=p.locator('.short-lines button')
                        hit(words)
                        hit(words.last)
                        p.evaluate('lines.at(-2).onend()')
                        assert p.locator('button.spoken').inner_text()==words.last.inner_text()
                else:
                    assert not p.locator('.listen,.short-lines button').count()
                snap(key+str(n))
                if n<3: hit(nextpage)
            assert p.locator('.story-end a').get_attribute('href').rstrip('/').endswith(book['world'])
        p.goto(base+'carnet/')
        p.locator('a[href*="/livre/"]').first.wait_for()
        assert p.locator('a[href*="/livre/"]').count()==6
        p.goto(base+'livre/toc-toc/')
        hit(nextpage)
        hit(p.locator('.fork button').last)
        hit(nextpage)
        hit(nextpage)
        p.get_by_text('5 / 5',exact=True).wait_for()
        hit(p.locator('.story-end button'))
        p.locator('.fork').wait_for()
        assert not errors,errors
        print('OK',p.viewport_size,flush=True)
        p.close()
    browser.close()
