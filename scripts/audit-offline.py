"""Réseau coupé, chargement à froid et mise à jour du site avec un serveur isolé."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from functools import partial
from tempfile import TemporaryDirectory
from threading import Thread
import os,shutil,subprocess
from playwright.sync_api import sync_playwright
out=Path(os.getenv('BIDULE_REPORT','/tmp/offline'))
out.mkdir(exist_ok=True,parents=True)

class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
    def end_headers(self):
        self.send_header('Cache-Control','no-store')
        super().end_headers()

with TemporaryDirectory() as temp,sync_playwright() as pw:
    root=Path(temp)/'bidule'
    shutil.copytree('dist/client',root)
    def rebuild():
        subprocess.run(['node','--input-type=module','-e',
            "import {buildWorker} from './scripts/offline.mjs';await buildWorker(process.argv[1])",str(root)],check=True)
    server=ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=temp))
    Thread(target=server.serve_forever,daemon=True).start()
    base='http://127.0.0.1:'+str(server.server_port)+'/bidule/'
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'), args=['--no-sandbox','--enable-unsafe-swiftshader'])
    ctx=browser.new_context(viewport={'width':320,'height':700},has_touch=True,reduced_motion='reduce')
    errors=[]
    def page():
        tab=ctx.new_page()
        tab.set_default_timeout(45000)
        tab.on('pageerror',lambda e:errors.append(str(e)))
        return tab
    p=page()
    def state(name):
        try:p.locator('.offline-pack[data-state='+name+']').wait_for()
        except Exception:
            print(p.locator('.offline-pack').inner_text(),errors,flush=True)
            raise
    def snap(name):
        panel=p.locator('.offline-pack')
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
        assert panel.locator('button').evaluate_all("bs=>bs.every(b=>b.offsetHeight>=44&&b.offsetWidth>=44)")
        panel.screenshot(path=out/(name+'.png'))
    def release():
        return p.evaluate("caches.keys().then(keys=>keys.filter(k=>k.startsWith('bidule-offline:')))")
    def offline(route):
        response=p.goto(base+route)
        assert response.from_service_worker and response.ok,route
    p.goto(base+'parents/')
    state('absent')
    snap('start')
    p.locator('.first-name').fill('Lou')
    p.evaluate("localStorage.setItem('bidule.busStop','4');localStorage.setItem('bidule.voice','off')")
    p.locator('.offline-pack button').tap()
    state('ready')
    snap('ready')
    first=release()
    assert len(first)==1
    assert p.evaluate("async k=>(await (await caches.open(k)).keys()).length",first[0])==sum(f.is_file() and f.name!='sw.js' for f in root.rglob('*'))
    print('Version 1 installée',first,flush=True)
    ctx.set_offline(True)
    p.close()
    p=page()
    offline('')
    p.locator('.welcome').wait_for()
    offline('famille/')
    p.locator('.family-themes button').last.tap()
    assert 'chaussettes' in p.locator('.family-sheet:visible h2').inner_text()
    offline('inventer/?livre=t1210')
    p.get_by_text('1 / 4',exact=True).wait_for()
    p.locator('.forward').tap()
    p.get_by_text('2 / 4',exact=True).wait_for()
    offline('mission/animals')
    p.locator('.instruction').wait_for()
    offline('veterinaire/#english')
    p.locator('#play').tap()
    p.locator('.mission-banner').wait_for()
    assert 'Find the dog' in p.locator('.mission-banner').inner_text()
    offline('parents/')
    state('ready')
    assert p.locator('.first-name').input_value()=='Lou'
    snap('offline')
    print('Démarrage à froid et navigation hors ligne OK',flush=True)
    ctx.set_offline(False)
    p.set_viewport_size({'width':960,'height':750})
    (root/'edition.txt').write_text('v2')
    rebuild()
    (root/'edition.txt').write_text('incomplet')
    p.locator('.offline-pack button').press('Enter')
    state('failed')
    snap('failure')
    assert first==release()
    print('Mise à jour incomplète écartée',flush=True)
    (root/'edition.txt').write_text('v3')
    rebuild()
    p.locator('.offline-pack button').press('Enter')
    state('waiting')
    snap('waiting')
    other=page()
    other.goto(base+'lire/')
    p.locator('.offline-pack button').press('Enter')
    p.get_by_text('Ferme les autres onglets',exact=False).wait_for()
    other.close()
    with p.expect_navigation():p.locator('.offline-pack button').press('Enter')
    state('ready')
    assert first!=release() and len(release())==1
    assert p.locator('.first-name').input_value()=='Lou'
    assert p.evaluate("localStorage.getItem('bidule.busStop')")=='4'
    ctx.set_offline(True)
    assert p.evaluate("fetch('./../edition.txt').then(r=>r.text())")=='v3'
    offline('inventer/?livre=t1210')
    p.get_by_text('2 / 4',exact=True).wait_for()
    print('Version 3 appliquée, réglages, progression et reprise OK',flush=True)
    ctx.set_offline(False)
    assert p.evaluate("async ([k,url])=>(await caches.open(k)).delete(url)",[release()[0],base+'edition.txt'])
    p.goto(base+'parents/')
    state('missing')
    p.locator('.offline-pack button').tap()
    state('ready')
    ctx.set_offline(True)
    assert p.evaluate("url=>fetch(url).then(r=>r.text())",base+'edition.txt')=='v3'
    assert not errors,errors
    print('Réparation de la copie locale OK',flush=True)
    browser.close()
    server.shutdown()
