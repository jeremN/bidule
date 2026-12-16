"""Vérifie les gestes BD et les articulations des huit piafs des mondes 3D."""
import base64
import os
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright

base=os.getenv('BIDULE_URL','http://127.0.0.1:4232/bidule/').rstrip('/')+'/'
out=Path(os.getenv('BIDULE_REPORT','/tmp/bidule-piaf'))
out.mkdir(exist_ok=True,parents=True)
worlds=['potager','musique','jouets','veterinaire','aquarium','eau','boulangerie','lune-mars']
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox','--enable-unsafe-swiftshader'])
    errors=[]
    def page(w,h):
        p=browser.new_page(viewport={'width':w,'height':h},has_touch=True,reduced_motion='reduce')
        p.set_default_timeout(60000)
        p.route('https://fonts.**',lambda route:route.abort())
        p.on('pageerror',lambda e: errors.append(str(e)))
        p.on('response',lambda r:errors.append(str(r.status)+' '+r.url) if r.status>=400 else None)
        p.on('console',lambda m:errors.append(m.text[:180]) if m.type=='error' and 'net::' not in m.text else None)
        p.add_init_script("localStorage.setItem('bidule.voice','off')")
        return p
    if not sys.argv[1:]:
        p=page(320,650)
        def snap(name):
            p.wait_for_timeout(150)
            assert not errors,errors
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),name
            p.screenshot(path=out/(name+'.png'),full_page=True)
        p.goto(base+'mission/describe/')
        p.locator('.picnic .piaf-point').wait_for()
        snap('point')
        for i in range(3):
            p.locator('[data-spot]').nth(i).tap()
            p.locator('.picnic .piaf-listen').wait_for()
            if i==0:snap('listen')
            p.get_by_text('J’ai raconté !').tap()
        p.locator('.bravo-bird').wait_for()
        snap('cheer')
        p.locator('.instruction button').tap()
        p.locator('.picnic .piaf-point').wait_for()
        p.goto(base+'mission/echo/')
        p.locator('.echo-guide .piaf-listen').wait_for()
        snap('echo')
        p.locator('.feedback button').tap()
        p.locator('.echo-guide .piaf-point').wait_for()
        snap('turn')
        p.goto(base+'mission/water/')
        p.locator('.predictions button').first.tap()
        p.locator('.water-tank .piaf-wave').first.wait_for()
        snap('water')
        p.set_viewport_size({'width':960,'height':760})
        p.emulate_media(reduced_motion='no-preference')
        p.goto(base+'experience/wind/')
        p.locator('.lab-demo .piaf-point').wait_for()
        p.locator('.lab-guesses button').first.press('Enter')
        snap('wind')
        p.close()
        print('BD OK',flush=True)
    for slug in sys.argv[1:] or worlds:
        print(slug,flush=True)
        p=page(360,360)
        # Drive the actual scene updates manually. Isolate the bird only for the close-up.
        p.add_init_script('''const raf=window.requestAnimationFrame.bind(window);
        window.requestAnimationFrame=cb=>{
          const d=window.__bidule;
          if(!d)return raf(cb);
          if(!window.draw){
            window.draw=cb;
            window.real=d.renderer.render.bind(d.renderer);
            d.renderer.render=(s,c)=>{if(s===d.scene)window.camera=c};
          }
          return cb===window.draw?0:raf(cb)
        }''')
        p.goto(base+slug+'/?debug&fast',timeout=90000)
        p.wait_for_function('!!window.draw',polling=100)
        p.evaluate('''()=>{
          const {scene}=window.__bidule;
          window.bird=scene.getObjectByName('piaf');
          if(!bird||bird.children.length!==1||!bird.children[0].isInstancedMesh)throw Error('piaf');
          const m=bird.children[0];
          window.state=t=>{draw(t);return Array.from(m.instanceMatrix.array)};
        }''')
        a=p.evaluate('state(2000)')
        assert a==p.evaluate('state(3200)') and all(x is not None for x in a)
        # In local space, the head sits just above the scarf and feet touch the ground.
        assert .58 < a[16+13] < .68, (slug,'head offset')
        assert all(-.02 <= y <= 1.25 for y in a[13::16]), (slug,'detached part')
        assert max(abs(z) for z in a[14::16]) < .65, (slug,'detached wing')
        p.emulate_media(reduced_motion='no-preference')
        assert a!=p.evaluate('state(4200)')
        assert p.evaluate('state(4250)')!=p.evaluate('state(4400)')
        p.emulate_media(reduced_motion='reduce')
        assert a==p.evaluate('state(5000)')
        data=p.evaluate('''()=>{
          const {scene,renderer}=window.__bidule;
          const c=camera.clone();
          scene.attach(bird);
          for(const obj of scene.children)if(obj!==bird&&!obj.isLight)obj.visible=false;
          scene.background.setHex(0xbde9ff);
          scene.fog=null;
          bird.position.set(0,0,0);bird.scale.setScalar(1);bird.rotation.set(0,-.65,0);
          c.position.set(3,2,9);c.lookAt(0,.62,0);
          c.clearViewOffset();Object.assign(c,{top:.9,left:-.9,bottom:-.9,right:.9});c.updateProjectionMatrix();
          renderer.shadowMap.enabled=false;renderer.setRenderTarget(null);real(scene,c);
          return renderer.domElement.toDataURL().split(',')[1];
        }''')
        (out/(slug+'.png')).write_bytes(base64.b64decode(data))
        assert not errors,errors
        p.close()
    browser.close()
