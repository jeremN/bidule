"""Parcours tactiles et clavier du laboratoire sur la compilation GitHub Pages."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

url=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/bidule-science'))
out.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'), args=['--no-sandbox'])
    p=browser.new_page(viewport={'width':320,'height':660}, has_touch=True,reduced_motion='reduce')
    p.set_default_timeout(12000)
    p.route('https://fonts.**',lambda route:route.abort())
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.on('console',lambda m:errors.append(m.text[:180]) if m.type=='error' and 'net::' not in m.text else None)
    p.add_init_script('''window.lines=[];window.speechSynthesis.speak=line=>lines.push(line.text)''')
    def photo(name):
        p.wait_for_timeout(120)
        assert not errors,errors
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),name
        p.screenshot(path=out/(name+'.png'),full_page=True)
    p.goto(url+'apprendre/')
    p.locator('.lab-entry').tap()
    cards=p.locator('.lab-hub .world')
    cards.first.wait_for()
    assert cards.count()==13
    photo('index')
    for i in range(13):
        card=cards.nth(i)
        topic=card.get_attribute('id')[7:]
        print(topic,flush=True)
        card.tap()
        p.wait_for_selector('.instruction')
        if i<7:
            choices=p.locator('.lab-guesses button')
            choices.first.wait_for()
            photo(topic)
            choices.first.tap()
            p.wait_for_selector('.lab-do')
            if i==0:
                p.reload()
                p.wait_for_selector('.lab-do')
            p.locator('.lab-demo').tap()
            p.wait_for_selector('.lab-results')
            p.locator('.lab-results button').last.tap()
            choices.last.press('Enter')
            p.locator('.lab-do input').press('End')
            p.locator('.lab-results button').first.tap()
            photo(topic+'-why')
            assert p.evaluate('lines.length>0')
            p.locator('.lab-results button').last.tap()
            choices.first.wait_for()
        else:
            photo(topic)
            if topic in ('balance','changes'):
                p.locator('.lab-guesses button').first.tap()
                p.locator('.lab-practice').wait_for()
                photo(topic+'-result')
                p.locator('.lab-practice').tap()
                p.wait_for_selector('.unit-buttons' if topic=='balance' else '.temperature')
        p.get_by_text('‹ Laboratoire',exact=True).tap()
        card.wait_for()
        p.wait_for_timeout(200)
        assert card.evaluate('el=>el.getBoundingClientRect().top<innerHeight && el.getBoundingClientRect().bottom>0'),topic
    p.set_viewport_size({'width':1024,'height':768})
    p.emulate_media(reduced_motion='no-preference')
    p.evaluate("localStorage.setItem('bidule.voice','off');localStorage.setItem('bidule.level','plus');lines.length=0")
    photo('tablet')
    cards.nth(4).click()
    for _ in range(2):
        choices.first.click()
        p.locator('.lab-do button').click()
        p.wait_for_selector('.lab-results')
        if _==0:p.locator('.lab-results button').last.click()
    assert not p.evaluate('lines.length')
    photo('advanced')
    p.reload()
    p.wait_for_selector('.lab-results')
    p.get_by_text('↺ Début').click()
    choices.first.wait_for()
    p.goto(url+'mission/water/')
    p.get_by_text('‹ Activités',exact=True).wait_for()
    assert not errors,errors
    browser.close()
    print('13 expériences, 14 essais, reprise et retour OK')
