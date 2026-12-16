"""Contrôle du garage compilé sous Chromium, avec rendu WebGL logiciel."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

url = os.getenv('BIDULE_URL', 'http://127.0.0.1:4232/bidule/').rstrip('/') + '/engins/'
report = Path(os.getenv('BIDULE_REPORT', '/tmp/engins'))
report.mkdir(exist_ok=True, parents=True)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'),
                                 args=['--no-sandbox', '--enable-unsafe-swiftshader'])
    page = browser.new_page(viewport={'width':320,'height':650}, has_touch=True, reduced_motion='reduce')
    page.set_default_timeout(60000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('console', lambda m: errors.append(m.text[:180]) if m.type=='error' and 'net::' not in m.text else None)
    page.route('https://fonts.**', lambda r: r.abort())
    page.goto(url, wait_until='domcontentloaded')
    action = page.locator('.earth-action')
    slider = page.locator('.manual input')
    canvas = page.locator('.model canvas')
    def photo(name):
        page.wait_for_timeout(280)
        assert not errors, errors
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        assert page.locator('.machines button').evaluate_all(
            'buttons=>buttons.every(b=>b.offsetWidth>=44 && b.offsetHeight>=44)')
        page.screenshot(path=report / (name+'.png'))
    page.wait_for_selector('.earth-action:enabled')
    photo('mobile')
    action.tap()
    photo('start')
    session = page.context.new_cdp_session(page)
    bounds = canvas.bounding_box()
    for x in [55,110,215,None]:
        session.send('Input.dispatchTouchEvent', {
            'type':'touchStart' if x==55 else 'touchEnd' if not x else 'touchMove',
            'touchPoints':[] if not x else [{'x':x,'y':bounds['y']+100}]})
    page.wait_for_selector('.earth-steps li:nth-child(2)[aria-current]')
    action.tap()
    photo('dig')
    slider.press('End')
    photo('loaded')
    action.press('Enter')
    slider.evaluate("el=>{el.focus()}")
    for _ in range(6):
        slider.press('PageUp')
    photo('tip')
    slider.press('End')
    page.get_by_text('Rejouer').tap()
    page.set_viewport_size({'width':1024,'height':768})
    page.emulate_media(reduced_motion='no-preference')
    action.click()
    page.wait_for_selector('.earth-steps li:nth-child(2)[aria-current]')
    photo('tablet')
    page.locator('.reset').click()
    page.wait_for_selector('.earth-steps li:first-child[aria-current]')
    page.get_by_text('Jeu libre').click()
    models = page.locator('.machines nav button')
    assert models.count()==18
    for i in range(18):
        model = models.nth(i)
        model.click()
        page.wait_for_function('name=>document.querySelector(".manual h2").textContent===name',arg=model.inner_text().strip())
        slider.evaluate('''input=>{
            const set=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;
            for(const v of [0,100]){
                set.call(input,v);
                input.dispatchEvent(new Event('input',{bubbles:true}));
            }
            document.querySelector('.machine-actions button').click();
        }''')
        assert slider.input_value()=='100'
        photo('model-'+str(i))
    action.click()
    page.get_by_text('Jeu libre').click()
    assert models.last.get_attribute('aria-pressed')=='true'
    photo('return')
    browser.close()
    print('5 étapes, 18 modèles, retour au jeu libre OK')
