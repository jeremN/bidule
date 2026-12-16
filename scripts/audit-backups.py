"""Transfert entre navigateurs, aperçu, rétablissement et refus d’écriture."""
import json,os
from pathlib import Path
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/backups'))
out.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'), args=['--no-sandbox'])
    errors=[]
    def visit(width):
        tab=browser.new_context(viewport={'width':width,'height':750},has_touch=True,reduced_motion='reduce').new_page()
        tab.route('https://fonts.**',lambda route:route.abort())
        tab.on('pageerror',lambda e: errors.append(str(e)))
        tab.set_default_timeout(10000)
        tab.goto(base+'parents/')
        tab.locator('.profile-row').wait_for()
        return tab
    source=visit(960)
    source.evaluate("""()=>Object.assign(localStorage,{
      'bidule.profiles':'[1,0]','bidule.firstName':'Autre enfant',
      'bidule.child.1.firstName':'Noé','bidule.child.1.busStop':'4','bidule.child.1.tales':'t1211',
      'bidule.child.1.grade':'grande','bidule.child.1.interests':'1,0',
      'bidule.child.1.level':'plus','bidule.child.1.visit./ferme':'1765000000000',
      'bidule.child.1.drawings':JSON.stringify([{id:'art-123',strokes:[{size:35,ink:'piaf',points:'360,200'}]}]),
      'bidule.child.1.tunes':JSON.stringify([{id:'air-123',keys:[3,7,0]}])
    })""")
    source.reload()
    source.get_by_role('button',name='Noé · Lapin').wait_for()
    def download(tab):
        with tab.expect_download() as save:
            tab.get_by_role('button',name='Télécharger le carnet').press('Enter')
        return json.loads(save.value.path().read_text())
    data=download(source)
    assert 'Autre enfant' not in str(data) and len(data['entries'])==9
    source.locator('.backup').screenshot(path=out/'export.png')
    for width in [320,960]:
        p=visit(width)
        other=p.context.new_page()
        other.set_default_timeout(10000)
        other.route('https://fonts.**',lambda route:route.abort())
        other.goto(base+'parents/')
        other.locator('.profile-row').wait_for()
        p.locator('.first-name').fill('Mia')
        def hit(label):
            b=p.locator('.backup').get_by_role('button',name=label,exact=True)
            b.tap() if width==320 else b.press('Enter')
        def upload(obj):
            with p.expect_file_chooser() as fc:hit('Ouvrir un fichier')
            fc.value.set_files({'name':'test.json','mimeType':'application/json','buffer':json.dumps(obj).encode()})
        def snap(stage):
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
            panel=p.locator('.backup')
            assert panel.locator('button').evaluate_all("bs=>bs.every(b=>b.offsetHeight>=44&&b.offsetWidth>=44)")
            panel.screenshot(path=out/(str(width)+stage+'.png'))
        upload({**data,'entries':{'child.1.firstName':'Autre'}})
        p.locator('.backup [role=alert]').wait_for()
        assert p.locator('.first-name').input_value()=='Mia'
        upload(data)
        p.locator('.backup-preview').wait_for()
        snap('preview')
        hit('Annuler')
        assert download(p)['entries']=={'firstName':'Mia'}
        upload(data)
        hit('Restaurer ce fichier')
        p.get_by_role('button',name='Noé · Piaf').wait_for()
        assert download(p)['entries']==data['entries']
        other.get_by_role('button',name='Recharger la page').click()
        other.get_by_role('button',name='Noé · Piaf').wait_for()
        other.close()
        p.reload()
        p.get_by_role('button',name='Noé · Piaf').wait_for()
        assert p.locator('article:has(a[href*="busStop"]) strong').inner_text()=='4 parties'
        p.goto(base+'carnet/')
        p.locator('.discovery-pick a[href*="burrow"]').wait_for()
        assert p.locator('.interest-grid button[aria-pressed=true]').count()==2
        for selector in ['.my-tales a','.tune-preview','a[href*="dessin="]','a[href*="ferme"]']:
            p.locator(selector).first.wait_for()
        p.goto(base+'parents/')
        p.evaluate("""()=>{const write=Storage.prototype.setItem
          Storage.prototype.setItem=function(k,v){
            if(k.endsWith('.busStop'))throw Error('quota')
            return write.call(this,k,v)
          }}""")
        upload(data)
        hit('Restaurer ce fichier')
        p.locator('.backup [role=alert]').wait_for()
        assert download(p)['entries']==data['entries']
        hit('Annuler')
        hit('Version précédente')
        snap('undo')
        hit('Revenir à cette version')
        p.get_by_role('button',name='Mia · Piaf').wait_for()
        assert download(p)['entries']=={'firstName':'Mia'}
        p.close()
        print('OK',width,flush=True)
    assert not errors,errors
    browser.close()
