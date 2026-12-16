"""Vérifie l’espace entre les noms de classes, y compris au changement de disposition."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/school-nav'))
out.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'), args=['--no-sandbox'])
    p=browser.new_page()
    for path in ['cm2','apprendre']:
        p.goto(base+path+'/')
        nav=p.locator('.school-level')
        nav.wait_for()
        p.evaluate('document.fonts.ready')
        for width in [320,375,520,600,640,641,680,720,768,960,1280]:
            p.set_viewport_size({'width':width,'height':750})
            nav.screenshot(path=out/(path+str(width)+'.png'))
            boxes=nav.locator('a').evaluate_all("""links=>links.map(a=>{
                const r=document.createRange();r.selectNodeContents(a);
                const t=r.getBoundingClientRect(),b=a.getBoundingClientRect();
                return [b.width,b.height,t.left,t.right,t.top,t.bottom];
            })""")
            assert len(boxes)==8
            for i,(w,h,x,right,y,bottom) in enumerate(boxes):
                assert min(w,h)>=43.9,(path,width,i,w,h)
                if i and y<boxes[i-1][5]:
                    assert x-boxes[i-1][3]>=5,(path,width,i,boxes)
        print(path,'ok')
    browser.close()
