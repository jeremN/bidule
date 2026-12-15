"""Teste les missions WebGL au toucher, à la souris et au clavier.

Les actions tournent avec une horloge accélérée et le son coupé.
SwiftShader rend uniquement les vues de contrôle. Cet essai ne mesure
ni la fluidité sur tablette ni la synchronisation avec la voix.
"""
import os
from pathlib import Path
base=os.environ.get('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
report=Path(os.environ.get('BIDULE_REPORT','/tmp/bidule-audit'))
report.mkdir(exist_ok=True,parents=True)
from playwright.sync_api import sync_playwright
import sys
plans={'ferme':['Le tracteur','Le semoir','La moissonneuse'],'chantier':['Le bulldozer','La niveleuse','Le rouleau'],'port':['Le portique','Le cavalier','Le chariot']}
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'), args=['--no-sandbox','--enable-unsafe-swiftshader'])
 for slug in sys.argv[1:] or plans:
  p=b.new_page(has_touch=True,viewport={'width':320,'height':650} if slug!='chantier' else {'width':850,'height':530},reduced_motion='reduce')
  p.set_default_timeout(60000)
  errors=[]
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.on('console',lambda m:errors.append(m.text[:180]) if m.type=='error' and 'net::' not in m.text else None)
  p.route('https://**',lambda r:r.abort())
  p.add_init_script('''const raf=window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame=cb=>{
    const d=window.__bidule;
    if(!d)return raf(cb);
    if(!window.draw) {
      window.draw=cb;
      window.now=performance.now();
      window.frame=()=>{cb(window.now+=380)};
      window.real=d.renderer.render.bind(d.renderer);
      window.timer=setTimeout.bind(window);
      window.setTimeout=(f,t,...a)=>timer(f,t===350?1:t,...a);
      window.preview=()=>{d.renderer.render=real;frame();d.renderer.render=()=>{}};
      return 0
    }
    if(cb===window.draw)return 0;
    return raf(cb)
  }''')
  p.goto(base+slug+'/?debug&fast',timeout=90000)
  p.wait_for_function('!!window.draw',polling=100)
  p.evaluate('preview()')
  p.locator('#play').tap()
  p.locator('#mute').tap()
  banner=p.locator('.mission-banner')
  before=p.locator('.card:visible').count()
  def snap(k):
   p.evaluate('for(let i=0;i<6;i++)frame();preview()')
   p.wait_for_timeout(300)
   p.screenshot(path=report/(slug+'-'+k+'.png'))
   assert p.evaluate("""[...document.querySelectorAll('.top>*:not(.spacer),.mission-banner,.sheet,.on-mission .dock .card')].filter(e=>e.getBoundingClientRect().width && getComputedStyle(e).visibility==='visible').every(e=>{let r=e.getBoundingClientRect();return r.left>=-1 && r.right<=innerWidth+1 && r.bottom<=innerHeight+1})"""),k
  banner.tap()
  assert p.locator('.card:visible').count()==3
  snap('start')
  def card(i):return p.locator('.card').filter(has_text=plans[slug][i])
  card(2).tap()
  assert 'mission-hint' in card(0).get_attribute('class')
  for i,name in enumerate(plans[slug]):
   if i==1:banner.tap()
   assert p.locator('.mission-past').count()==i
   if i==0:card(i).tap()
   elif i==1:card(i).press('Enter')
   else:card(i).click()
   assert p.locator('#sName').is_visible()
   if i==0:snap('focus')
   p.locator('#go').tap()
   assert p.locator('#go').is_disabled()
   p.evaluate("""async()=>{for(let i=0;i<420 && document.body.classList.contains('busy');i++){frame();if(i%3===0)await new Promise(r=>timer(r,3))}}""")
   assert p.locator('#goTxt').inner_text()==('Suite' if i<2 else 'Rejouer'),(errors,p.locator('#goTxt').inner_text())
   if i==2:snap('end')
   p.locator('#go').tap()
   print(slug,name,'ok',flush=True)
  assert p.locator('.mission-past').count()==0
  p.locator('#back').tap()
  assert p.locator('.card:visible').count()==before
  card(2).tap()
  assert not banner.is_visible()
  p.locator('#back').tap()
  assert banner.is_visible()
  assert not errors,errors
  p.close()
