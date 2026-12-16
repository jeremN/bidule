"""Teste les missions WebGL au toucher, à la souris et au clavier.

Les actions tournent avec une horloge accélérée et le son coupé.
SwiftShader rend uniquement les vues de contrôle. Cet essai ne mesure
ni la fluidité sur tablette ni la synchronisation avec la voix.
"""
import json
import os
from pathlib import Path
import subprocess
import sys
from playwright.sync_api import sync_playwright

english='--english' in sys.argv
if english:
 sys.argv.remove('--english')
 words=json.loads(subprocess.check_output(['node','--input-type=module','-e',
  "import {immersion} from './src/kit/immersion.js';console.log(JSON.stringify(immersion))"],
  cwd=Path(__file__).resolve().parents[1]))
base=os.environ.get('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
report=Path(os.environ.get('BIDULE_REPORT','/tmp/bidule-audit'))
report.mkdir(exist_ok=True,parents=True)
plans=json.loads(subprocess.check_output([
 'node','--input-type=module','-e',
 "import { missions } from './src/kit/missions.js'; console.log(JSON.stringify(missions))"
],cwd=Path(__file__).resolve().parents[1]))
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'), args=['--no-sandbox','--enable-unsafe-swiftshader'])
 for slug in sys.argv[1:] or (words if english else plans):
  p=b.new_page(has_touch=True,viewport={'width':320,'height':650} if slug not in ('chantier','aeroport','travaux') else {'width':850,'height':530},reduced_motion='reduce')
  if english and slug=='ville':p.set_viewport_size({'width':850,'height':530})
  print(slug,flush=True)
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
  if english:
   p.add_init_script('''window.lines=[];
     speechSynthesis.speak=u=>{lines.push([u.lang,u.text]);u.onend?.()}''')
   if slug=='maison':p.add_init_script("localStorage.setItem('bidule.voice','off')")
  p.goto(base+slug+'/?debug&fast'+('#english' if english and slug!='ferme' else ''),timeout=90000)
  p.wait_for_function('!!window.draw',polling=100)
  p.evaluate('window.__bidule.renderer.render=()=>{};frame()')
  if english:
   start=p.get_by_role('button',name='Jouer en anglais',exact=True)
   start.wait_for()
   assert start.get_attribute('id')==('play' if slug!='ferme' else None)
   assert start.bounding_box()['height']>=44
   p.evaluate('preview()')
   p.screenshot(path=report/(slug+'-entry.png'))
   assert p.locator('.start-home').inner_text()==('Mondes' if slug=='ferme' else 'Anglais')
   original=p.locator('.card b').all_text_contents()
   start.tap()
  else:
   p.locator('#play').tap()
   p.locator('#mute').tap()
  banner=p.locator('.mission-banner')
  before=p.locator('.card:visible').count()
  def snap(k):
   p.evaluate('for(let i=0;i<6;i++)frame();preview()')
   p.wait_for_timeout(300)
   p.screenshot(path=report/(slug+'-'+k+'.png'))
   clipped=p.locator('.tag.part.show span').evaluate_all('''labels=>labels.filter(label=>{
     const rect=label.getBoundingClientRect()
     return rect.left < -1 || rect.right > innerWidth+1
   }).map(label=>label.textContent)''')
   assert not clipped,(slug,k,clipped)
   assert p.evaluate("""[...document.querySelectorAll('.top>*:not(.spacer),.mission-banner,.sheet,.on-mission .dock .card')].filter(e=>e.getBoundingClientRect().width && getComputedStyle(e).visibility==='visible').every(e=>{let r=e.getBoundingClientRect();return r.left>=-1 && r.right<=innerWidth+1 && r.bottom<=innerHeight+1})"""),k
  def finish_action():
   p.evaluate("""async()=>{for(let i=0;i<420 && document.body.classList.contains('busy');i++){frame();if(i%3===0)await new Promise(r=>timer(r,3))}}""")
   assert not p.locator('#go').is_disabled(),errors
  if english:
   def spoken(text,lang='en'):
    lines=p.evaluate('lines')
    if slug=='maison':assert not lines,lines
    else:assert lines[-1][0].startswith(lang) and lines[-1][1]==text,(text,lines[-3:])
   assert p.locator('.card:visible').count()==3
   for i,(name,noun,clue,command,phrase) in enumerate(words[slug]):
    card=p.locator('.card[data-station="'+name+'"]')
    assert card.inner_text().lower()==noun
    spoken('Find the '+noun+'.')
    if i==0:
     snap('english')
     p.locator('.card[data-station="'+words[slug][1][0]+'"]').tap()
    else:banner.tap()
    spoken('Cherche '+clue+'.','fr')
    assert 'mission-hint' in card.get_attribute('class')
    p.locator('#again').tap()
    spoken('Cherche '+clue+'.','fr')
    if i==1:card.press('Enter')
    else:card.tap()
    spoken(noun+'. '+command)
    p.locator('#again').tap()
    spoken(noun+'. '+command)
    p.locator('#go').tap()
    finish_action()
    spoken('Your turn! '+phrase)
    assert p.locator('#sUse').inner_text()==phrase
    if i==2:snap('repeat')
    p.locator('#go').tap()
   spoken('Find the '+words[slug][0][1]+'.')
   p.locator('#back').tap()
   assert p.locator('.card b').all_text_contents()==original
   assert p.locator('.card:visible').count()==len(original)
   banner.tap()
   assert plans[slug]['steps'][0][1] in banner.inner_text()
   assert not errors,errors
   print(slug,'English OK',flush=True)
   p.close()
   continue
  tabs=p.locator('#destinations')
  if tabs.count():
   assert tabs.is_visible()
   snap('destinations')
  banner.tap()
  assert tabs.is_hidden()
  assert p.locator('.card:visible').count()==3
  steps=plans[slug]['steps']
  def card(i):return p.locator('.card[data-station="'+steps[i][0]+'"]')
  card(2).tap()
  assert 'mission-hint' in card(0).get_attribute('class')
  snap('start')
  pin=p.locator('.tag.name.show')
  assert pin.count()==1 and pin.inner_text()==card(0).inner_text()
  assert pin.bounding_box()['width']>=44
  for i,(name,question,result) in enumerate(steps):
   if i:
    assert question in banner.inner_text()
   if i==1:banner.tap()
   assert p.locator('.mission-past').count()==i
   if i==0:pin.tap()
   elif i==1:card(i).press('Enter')
   else:card(i).click()
   assert p.locator('#sName').is_visible()
   if i==0:snap('focus')
   else:snap(name)
   p.locator('#go').tap()
   assert p.locator('#go').is_disabled()
   if slug=='militaire' or slug=='musique':
    p.evaluate('for(let i=0;i<2;i++)frame();preview()')
    p.wait_for_timeout(225)
    p.screenshot(path=report/(slug+'-'+name+'-motion.png'))
   if slug=='dinosaures' or (slug=='jouets' and name=='roues'):
    count=4 if slug=='jouets' else i+2
    numbers=[]
    for tick in range(90):
     p.evaluate('frame()')
     number=p.locator('.tag.part.on span').all_text_contents()
     if number and number[0].isdigit() and number[0] not in numbers:
      numbers.append(number[0])
      if number[0]==str(count):
       p.evaluate('preview()')
       p.screenshot(path=report/(slug+'-count-'+number[0]+'.png'))
     if not p.locator('#go').is_disabled():break
    assert numbers==[str(n) for n in range(1,count+1)],(name,numbers,errors)
   finish_action()
   assert p.locator('#goTxt').inner_text()==('Suite' if i<2 else 'Rejouer'),(errors,p.locator('#goTxt').inner_text())
   assert p.locator('#sUse').inner_text()==result
   if i==2:snap('end')
   elif slug in ('laiterie','gaule','marche','mare','ecole','hopital','militaire','maison','musique','secours','fete','mer','potager','montagne','veterinaire','jouets','usine','boulangerie','recyclage'):snap(name+'-done')
   p.locator('#go').tap()
   print(slug,name,'ok',flush=True)
  assert p.locator('.mission-past').count()==0
  p.locator('#back').tap()
  assert p.locator('.card:visible').count()==before
  if slug in ('laiterie','gaule','marche','mare','ecole','hopital'):
   assert before==4
   p.set_viewport_size({'width':960,'height':750})
   p.wait_for_timeout(300)
   p.evaluate('() => {window.__bidule.scene.onAfterRender=(renderer,scene,camera)=>{window.viewHeight=camera.position.y;window.stats={...renderer.info.render}}}')
   snap('wide')
   print(slug,p.evaluate('window.stats'),flush=True)
   p.locator('.card').nth(3).tap()
   snap('extra')
   assert p.evaluate('window.viewHeight>0'), 'Vue sous le plateau'
   p.locator('#go').tap()
   finish_action()
   snap('extra-done')
   p.locator('#back').tap()
  if tabs.count():assert tabs.is_visible()
  if slug=='dinosaures':
   assert before==24
   p.set_viewport_size({'width':850,'height':530})
   p.wait_for_timeout(300)
   snap('island')
   card(0).tap()
   snap('wings')
   p.locator('#back').tap()
  card(2).tap()
  assert not banner.is_visible()
  if slug=='usine':
   # The second coat is blue. Check that the assembly station uses it too.
   p.locator('#back').tap()
   card(1).tap()
   p.locator('#go').tap()
   finish_action()
   p.locator('#back').tap()
   card(2).tap()
   p.locator('#go').tap()
   finish_action()
   snap('second')
   assert p.evaluate('''() => {
     const group=window.__bidule.scene.children.find(g=>g.userData.st?.id==='montage')
     let blue=false
     group.traverseVisible(o=>{if(o.material?.color?.getHex()===0x2f7de0)blue=true})
     return blue
   }'''),errors
  if slug=='secours':
   p.locator('#go').tap()
   finish_action()
   snap('replay')
  if slug=='espace':
   # Launch again after the mission. The satellite must return to the fairing first.
   p.locator('#go').tap()
   finish_action()
   p.evaluate('for(let i=0;i<20;i++)frame()')
   assert p.locator('.tag.part.show span').all_text_contents()==['le satellite']
  p.locator('#back').tap()
  assert banner.is_visible()
  assert not errors,errors
  p.close()
