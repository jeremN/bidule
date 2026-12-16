"""Parcours grande section, découverte tactile et défi au clavier."""
from pathlib import Path
import os,json,re,subprocess
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/upper-words'))
out.mkdir(exist_ok=True,parents=True)
data=json.loads(subprocess.check_output(['node','--input-type=module','-e',
    "import {pen,words} from './src/components/upperWords.ts';console.log(JSON.stringify({pen,words}))"]))
games=['soundHunt','joinParts','movable','scripts','retell']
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
        p.goto(base+'apprendre/')
        p.evaluate("""hard=>{
          localStorage.setItem('bidule.level',hard?'plus':'easy');
          localStorage.setItem('bidule.voice',hard?'off':'on');
          localStorage.setItem('bidule.count','7');
          localStorage.setItem('bidule.wagon','4');
        }""",hard)
        def snap(name):
            p.wait_for_timeout(120)
            assert not errors,errors
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),name
            p.screenshot(path=out/(name+('-plus' if hard else '')+'.png'),full_page=True)
        def go(button):
            if hard:button.press('Enter')
            else:button.tap()
        go(p.get_by_text('Grande section',exact=True))
        p.locator('#lesson-movable').wait_for()
        snap('catalogue')
        for game in games:
            print(game,hard,flush=True)
            go(p.locator('#lesson-'+game))
            p.locator('.gs-work').wait_for()
            snap(game)
            if game=='movable' and hard:
                # Check the widest tray even if this round randomly drew a short word.
                p.set_viewport_size({'width':320,'height':650})
                widths=p.locator('.gs-tiles').evaluate('''el=>{
                  const clone=el.cloneNode(true)
                  while(clone.children.length<6)clone.append(clone.firstElementChild.cloneNode(true))
                  el.after(clone)
                  const sizes=Array.from(clone.children,b=>b.getBoundingClientRect().width)
                  clone.remove()
                  return sizes
                }''')
                assert min(widths)>=44,widths
                p.set_viewport_size({'width':960,'height':750})
            rounds=p.locator('.gs-work .steps i').count()
            for step in range(rounds):
                prompt=p.locator('.instruction').inner_text()
                if game=='soundHunt':
                    sound,word=re.findall('« (.*?) »',prompt)
                    pos=next(i for i,s in enumerate(data['words'][word]) if sound in s)
                    bank=p.locator('.gs-sounds button')
                    if not step:go(bank.nth((pos+1)%bank.count()))
                    go(bank.nth(pos))
                elif game in ('joinParts','movable'):
                    word=p.locator('.gs-picture').get_attribute('aria-label').split(' ')[1]
                    if hard:assert word not in prompt.lower() and not p.locator('.gs-model').inner_text()
                    units=list(word) if game=='movable' else data['words'][word]
                    bank=p.locator('.gs-tiles button:enabled')
                    if not step:
                        go(bank.first)
                        go(p.locator('.gs-actions button').first)
                    for index,unit in enumerate(units):
                        button=bank.filter(has_text=re.compile('^'+unit.upper()+'$')).first
                        if not step and not index and not hard:
                            button.drag_to(p.locator('.gs-slots'))
                            assert p.locator('.gs-slots span').first.inner_text()==unit.upper()
                        else:go(button)
                    go(p.get_by_text('Vérifier ✓',exact=True))
                elif game=='scripts':
                    letter=p.locator('.gs-samples strong').first.inner_text().lower()
                    go(p.locator('.gs-bank button').filter(has_text=re.compile('^'+letter+'$')))
                    if not step:snap('cursive')
                    i=p.locator('.gs-bank .gs-pen').evaluate_all('(paths,d)=>paths.findIndex(path=>path.getAttribute("d")===d)',data['pen'][letter])
                    assert i>=0
                    go(p.locator('.gs-bank button').nth(i))
                    if not step:snap('trace')
                else:
                    for _ in range(3):
                        for b in p.locator('.gs-strip button').all():
                            if b.is_disabled():continue
                            go(b)
                            if b.is_disabled() or p.locator('.gs-actions').count():break
                    go(p.get_by_text('J’ai raconté !',exact=True))
                    if hard:go(p.get_by_text('J’ai raconté !',exact=True))
                if step+1<rounds:go(p.get_by_text('Suite →',exact=True))
            p.locator('.bravo-bird').wait_for()
            assert p.evaluate("id=>localStorage.getItem('bidule.'+id)",game)=='1'
            if not hard:assert p.evaluate('lines.length>0')
            go(p.locator('.instruction button'))
            p.locator('.bravo-bird').wait_for(state='detached')
            go(p.get_by_text('‹ Activités',exact=True))
            p.locator('#lesson-'+game).wait_for()
        assert p.evaluate("localStorage.getItem('bidule.wagon')==='4'&&localStorage.getItem('bidule.count')==='7'")
        p.evaluate("localStorage.setItem('bidule.review.movable','1')")
        p.goto(base+'carnet/')
        p.locator('.again-list a[href*="movable"]').wait_for()
        p.goto(base+'parents/')
        go(p.get_by_text('GS',exact=True))
        p.locator('.cycle summary').first.click()
        assert p.locator('.cycle details[open] .grade-links a').count()>=5
        assert not errors,errors
        p.close()
    browser.close()
