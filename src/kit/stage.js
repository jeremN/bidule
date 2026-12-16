// The stage: DOM shell, renderer + "technicolour" post pass, painterly island, camera, UI and main loop.
// A world module describes its machines; createStage() does everything else.
import * as THREE from 'three';
import { read, save } from '../components/progress';
import { immersion, englishPlan } from './immersion.js';
import { missions, journey } from './missions.js';
import { studioMap } from './finish.js';
import { lampBudget } from './props.js';
import { V3, rad, clamp, rnd, pick, reduceMotion } from './util.js';
import { updateTweens, clearTweens, tw, lin } from './tween.js';
import { audio, say, speakIn, stopWeatherSound, stopVoice, initAudio, pickVoice, engineOff, hornSound, beep } from './audio.js';
import { C, ICO, mat, add, grp, instanced, shadows, toonMat } from './geo.js';

// Worlds can reuse several strips of comic panels within one continuous dock.
// Vite imports the URLs only. The active dock requests its own strip.
const dockArt = import.meta.glob('../art/dock/*.webp', { eager: true, import: 'default' });

const ICON_AGAIN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/><path d="M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
const ICON_RECENTER = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/><circle cx="12" cy="12" r="8"/></svg>';
const ICON_TAGS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v10H10l-4 4v-4H4z"/><path d="M8 9h8M8 12h5"/><path id="tagsX" d="M3 3l18 18" opacity="0"/></svg>';
const ICON_MUTE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path id="muteX" d="M17 9l5 6M22 9l-5 6" opacity="0"/></svg>';
const ICON_HORN = '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v6h5l11 7V6L9 13H4z"/><path d="M24 11l4-3M24 16h5M24 21l4 3"/></svg>';
const ICON_HOME = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h5v-6h4v6h5V10"/></svg>';
const ICON_PLAY = '<svg viewBox="0 0 24 24"><path d="M6 4l14 8-14 8z" fill="currentColor"/></svg>';

function shell(world, root, homeHref, english) {
  const homeLabel=english?'Anglais':'Mondes';
  root.innerHTML = `
<div class="stage" id="stage"><canvas id="c" aria-label="${world.title} en 3D. Glisse un doigt pour tourner, deux doigts pour te déplacer et zoomer."></canvas><div class="tags" id="tags"></div></div>
<div class="hud" id="hud">
  <header class="top" id="top">
    <a class="icon-btn home" data-home href="${homeHref}" aria-label="${homeLabel}" title="${homeLabel}">${ICON_HOME}</a>
    <a class="brand" id="brand" href="${homeHref}">${world.brandIcon || ''}<span>${world.title}</span></a>
    <button class="pill" id="back" hidden><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>${world.backLabel || 'Tout voir'}</button>
    <span class="spacer"></span>
    <button class="icon-btn" id="recenter" hidden aria-label="Recentrer la vue" title="Recentrer">${ICON_RECENTER}</button>
    <button class="icon-btn" id="again" aria-label="Réécouter">${ICON_AGAIN}</button>
    <button class="icon-btn" id="tagsBtn" aria-pressed="false" aria-label="Cacher les bulles" title="Bulles d'info">${ICON_TAGS}</button>
    <button class="icon-btn" id="mute" aria-pressed="false" aria-label="Couper le son">${ICON_MUTE}</button>
  </header>
  ${world.destinations ? '<nav id="destinations" aria-label="Dioramas"></nav>' : ''}
  <p class="caption" id="caption">${world.hint || 'Touche un engin pour le découvrir.'}</p>
  <div class="grow"></div>
  <section class="sheet" id="sheet" hidden aria-live="polite">
    <h2 id="sName"></h2><p class="use" id="sUse"></p><p class="how" id="sHow"></p>
    <div class="acts"><button class="go" id="go">${ICON_PLAY}<span id="goTxt"></span></button><button class="horn" id="horn" aria-label="Klaxon">${ICON_HORN}</button></div>
  </section>
  <nav class="dock" id="dock" aria-label="Les engins"></nav>
</div>
<div class="start" id="start">
  <a class="pill start-home" data-home href="${homeHref}">${ICON_HOME}${homeLabel}</a>
  <p class="kicker">Bidule</p>
  <h1>${world.titleHtml || world.title}</h1>
  <p>${world.subtitle}</p>
  <button class="play" id="play" aria-label="Jouer"><span class="disc"><svg viewBox="0 0 24 24"><path d="M6 4l14 8-14 8z" fill="#2a1704"/></svg></span><b>Jouer</b></button>
</div>`;
}

const POST_FRAG = `precision highp float;uniform sampler2D tDiffuse;uniform sampler2D tNormal;uniform sampler2D tDepth;uniform vec2 uTexel;uniform float uInk;uniform float uDpr;uniform float uTime;uniform float uStudio;varying vec2 vUv;
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
  vec3 c=texture2D(tDiffuse,vUv).rgb;
  // cartoon ink lines: where the surface direction or the distance jumps
  float ink=0.;
  if (uInk>0.) {
    vec2 o=uTexel*max(1.6,uDpr*1.4);
    vec3 n0=texture2D(tNormal,vUv).rgb;float d0=texture2D(tDepth,vUv).r;
    float nd=0.,dd=0.;
    for(int i=0;i<4;i++){vec2 off=i==0?vec2(o.x,0.):i==1?vec2(-o.x,0.):i==2?vec2(0.,o.y):vec2(0.,-o.y);
      nd+=length(texture2D(tNormal,vUv+off).rgb-n0);dd=max(dd,abs(texture2D(tDepth,vUv+off).r-d0));}
    ink=max(smoothstep(.95,1.5,nd)*.8,smoothstep(.0025,.006,dd));
  }
  float l=dot(c,vec3(.299,.587,.114));
  c=mix(vec3(l),c,1.32-.22*uStudio);
  float sh=1.-smoothstep(.12,.55,l);
  c=mix(c,c*vec3(.76,.9,1.24)+vec3(0.,.012,.035),sh*.65);
  c=mix(c,c*vec3(1.08,1.,.86),smoothstep(.55,.95,l)*.45);
  vec2 p=gl_FragCoord.xy/uDpr;p=mat2(.7071,-.7071,.7071,.7071)*p;
  vec2 g=fract(p/3.4)-.5;
  float r=sqrt(clamp(1.-l*1.2,0.,1.))*.46;
  float dm=1.-smoothstep(r-.12,r+.12,length(g));
  c*=1.-dm*(.22-.19*uStudio)*sh;
  c+=(hash(gl_FragCoord.xy+fract(uTime)*91.)-.5)*(.03-.024*uStudio);
  c=mix(c,c*vec3(.22,.2,.32),min(ink,1.));
  vec2 q=vUv-.5;float v=length(q*vec2(1.15,1.));
  c=mix(c,vec3(.03,.045,.09),smoothstep(.42,.95,v)*.8);
  gl_FragColor=vec4(clamp(c,0.,1.),1.);
}`;

function segDist(px, pz, ax, az, bx, bz) {
  const dx = bx - ax, dz = bz - az;
  const t = clamp(((px - ax) * dx + (pz - az) * dz) / (dx * dx + dz * dz), 0, 1);
  return Math.hypot(px - (ax + dx * t), pz - (az + dz * t));
}

/**
 * Mount a world inside `root`. Returns a dispose() that stops the loop and frees the GPU.
 * opts.onHome: called when the brand link is used (client-side navigation).
 */
export function createStage(world, root, opts = {}) {
  const $ = (s) => root.querySelector(s);
  shell(world, root, opts.homeHref || import.meta.env.BASE_URL || '/', opts.english);
  const stageEl = $('#stage'), canvas = $('#c');
  let renderer = null;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); } catch (e) { renderer = null; }
  if (!renderer) {
    if (opts.onUnavailable) {
      opts.onUnavailable();
      return () => { root.innerHTML = ''; };
    }
    const d = document.createElement('div'); d.className = 'nogl';
    d.textContent = "Le monde en 3D ne peut pas s'afficher sur cet appareil. Essaie avec un autre navigateur.";
    root.appendChild(d); $('#start').hidden = true; $('#hud').hidden = true; return () => { root.innerHTML = ''; };
  }
  const touch = window.matchMedia('(pointer: coarse)').matches;
  const maxDpr = Math.min(touch ? 1.5 : 2, window.devicePixelRatio || 1);
  let DPR = maxDpr;
  renderer.setPixelRatio(DPR);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const rt = renderer.capabilities.isWebGL2 && THREE.WebGLMultisampleRenderTarget
    ? new THREE.WebGLMultisampleRenderTarget(4, 4) : new THREE.WebGLRenderTarget(4, 4);
  if (touch && rt.isWebGLMultisampleRenderTarget) rt.samples = 2;
  const postScene = new THREE.Scene(), postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  // second pass with surface normals + depth, for the cartoon outlines
  const nrt = new THREE.WebGLRenderTarget(4, 4); nrt.depthTexture = new THREE.DepthTexture(4, 4); nrt.depthTexture.type = THREE.UnsignedIntType;
  const normalMat = new THREE.MeshNormalMaterial();
  const INK = /[?&]ink/.test(location.search); // cartoon outlines, off by default (the painterly look reads better)
  const postMat = new THREE.ShaderMaterial({
    uniforms: { tDiffuse: { value: rt.texture }, tNormal: { value: nrt.texture }, tDepth: { value: nrt.depthTexture }, uTexel: { value: new THREE.Vector2(1, 1) }, uInk: { value: INK ? 1 : 0 }, uDpr: { value: DPR }, uTime: { value: 0 }, uStudio: { value: world.studio !== false ? 1 : 0 } },
    depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: POST_FRAG
  });
  postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), postMat));

  /* ---------- scene ---------- */
  const studio = world.studio !== false ? studioMap(renderer) : null;
  const RAD = world.radius || 26, SK = RAD / 26; // island radius; SK scales the scenery
  const L = world.lights || {};
  const scene = new THREE.Scene(); scene.background = new THREE.Color(world.sky || 0x0b1222);
  if (studio) scene.environment = studio.texture;
  scene.add(new THREE.HemisphereLight(...(L.hemi || [0x9fb6ff, 0x3b2d60, 0.9])));
  if (studio) {
    // Lift shadowed faces without a second shadow map.
    const fill = new THREE.DirectionalLight(0xfff4df, world.lights ? 0.26 : 0.58);
    fill.position.set(6, 3, 4);
    scene.add(fill);
  }
  const sun = new THREE.DirectionalLight(...(L.sun || [0xffd29a, 1.1])); sun.position.set(-24 * SK, 30 * SK, 16 * SK); sun.castShadow = true;
  sun.shadow.mapSize.setScalar(!touch && RAD > 30 ? (world.shadowSize ?? 4096) : 2048);
  const SC = RAD + 8;
  Object.assign(sun.shadow.camera, { left: -SC, right: SC, top: SC, bottom: -SC, near: 1, far: 100 * SK + 40 });
  sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; scene.add(sun); scene.add(sun.target);

  const zones = world.zones || [], segs = world.segs || [];
  const isClear = (x, z) => !zones.some(([a, b, r]) => Math.hypot(x - a, z - b) < r) && !segs.some(([a, b, c, d, r]) => segDist(x, z, a, b, c, d) < r);

  // painted ground
  const G = world.ground;
  const gtex = G.base && (() => {
    const S = RAD > 30 ? 2048 : 1024, R = RAD, cv = document.createElement('canvas'); cv.width = cv.height = S; const x = cv.getContext('2d');
    const P = (wx, wz) => [((wx / R + 1) / 2) * S, ((wz / R + 1) / 2) * S], U = (w) => (w / (2 * R)) * S;
    const g = x.createRadialGradient(S * 0.48, S * 0.5, S * 0.04, S / 2, S / 2, S * 0.5);
    g.addColorStop(0, G.base[0]); g.addColorStop(0.7, G.base[1]); g.addColorStop(1, G.base[2]);
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    x.lineCap = 'round'; x.lineJoin = 'round';
    (G.paths || []).forEach(({ pts, w, col, al }) => {
      x.globalAlpha = al; x.strokeStyle = col; x.lineWidth = U(w); x.beginPath();
      pts.forEach((p, i) => { const [a, b] = P(p[0], p[1]); i ? x.lineTo(a, b) : x.moveTo(a, b); }); x.stroke(); x.globalAlpha = 1;
    });
    (G.rects || []).forEach(({ cx, cz, len, wid, rot, col, al, stripes }) => {
      const [a, b] = P(cx, cz);
      x.save(); x.translate(a, b); x.rotate(rot || 0); x.globalAlpha = al == null ? 1 : al; x.fillStyle = col;
      const w = U(len), h = U(wid); x.fillRect(-w / 2, -h / 2, w, h);
      if (stripes) { x.fillStyle = stripes; for (let i = -h / 2; i < h / 2; i += U(0.5)) x.fillRect(-w / 2, i, w, U(0.16)); }
      x.restore(); x.globalAlpha = 1;
    });
    (G.blobs || []).forEach(([wx, wz, r, col]) => {
      const [a, b] = P(wx, wz); const gg = x.createRadialGradient(a, b, 0, a, b, U(r));
      gg.addColorStop(0, col); gg.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gg; x.beginPath(); x.arc(a, b, U(r), 0, 7); x.fill();
    });
    for (let i = 0; i < 14000 * SK * SK; i++) {
      x.fillStyle = Math.random() < 0.5 ? 'rgba(20,16,50,.12)' : 'rgba(255,230,210,.08)'; x.fillRect(Math.random() * S, Math.random() * S, 2, 2);
    }
    const t = new THREE.CanvasTexture(cv); t.anisotropy = renderer.capabilities.getMaxAnisotropy(); return t;
  })();
  const surface = G.surface ? G.surface(scene, RAD) : new THREE.CircleGeometry(RAD, 96);
  const ground = surface && new THREE.Mesh(surface, new THREE.MeshLambertMaterial({ map: gtex }));
  if (ground) { ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground); }
  if (world.floating) {
    // a floating island: rocky underside, stars all around
    if (!G.surface) {
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(RAD, RAD * 0.55, 6, 72, 3, true), toonMat({ color: world.rimColor || 0x4a4560 }));
      rim.position.y = -3.02; scene.add(rim);
      const bottom = new THREE.Mesh(new THREE.ConeGeometry(RAD * 0.55, 9, 40), mat(world.rimColor || 0x4a4560)); bottom.rotation.x = Math.PI; bottom.position.y = -10.5; scene.add(bottom);
    }
    const sp = new Float32Array(2400 * 3);
    for (let i = 0; i < 2400; i++) {
      const u = Math.random() * 2 - 1, a = Math.random() * Math.PI * 2, r = rnd(150, 260), q = Math.sqrt(1 - u * u);
      sp.set([Math.cos(a) * q * r, u * r, Math.sin(a) * q * r], i * 3);
    }
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
    const stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: 1.6, sizeAttenuation: false })); stars.layers.set(1); scene.add(stars);
  } else {
    const outer = new THREE.Mesh(new THREE.CircleGeometry(G.surface ? 24 * RAD : 90 * SK, 48), mat(world.outerColor || 0x0e1d22));
    outer.rotation.x = -Math.PI / 2; outer.position.y = G.floorY ?? -0.04; outer.receiveShadow = true; scene.add(outer);
  }

  const F = world.forest || {};
  if (world.forest !== false) instanced(scene, ICO, Math.round(300 * SK), (i, d) => {
    const a = Math.random() * Math.PI * 2, r = RAD - 2.5 + Math.pow(Math.random(), 0.7) * 15, s = rnd(1.7, 3.4);
    d.position.set(Math.cos(a) * r, s * 0.5, Math.sin(a) * r); d.rotation.set(rnd(0, 3), rnd(0, 3), 0); d.scale.set(s, s * rnd(0.8, 1.3), s);
    return pick(F.dark || [0x10302a, 0x153a30, 0x0d2526, 0x1b4433, 0x0f2a33]);
  });
  if (world.forest !== false) instanced(scene, ICO, Math.round(170 * SK), (i, d) => {
    const a = Math.random() * Math.PI * 2, r = rnd(RAD - 5.5, RAD - 2.2), s = rnd(0.6, 1.3);
    d.position.set(Math.cos(a) * r, s * 0.45, Math.sin(a) * r); d.rotation.set(rnd(0, 3), rnd(0, 3), 0); d.scale.set(s, s * rnd(0.7, 1.1), s);
    return pick(F.bush || [0x3557d6, 0x2a46b8, 0x4a6ef0, 0x5a7dff]);
  });
  const TUFT = new THREE.ConeGeometry(0.13, 0.85, 4); TUFT.translate(0, 0.42, 0);
  const tufts = [];
  for (let c = 0; c < 70 * SK * SK && tufts.length < 640 * SK * SK; c++) {
    const a = Math.random() * Math.PI * 2, r = rnd(3, RAD - 5), cx = Math.cos(a) * r, cz = Math.sin(a) * r;
    if (!isClear(cx, cz)) continue;
    const n = 8 + Math.floor(Math.random() * 9);
    for (let k = 0; k < n; k++) { const x = cx + rnd(-1.3, 1.3), z = cz + rnd(-1.3, 1.3); if (isClear(x, z)) tufts.push([x, z]); }
  }
  if (tufts.length && world.tufts !== false) instanced(scene, TUFT, tufts.length, (i, d) => {
    const [x, z] = tufts[i]; d.position.set(x, 0, z); d.rotation.set(rnd(-0.35, 0.35), rnd(0, 3), rnd(-0.35, 0.35));
    const s = rnd(0.7, 1.4); d.scale.set(s, s * rnd(0.8, 1.4), s);
    return pick(world.tuftColors || [0x4c78ff, 0x355fe0, 0x6a8fff, 0x2c4fc4, 0x82a2ff]);
  });

  /* clods (dirt, grain, straw particles) */
  const clods = [];
  for (let i = 0; i < 140; i++) { const m = new THREE.Mesh(ICO, mat(i % 2 ? C.dirt : C.dirtD)); m.visible = false; m.castShadow = true; scene.add(m); clods.push({ m, on: false }); }
  function throwClod(from, toP, size, color) {
    const c = clods.find((c) => !c.on); if (!c) return;
    c.on = true; c.t = 0; c.T = rnd(0.45, 0.75); c.s = size || rnd(0.12, 0.26);
    c.m.material = mat(color || (Math.random() < 0.5 ? C.dirt : C.dirtD));
    c.p = from.clone().add(new V3(rnd(-0.2, 0.2), rnd(-0.1, 0.1), rnd(-0.2, 0.2)));
    const tg = toP.clone().add(new V3(rnd(-0.6, 0.6), 0, rnd(-0.6, 0.6)));
    c.v = new V3((tg.x - c.p.x) / c.T, (tg.y - c.p.y + 4.9 * c.T * c.T) / c.T, (tg.z - c.p.z) / c.T);
    c.m.visible = true; c.m.scale.setScalar(c.s); c.m.rotation.set(rnd(0, 3), rnd(0, 3), 0);
  }
  function updateClods(dt) {
    clods.forEach((c) => {
      if (!c.on) return; c.t += dt;
      if (c.t < c.T) { c.m.position.set(c.p.x + c.v.x * c.t, c.p.y + c.v.y * c.t - 4.9 * c.t * c.t, c.p.z + c.v.z * c.t); c.m.rotation.x += dt * 6; }
      else { const f = (c.t - c.T) / 0.6; c.m.scale.setScalar(Math.max(0.001, c.s * (1 - f))); if (f >= 1) { c.on = false; c.m.visible = false; } }
    });
  }

  /* ---------- stations ---------- */
  const stations = [];
  function makeStation(id) {
    const cfg = world.cfg[id]; const g = grp(scene, cfg.x, 0, cfg.z); g.rotation.y = cfg.yaw;
    const st = Object.assign({ id, g, A: {}, parts: [], wheels: [], tracks: [], links: [], lastX: 0, beepT: 0 }, world.data[id]);
    g.userData.st = st; stations.push(st); return st;
  }
  function part(st, key, label, obj, idle) { st.A[key] = obj; st.parts.push({ key, label, obj, idle }); }
  function roll(st, dt) {
    const x = st.m.position.x, dx = x - st.lastX; st.lastX = x;
    if (dx) { st.wheels.forEach((w) => (w.rotation.z -= dx / w.userData.r)); st.tracks.forEach((t) => t.update(dx)); }
    st.links.forEach((l) => l.update());
    if (st.reversing) { st.beepT -= dt; if (st.beepT <= 0) { beep(); st.beepT = 0.55; } }
  }

  /* ---------- UI refs ---------- */
  const sheetEl = $('#sheet'), captionEl = $('#caption'), startEl = $('#start'), dockEl = $('#dock'), tagsEl = $('#tags'), goBtn = $('#go');
  const destinations = $('#destinations');
  for (const { id, label, icon } of world.destinations ?? []) {
    const button = document.createElement('button');
    button.setAttribute('aria-pressed', String(id === world.zone));
    button.innerHTML = icon;
    button.append(label);
    button.onclick = () => { if (!busy && id !== world.zone) opts.onDestination?.(id); };
    destinations.append(button);
  }
  let current = null, busy = false, activeKey = null;
  let english=false,commandSpoken=false;
  function lessonVoice(text,lang='en-GB'){
    if(opts.lessonVoice===false)return Promise.resolve();
    return speakIn(text,lang);
  }
  function step(text, key) {
    if(english){
      // Keep the original machine choreography, with one short command per action.
      if(commandSpoken)return new Promise(resolve=>setTimeout(resolve,350));
      commandSpoken=true;
      return lessonVoice(words[trip.index][3]);
    }
    captionEl.textContent = text; captionEl.hidden = false; activeKey = key || null; return say(text);
  }

  const updaters = [];
  const ctx = { THREE, scene, renderer, makeStation, part, roll, step, throwClod, isClear, stations, radius: RAD, onUpdate: (fn) => updaters.push(fn) };
  lampBudget(world.lampLights != null ? world.lampLights : 0);
  world.build(ctx);
  // Optional controls live with this stage, including when a world is reopened.
  const panel = world.controls?.(ctx, reduceMotion);
  if (panel) {
    captionEl.before(panel.element);
    panel.select(null);
  }
  // ?solo=<id>: only that machine on an empty ground, to look at the model closely
  const solo = (id) => { const keep = stations.find((s) => s.id === id);
    scene.children.forEach((o) => { if (o !== ground && !o.isLight) o.visible = !keep || o === keep.g || !!(o.userData && o.userData.st === keep); }); };
  if (/[?&]debug/.test(location.search)) window.__bidule = { renderer, scene, shot: null, solo };
  { const m = /[?&]solo=([a-z]+)/.exec(location.search); if (m) solo(m[1]); }
  stations.forEach((st) => shadows(st.g));

  /* ---------- camera ---------- */
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 400); cam.layers.enable(1);
  const ELEV0 = rad(34); let el = ELEV0, elT = ELEV0;
  // what the visitor did with the camera, on top of the automatic framing
  const pan = new V3(), panT = new V3(); let zoom = 1, zoomT = 1, userMoved = false;
  const OVAZ = (world.overview && world.overview.az) != null ? world.overview.az : Math.PI / 4;
  // the camera turns to see each machine from the side: azimuth = the station's yaw (or st.az)
  const nearAz = (a) => a + Math.round((az - a) / (Math.PI * 2)) * Math.PI * 2;
  let az = OVAZ, azT = az, V = 40, VT = 40, fx = 0.5, fxT = 0.5, fy = 0.5, fyT = 0.5, SW = 1, SH = 1;
  const ov = world.overview || { w: 44, h: 31, focus: [1.5, 2, 2.5] };
  const focus = new V3(...ov.focus), focusT = focus.clone();
  let sheetBounds, orientation=0;
  function computeView() {
    const topB = (panel && !panel.element.hidden ? panel.element : destinations && !destinations.hidden ? destinations : $('#top')).getBoundingClientRect().bottom, dockT = dockEl.getBoundingClientRect().top;
    let L = 0, R = SW, T, B;
    if (!startEl.hidden) { VT = Math.max(34 * SK, (46 * SK * SH) / SW); fxT = 0.5; fyT = 0.5; focusT.set(...ov.focus); return; }
    if (current) {
      T = topB + 70; const sr = sheetEl.getBoundingClientRect();
      sheetBounds = sr;
      if (SW >= 760 && SW > SH) { L = sr.right + 8; B = dockT - 8; } else B = sr.top - 8;
      const fw = Math.max(80, R - L), fh = Math.max(80, B - T);
      VT = Math.max((current.size.h * SH) / fh, (current.size.w * SH) / fw);
      if (current.focusAt) current.focusAt.getWorldPosition(focusT); // follows a moving machine
      else focusT.copy(current.g.localToWorld(current.focus.clone()));
    } else {
      T = (!mission.hidden ? mission.getBoundingClientRect().bottom : captionEl.hidden ? topB : captionEl.getBoundingClientRect().bottom) + 6; B = dockT - 6;
      const fw = Math.max(80, R - L), fh = Math.max(80, B - T);
      const frame = orientation ? ov.portrait : ov;
      if (ov.pins && !userMoved) elT = rad(fh > fw ? (ov.portrait?.elevation ?? 49) : (frame.elevation ?? 31));
      VT = Math.max((frame.h * SH) / fh, (frame.w * SH) / fw); focusT.set(...ov.focus);
    }
    fxT = (L + R) / 2 / SW; fyT = (T + B) / 2 / SH;
  }
  function resize() {
    SW = stageEl.clientWidth; SH = stageEl.clientHeight; if (!SW || !SH) return;
    // On tall screens use the long axis of the island, keeping the animals in profile.
    if (ov.portrait) {
      const next = SH > SW * 1.24 ? Math.PI/2 : 0;
      const delta = next-orientation;
      if (delta) {
        for (const st of stations) { st.g.rotation.y+=delta; st.az+=delta; }
        az+=delta; azT+=delta; orientation=next;
      }
    }
    DPR = touch ? Math.min(maxDpr, Math.sqrt(2000000 / (SW * SH))) : maxDpr;
    if (renderer.getPixelRatio() !== DPR) renderer.setPixelRatio(DPR);
    postMat.uniforms.uDpr.value = DPR;
    renderer.setSize(SW, SH, false); rt.setSize(Math.round(SW * DPR), Math.round(SH * DPR)); nrt.setSize(Math.round(SW * DPR), Math.round(SH * DPR)); postMat.uniforms.uTexel.value.set(1 / Math.round(SW * DPR), 1 / Math.round(SH * DPR)); computeView();
  }
  const tmpF = new V3();
  /** Back to the automatic framing: of the selected machine (seen from the side) or of the whole world. */
  function resetView(turn = true) {
    panT.set(0, 0, 0); zoomT = 1; elT = current && current.el ? current.el : ELEV0; userMoved = false; $('#recenter').hidden = true;
    if (turn) azT = nearAz(current ? (current.az != null ? current.az : current.g.rotation.y) : OVAZ + orientation);
  }
  function moved() { if (!userMoved && startEl.hidden) { userMoved = true; $('#recenter').hidden = false; } }
  function updateCam(dt) {
    const k = 1 - Math.exp(-dt * 3.2);
    pan.lerp(panT, 1 - Math.exp(-dt * 10)); zoom += (zoomT - zoom) * (1 - Math.exp(-dt * 10)); el += (elT - el) * (1 - Math.exp(-dt * 8));
    focus.lerp(focusT, k); V += (VT * zoom - V) * k; fx += (fxT - fx) * k; fy += (fyT - fy) * k; az += (azT - az) * (1 - Math.exp(-dt * (drag ? 14 : 2.6)));
    const a = SW / SH;
    // At shallow angles the tabletop can cross the near plane. Moving an
    // orthographic camera back keeps the framing and the touch targets intact.
    let distance = 120;
    if (G.surface) {
      const reach = V / Math.tan(el);
      distance = Math.max(120, (1-fy)*reach + 20);
      cam.far = Math.max(400, distance + fy*reach + (focus.y-G.floorY)/Math.sin(el) + 60);
    }
    cam.left = -fx * V * a; cam.right = (1 - fx) * V * a; cam.top = fy * V; cam.bottom = -(1 - fy) * V; cam.updateProjectionMatrix();
    const fp = tmpF.copy(focus).add(pan);
    cam.position.set(fp.x + Math.sin(az) * Math.cos(el) * distance, fp.y + Math.sin(el) * distance, fp.z + Math.cos(az) * Math.cos(el) * distance);
    cam.lookAt(fp);
  }

  /* ---------- UI ---------- */
  dockEl.dataset.world = world.id;
  dockEl.setAttribute('aria-label',world.title);
  world.order.forEach(id => {
    const panels = world.panels?.[id];
    const strip = dockArt[`../art/dock/${panels?.strip ?? world.id}.webp`];
    const artOrder = panels?.order ?? world.artOrder ?? world.order;
    const index = artOrder.indexOf(id);
    const st = stations.find((s) => s.id === id);
    const b = document.createElement('button'); b.className = 'card'; b.dataset.station=id; b.setAttribute('aria-pressed', 'false');
    // The SVG remains visible while the strip loads, or if it is unavailable.
    if (strip && index >= 0) b.style.setProperty('--dock-art', `url("${strip}")`);
    b.style.setProperty('--panel-y', `${100 * index / Math.max(1, artOrder.length - 1)}%`);
    b.innerHTML = `<span class="machine-art" aria-hidden="true"><svg class="ic" viewBox="0 0 120 80">${world.icons[id]}</svg></span><b>${st.short}</b>`;
    b.addEventListener('click', () => select(st)); dockEl.appendChild(b); st.card = b;
    const t = document.createElement('button'); t.className = ov.pins ? 'tag name pin' : 'tag name'; t.textContent = st.short; t.addEventListener('click', () => select(st)); tagsEl.appendChild(t); st.nameTag = t;
    st.partTags = st.parts.map((p) => {
      // a dot on the part, the label offset to the side with a short leader line, so the part stays visible
      const el = document.createElement('div'); el.className = 'tag part'; el.innerHTML = `<i></i><s></s><span>${p.label}</span>`;
      tagsEl.appendChild(el); return { p, el };
    });
  });
  const slug=world.missionId ?? world.id;
  const words=immersion[slug], french=missions[slug];
  let plan=french;
  function updateStationLanguage(){
    for(const st of stations){
      const noun=english&&words.find(w=>w[0]===st.id)?.[1];
      st.card.querySelector('b').textContent=st.nameTag.textContent=noun||st.short;
      st.card.lang=st.nameTag.lang=noun?'en':'fr';
    }
  }
  let trip=null, clue=null;
  const mission=document.createElement('button');
  mission.className='mission-banner';
  mission.type='button';
  mission.hidden=!plan;
  if(plan){
    captionEl.before(mission);
    mission.textContent='★ '+plan.title;
    mission.addEventListener('click',()=>{
      initAudio();
      if(!trip){
        trip=journey(plan);
        root.classList.add('on-mission');
        // Change the position of the answer between games, keeping it stable during one journey.
        const first=Math.floor(Math.random()*plan.steps.length);
        stations.forEach(st=>{
          const i=plan.steps.findIndex(([id])=>id===st.id);
          st.card.hidden=i<0;
          if(i>=0)st.card.style.order=String((first+i)%plan.steps.length);
        });
        ask();
      }else if(trip.phase==='choose')hint();
    });
  }
  function ask(){
    if (destinations) destinations.hidden = true;
    panel?.prepareMission?.();
    clue=null;
    current=null;activeKey=null;
    sheetEl.hidden=captionEl.hidden=$('#brand').hidden=true;
    mission.hidden=$('#back').hidden=false;
    root.classList.remove('mission-close');
    dockEl.inert=false;
    stations.forEach(st=>{
      st.card.setAttribute('aria-pressed','false');
      st.card.classList.remove('mission-hint');
      const i=plan.steps.findIndex(([id])=>id===st.id);
      st.card.classList.toggle('mission-past',i>=0 && i<trip.index);
    });
    mission.innerHTML='<span aria-hidden="true"></span><b></b><small>Indice</small>';
    mission.querySelector('span').textContent=(trip.index+1)+'/'+plan.steps.length;
    mission.querySelector('b').lang=english?'en':'fr';
    mission.querySelector('b').textContent=trip.question;
    resetView();computeView();if(english)lessonVoice(trip.question);else say(trip.question);
    mission.focus({preventScroll:true});
  }
  function hint(){
    const target=stations.find(s=>s.id===trip.target);
    clue=target;
    target.card.classList.add('mission-hint');
    const name=target.hintName ?? target.short;
    const line=english?'Cherche '+words[trip.index][2]+'.':'Cherche '+name[0].toLowerCase()+name.slice(1)+'.';
    mission.querySelector('b').lang='fr';
    mission.querySelector('b').textContent=line;
    if(english)lessonVoice(line,'fr-FR');else say(line);
    target.card.focus({preventScroll:true});
  }
  function hop(st) {
    const m = st.m; if (!m || st.hopping) return; st.hopping = true; const y0 = m.position.y;
    return tw(0.5, (k) => (m.position.y = y0 + Math.sin(k * Math.PI) * 0.3), lin).then(() => { m.position.y = y0; st.hopping = false; });
  }
  function select(st) {
    initAudio();
    if (busy || !startEl.hidden) return;
    if(trip){
      if(trip.phase!=='choose')return;
      if(!trip.choose(st.id)){hint();return;}
      clue=null;
      root.classList.add('mission-close');
      dockEl.inert=true;
    }
    mission.hidden=true;
    if (current === st) { say(`${st.full}. ${st.use}`); hop(st); return; }
    if (destinations) destinations.hidden = true;
    current = st; activeKey = null;
    panel?.select(st.id);
    // Measure once per selection to avoid forcing layout during camera movement.
    st.partTags.forEach(tag => {
      tag.width = tag.el.lastElementChild.offsetWidth;
      tag.height = tag.el.lastElementChild.offsetHeight;
    });
    stations.forEach((s) => s.card.setAttribute('aria-pressed', String(s === st)));
    try { st.card.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', inline: 'center', block: 'nearest' }); } catch (e) { /* */ }
    $('#sName').textContent = st.full; $('#sUse').textContent = st.use; $('#sHow').textContent = st.how; $('#goTxt').textContent = st.verb + ' !';
    sheetEl.hidden = false; captionEl.hidden = true; $('#back').hidden = false; $('#brand').hidden = true;
    if(trip){
      $('#sHow').textContent='★ '+plan.title+' · '+(trip.index+1)+'/'+plan.steps.length;
      goBtn.focus({preventScroll:true});
    }
    resetView(); computeView(); hop(st);
    if(english){
      const [,word,translation,command]=words[trip.index];
      $('#sName').textContent=word;
      $('#sUse').textContent=command;
      $('#sHow').textContent=(trip.index+1)+'/3 · '+translation;
      $('#goTxt').textContent='Go!';
      lessonVoice(word+'. '+command);
      computeView();
      return;
    }
    say(`${st.full}. ${st.use} ${st.how}`);
  }
  function overview() {
    if (busy) return; current = null;
    if(plan){
      if(english){
        english=false;plan=french;updateStationLanguage();stopVoice();audio.lastLine='';
        root.classList.remove('in-english');
        sheetEl.lang='fr';
      }
      trip=null;clue=null;
      root.classList.remove('on-mission','mission-close');
      mission.hidden=false;mission.textContent='★ '+plan.title;
      dockEl.inert=false;
      for(const st of stations){
        st.card.hidden=false;st.card.style.order='';
        st.card.classList.remove('mission-hint','mission-past');
      }
    }
    panel?.select(null);
    if (destinations) destinations.hidden = false; activeKey = null;
    stations.forEach((s) => s.card.setAttribute('aria-pressed', 'false'));
    sheetEl.hidden = true; $('#back').hidden = true; $('#brand').hidden = false;
    captionEl.textContent = world.hint || 'Touche un engin pour le découvrir.'; captionEl.hidden = !!ov.pins; resetView(); computeView();
  }
  async function runAction() {
    if (!current || busy) return; initAudio();
    if(trip && (trip.phase==='next'||trip.phase==='done')){
      trip.next();ask();return;
    }
    const st = current; busy = true; document.body.classList.add('busy'); goBtn.disabled = true; $('#back').disabled = true;
    commandSpoken=false;
    let finished=false;
    try { await st.action(); finished=true; } catch (e) { console.error(e); }
    if(!alive)return;
    engineOff(); busy = false; activeKey = null; document.body.classList.remove('busy'); goBtn.disabled = false; $('#back').disabled = false;
    if(trip && finished){
      trip.finish(st.id);
      captionEl.hidden=true;
      $('#sUse').textContent=trip.result;
      $('#goTxt').textContent=trip.phase==='done'?'Rejouer':'Suite';
      if(english){
        $('#sHow').textContent='À toi de répéter !';
        $('#goTxt').textContent=trip.phase==='done'?'Again!':'Next';
        lessonVoice('Your turn! '+trip.result);
      }else say(trip.result);
      computeView();
      goBtn.focus({preventScroll:true});
    }else $('#goTxt').textContent = 'Encore !';
  }
  goBtn.addEventListener('click', runAction);
  $('#horn').addEventListener('click', () => { initAudio(); if (current) { hornSound(current.horn); hop(current); } });
  $('#back').addEventListener('click', overview);
  root.querySelectorAll('#brand,[data-home]').forEach((a) => a.addEventListener('click', (e) => { if (opts.onHome) { e.preventDefault(); opts.onHome(); } }));
  $('#again').addEventListener('click', () => { initAudio(); if (audio.lastLine && !(english && opts.lessonVoice===false)) speakIn(audio.lastLine,audio.lastLanguage); });
  // info bubbles on/off, remembered on this device
  const setTags = (off) => {
    root.classList.toggle('no-tags', off); const b = $('#tagsBtn');
    b.setAttribute('aria-pressed', String(off)); b.setAttribute('aria-label', off ? 'Montrer les bulles' : 'Cacher les bulles'); $('#tagsX').setAttribute('opacity', off ? '1' : '0');
    save('tags', off ? 'off' : 'on');
  };
  setTags(read('tags') === 'off');
  $('#tagsBtn').addEventListener('click', () => setTags(!root.classList.contains('no-tags')));
  $('#mute').addEventListener('click', (e) => {
    audio.muted = !audio.muted; const b = e.currentTarget;
    b.setAttribute('aria-pressed', String(audio.muted)); b.setAttribute('aria-label', audio.muted ? 'Remettre le son' : 'Couper le son');
    $('#muteX').setAttribute('opacity', audio.muted ? '1' : '0'); if (audio.muted) { stopVoice(); engineOff(); stopWeatherSound(); }
  });
  root.classList.add('at-start');
  function launch(inEnglish){
    initAudio(); pickVoice(); startEl.hidden = true; opts.onStart?.();
    if (ov.pins) captionEl.hidden = true;
    root.classList.remove('at-start');
    if(inEnglish){
      english=true;
      audio.lastLine='';
      plan=englishPlan(words);
      root.classList.add('in-english');
      sheetEl.lang='en';$('#sHow').lang='fr';
      updateStationLanguage();
      mission.click();
      return;
    }
    const prefix=world.id==='dinosaures'?'#fossile-':world.id==='espace'?'#ciel-':null;
    if(prefix&&!opts.skipStart&&location.hash.startsWith(prefix)){
      const destination=stations.find(s=>s.id===location.hash.slice(prefix.length));
      if(destination){select(destination);return;}
    }
    resetView(); computeView();
    say(plan ? world.welcome+" Touche l’étoile pour la mission. "+plan.title+"." : world.welcome);
  }
  const preferEnglish=!!words&&opts.english;
  const play=$('#play');
  if(words){
    if(preferEnglish){
      startEl.querySelector('p:last-of-type').textContent='Trouve les trois images et répète les mots en anglais.';
      play.querySelector('b').textContent='Jouer en anglais';
      play.setAttribute('aria-label','Jouer en anglais');
    }
    const other=document.createElement('button');
    other.className='other-language';
    other.textContent=preferEnglish?'Jouer en français':'Jouer en anglais';
    other.addEventListener('click',()=>launch(!preferEnglish));
    startEl.append(other);
  }
  play.addEventListener('click',()=>launch(preferEnglish));

  /* ---------- moving around: one finger turns (and tilts), two fingers move and zoom; mouse: drag turns, right-drag or shift moves, wheel zooms ---------- */
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(); let drag = null; const pts = new Map();
  const RMAX = RAD * 0.85;
  function panBy(dx, dy) {
    const u = V / SH, c = Math.cos(az), s = Math.sin(az);
    // screen right = (cos az, 0, −sin az); screen up on the ground = (−sin az, 0, −cos az), stretched by the tilt
    const gx = -dx * u, gy = (dy * u) / Math.max(0.35, Math.sin(el));
    panT.x += gx * c - gy * s; panT.z += -gx * s - gy * c;
    const p = tmpF.copy(focusT).add(panT); p.y = 0; const r = Math.hypot(p.x, p.z);
    if (r > RMAX) { panT.x -= (p.x / r) * (r - RMAX); panT.z -= (p.z / r) * (r - RMAX); }
    moved();
  }
  function zoomBy(f) { zoomT = clamp(zoomT * f, 0.22, 2.0); moved(); }
  function turnBy(dx, dy) { azT -= dx * 0.006; elT = clamp(elT + dy * 0.004, rad(14), rad(72)); if (Math.abs(dx) + Math.abs(dy) > 0) moved(); }
  const two = () => { const [a, b] = [...pts.values()]; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.hypot(a.x - b.x, a.y - b.y), ang: Math.atan2(b.y - a.y, b.x - a.x) }; };
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener('pointerdown', (e) => {
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    try { canvas.setPointerCapture(e.pointerId); } catch (_) { /* */ }
    if (pts.size === 1) drag = { x: e.clientX, y: e.clientY, moved: 0, mode: e.button === 2 || e.button === 1 || e.shiftKey || e.ctrlKey ? 'pan' : 'turn' };
    else if (pts.size === 2) { drag = Object.assign(drag || { moved: 0 }, { mode: 'two', moved: 99 }, { g: two() }); }
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!pts.has(e.pointerId) || !drag) return; pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (drag.mode === 'two' && pts.size >= 2) {
      const g = two(), o = drag.g; panBy(g.x - o.x, g.y - o.y); if (o.d > 10 && g.d > 10) zoomBy(o.d / g.d);
      let da = g.ang - o.ang; if (da > Math.PI) da -= 2 * Math.PI; if (da < -Math.PI) da += 2 * Math.PI; azT -= da; drag.g = g; return;
    }
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.moved += Math.abs(dx) + Math.abs(dy); drag.x = e.clientX; drag.y = e.clientY;
    if (drag.moved < 6) return;
    if (drag.mode === 'pan') panBy(dx, dy); else turnBy(dx, dy);
  });
  const up = (e) => {
    pts.delete(e.pointerId); const d = drag;
    if (pts.size === 1 && d && d.mode === 'two') { const [p] = [...pts.values()]; drag = { x: p.x, y: p.y, moved: 99, mode: 'turn' }; return; }
    if (pts.size > 0) return; drag = null;
    if (!d || d.moved > 10 || !startEl.hidden || e.type === 'pointercancel') return;
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, cam);
    const hit = ray.intersectObjects(stations.filter(s => s.g.visible).map((s) => s.g), true)[0]; if (!hit) return;
    let o = hit.object; while (o && !o.userData.st) o = o.parent; if (o) select(o.userData.st);
  };
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('wheel', (e) => { e.preventDefault(); if (!startEl.hidden) return; if (e.ctrlKey) zoomBy(Math.exp(e.deltaY * 0.01)); else if (e.shiftKey) panBy(-e.deltaY, 0); else zoomBy(Math.exp(e.deltaY * 0.0015)); }, { passive: false });
  const onKey = (e) => {
    if (!startEl.hidden || /input|textarea/i.test(e.target.tagName)) return; const st = 40;
    const k = { ArrowLeft: () => panBy(st, 0), ArrowRight: () => panBy(-st, 0), ArrowUp: () => panBy(0, st), ArrowDown: () => panBy(0, -st), '+': () => zoomBy(0.85), '=': () => zoomBy(0.85), '-': () => zoomBy(1.18), q: () => turnBy(-40, 0), e: () => turnBy(40, 0) }[e.key];
    if (k) { k(); e.preventDefault(); }
  };
  window.addEventListener('keydown', onKey);
  $('#recenter').addEventListener('click', () => resetView());

  const pv = new V3();
  const labels = stations.map(() => new THREE.Vector2());
  function placeNames() {
    stations.forEach((st,i) => {
      st.tagAt.getWorldPosition(pv).project(cam);
      labels[i].set((pv.x+1)*SW/2, (1-pv.y)*SH/2);
    });
    // Share any overlap between neighbours. Pin hit areas are 26px square.
    if (ov.pins) {
      for (let pass=0; pass<6; pass++) {
        let changed=false;
        for (let i=0; i<labels.length; i++) {
          const a=labels[i];
          for (let j=0; j<i; j++) {
            const b=labels[j], dx=a.x-b.x, dy=a.y-b.y;
            const distance=Math.max(Math.abs(dx),Math.abs(dy));
            if (distance>=28) continue;
            const axis=Math.abs(dx)>Math.abs(dy) ? 'x' : 'y';
            const push=(a[axis]<b[axis] ? -1 : 1)*(28-distance)/2;
            a[axis]+=push;
            b[axis]-=push;
            changed=true;
          }
        }
        if (!changed) break;
      }
    }
    stations.forEach((st,i) => {
      st.nameTag.style.transform = `translate(${labels[i].x}px,${labels[i].y}px)`;
    });
  }
  function placeTags() {
    const showName = !trip && !current && startEl.hidden;
    if (showName) placeNames();
    stations.forEach((st) => {
      if(clue===st){
        st.tagAt.getWorldPosition(pv).project(cam);
        st.nameTag.style.transform='translate('+((pv.x+1)*SW/2)+'px,'+((1-pv.y)*SH/2)+'px)';
      }
      const show=(showName || clue===st) && st.g.visible;
      st.nameTag.classList.toggle('show',show);
      if(st.nameTag.disabled===show)st.nameTag.disabled=!show;
      let cx = SW * fx;
      if (current === st) { (st.focusAt || st.tagAt).getWorldPosition(pv).project(cam); cx = ((pv.x + 1) / 2) * SW; }
      const occupied = current === st && sheetBounds ? [sheetBounds] : [];
      const visible = [];
      st.partTags.forEach(tag => {
        const { p, el } = tag;
        const on = current === st && activeKey === p.key, show = current === st && (on || (p.idle && !activeKey));
        el.classList.toggle('show', show); el.classList.toggle('on', on);
        if (show) {
          p.obj.getWorldPosition(pv).project(cam); const x = ((pv.x + 1) / 2) * SW, y = ((1 - pv.y) / 2) * SH;
          occupied.push({ left: x - 7, right: x + 7, top: y - 7, bottom: y + 7 });
          visible.push({ tag, x, y, on });
        }
      });
      for (const { tag: { el, width, height }, x, y, on } of visible) {
        // Try the four corners around the anchor, keeping the dot on the part.
        const w = width * (on ? 1.12 : 1), h = height * (on ? 1.12 : 1);
        const outward = x < cx;
        let left = outward, below = false;
        for (const [l, b] of [[outward, false], [!outward, false], [outward, true], [!outward, true]]) {
          const u = l ? x - 16 - w : x + 16, v = b ? y + 16 : y - 16 - h;
          if (u < 4 || u + w > SW - 4 || v < 4 || v + h > SH - 4) continue;
          if (occupied.some(r => u < r.right && u + w > r.left && v < r.bottom && v + h > r.top)) continue;
          left = l; below = b;
          break;
        }
        // On narrow displays all four positions can be blocked. Keep the text
        // inside the viewport without moving the dot off the model.
        const preferred = left ? x - 16 - w : x + 16;
        const u = Math.max(5, Math.min(preferred, SW - w - 5)), v = below ? y + 16 : y - 16 - h;
        el.lastElementChild.style.translate = u === preferred ? '' : `${u - preferred}px`;
        occupied.push({ left: u - 4, right: u + w + 4, top: v - 4, bottom: v + h + 4 });
        el.style.transform = `translate(${x}px,${y}px)`;
        el.classList.toggle('left', left);
        el.classList.toggle('below', below);
      }
    });
  }

  let last = performance.now(), fc = 0, raf = 0, alive = true, ro = null;
  const maxDt = /[?&]fast/.test(location.search) ? 0.4 : 0.05; // ?fast: big steps for slow headless tests
  function frame(now) {
    const dt = Math.min(maxDt, (now - last) / 1000); last = now; fc++;
    updateTweens(dt);
    scene.updateMatrixWorld();
    stations.forEach((st) => {
      if (st.update) st.update(dt);
      (st.beacons || []).forEach((b) => (b.emissiveIntensity = busy && current === st ? 0.25 + 1.6 * Math.max(0, Math.sin((now / 1000) * 11)) : 0.35));
    });
    updateClods(dt);
    updaters.forEach((fn) => fn(dt, now / 1000));
    if (!startEl.hidden && !reduceMotion && !drag) azT += dt * 0.07;
    if (fc % (busy ? 6 : 20) === 0) computeView();
    updateCam(dt);
    const SH0 = window.__bidule && window.__bidule.shot; // ?debug showroom: frame one machine from a given angle
    if (SH0) { const s = stations.find((x) => x.id === SH0.id), o = s && (s.m || s.g);
      if (o) { const bb = new THREE.Box3().setFromObject(o), c = bb.getCenter(new V3()), R = bb.getSize(new V3()).length() * 0.5 * (SH0.d || 1.1), r = 60, A = SW / SH;
        cam.left = -R * A; cam.right = R * A; cam.top = R; cam.bottom = -R; cam.clearViewOffset(); cam.updateProjectionMatrix();
        const f = new V3(1, 0, 0).transformDirection(o.matrixWorld), a = Math.atan2(f.z, f.x) + SH0.az; // az relative to the machine's nose
        cam.position.set(c.x + Math.cos(SH0.el) * Math.cos(a) * r, c.y + Math.sin(SH0.el) * r, c.z + Math.cos(SH0.el) * Math.sin(a) * r); cam.lookAt(c); cam.updateMatrixWorld(); } }
    postMat.uniforms.uTime.value = now / 1000;
    renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = true; // every frame: moving shadows must not lag
    if (INK) {
      cam.layers.disable(1); const bg = scene.background; scene.background = null; scene.overrideMaterial = normalMat;
      renderer.setRenderTarget(nrt); renderer.render(scene, cam);
      scene.overrideMaterial = null; scene.background = bg; cam.layers.enable(1);
    }
    renderer.setRenderTarget(rt); renderer.render(scene, cam); renderer.setRenderTarget(null); renderer.render(postScene, postCam);
    if (fc === 1) opts.onReady?.();
    placeTags();
    if (alive) raf = requestAnimationFrame(frame);
  }
  if (audio.muted) {
    $('#mute').setAttribute('aria-pressed', 'true');
    $('#mute').setAttribute('aria-label', 'Remettre le son');
    $('#muteX').setAttribute('opacity', '1');
  }
  resize();
  if (opts.skipStart) $('#play').click();
  try { ro = new ResizeObserver(resize); ro.observe(stageEl); } catch (e) { window.addEventListener('resize', resize); }
  V = VT; fx = fxT; fy = fyT; focus.copy(focusT);
  raf = requestAnimationFrame(frame);

  return function dispose() {
    if(busy)document.body.classList.remove('busy');
    alive = false; cancelAnimationFrame(raf);
    if (ro) ro.disconnect(); else window.removeEventListener('resize', resize);
    window.removeEventListener('keydown', onKey);
    clearTweens(); stopVoice(); engineOff(); stopWeatherSound();
    scene.traverse((o) => {
      if (o.geometry && !o.geometry.parameters?.shared) o.geometry.dispose?.();
      const ms = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
      ms.forEach((m) => { if (m.map) m.map.dispose(); m.dispose?.(); });
    });
    studio?.dispose();
    rt.dispose(); nrt.dispose(); normalMat.dispose(); postMat.dispose(); renderer.dispose(); renderer.forceContextLoss();
    root.innerHTML = '';
  };
}
