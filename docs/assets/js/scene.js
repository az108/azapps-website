// AZ Apps Labs – 3D scene (Three.js)
// A glass tile with the logo / app icon, floating in front of glowing rings and star dust.
// The tile turns and moves with the scroll position.
import * as THREE from '../vendor/three.module.min.js';
import { RoundedBoxGeometry } from '../vendor/RoundedBoxGeometry.js';

const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = t => t * t * (3 - 2 * t);

function dotTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d');
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, 'rgba(255,255,255,1)');
  r.addColorStop(0.25, 'rgba(255,255,255,.8)');
  r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function loadIcon(url) {
  return new Promise(resolve => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const s = 512, c = document.createElement('canvas'); c.width = c.height = s;
      const g = c.getContext('2d');
      const r = 110;
      g.beginPath();
      g.moveTo(r, 0); g.arcTo(s, 0, s, s, r); g.arcTo(s, s, 0, s, r); g.arcTo(0, s, 0, 0, r); g.arcTo(0, 0, s, 0, r);
      g.closePath(); g.clip();
      g.drawImage(img, 0, 0, s, s);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
      resolve(t);
    };
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

export async function initScene(opts) {
  const { canvas, icon, color = '#5BE7D6', color2 = '#8F7CFF', mode = 'home' } = opts;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = () => innerWidth < 900;
  const lowPower = small() || (navigator.hardwareConcurrency || 8) <= 4;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: !lowPower, alpha: true, powerPreference: 'high-performance' });
  } catch (e) {
    document.documentElement.classList.add('no-webgl');
    return null;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, lowPower ? 1.5 : 1.75));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0, 0, 11);

  const cA = new THREE.Color(color), cB = new THREE.Color(color2);

  // ---- lights
  scene.add(new THREE.AmbientLight(0xffffff, 0.35));
  const key = new THREE.PointLight(cA, 60, 30); key.position.set(4, 3, 6); scene.add(key);
  const fill = new THREE.PointLight(cB, 50, 30); fill.position.set(-5, -2, 4); scene.add(fill);
  const rim = new THREE.DirectionalLight(0xffffff, 1.2); rim.position.set(0, 4, -6); scene.add(rim);

  // ---- world group (moves with scroll)
  const world = new THREE.Group(); scene.add(world);

  // ---- glass tile with icon
  const tile = new THREE.Group(); world.add(tile);
  const box = new THREE.Mesh(
    new RoundedBoxGeometry(2.4, 2.4, 0.42, 6, 0.42),
    new THREE.MeshPhysicalMaterial({ color: 0x0b1220, metalness: 0.35, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.12, sheen: 0.4, sheenColor: cA })
  );
  tile.add(box);
  const tex = await loadIcon(icon);
  if (tex) {
    const face = new THREE.Mesh(new THREE.PlaneGeometry(2.04, 2.04), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false }));
    face.position.z = 0.215; tile.add(face);
    const back = face.clone(); back.rotation.y = Math.PI; back.position.z = -0.215; tile.add(back);
  }
  // soft halo behind the tile
  const dot = dotTexture();
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, color: cA, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false }));
  halo.scale.set(9, 9, 1); halo.position.z = -1.2; world.add(halo);

  // ---- glowing rings (like a tunnel around the object)
  const rings = new THREE.Group(); world.add(rings);
  const ringCount = 6;
  for (let i = 0; i < ringCount; i++) {
    const r = 2.6 + i * 0.95;
    const m = new THREE.Mesh(
      new THREE.TorusGeometry(r, 0.008 + i * 0.002, 8, 220),
      new THREE.MeshBasicMaterial({ color: i % 2 ? cB : cA, transparent: true, opacity: 0.55 - i * 0.07, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    m.position.z = -1.5 - i * 0.6;
    rings.add(m);
  }

  // ---- concentric dot field (wave)
  const waveGeo = new THREE.BufferGeometry();
  const wavePos = [], waveBase = [];
  const circles = lowPower ? 18 : 28;
  for (let k = 0; k < circles; k++) {
    const r = 3.2 + k * 0.42;
    const n = Math.floor(r * (lowPower ? 14 : 22));
    for (let j = 0; j < n; j++) {
      const a = (j / n) * Math.PI * 2;
      wavePos.push(Math.cos(a) * r, Math.sin(a) * r, -3.5);
      waveBase.push(r, a);
    }
  }
  waveGeo.setAttribute('position', new THREE.Float32BufferAttribute(wavePos, 3));
  const waveMat = new THREE.PointsMaterial({ size: 0.09, map: dot, color: cA, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true });
  const wave = new THREE.Points(waveGeo, waveMat); world.add(wave);

  // ---- star dust
  const starGeo = new THREE.BufferGeometry();
  const sp = []; const starN = lowPower ? 700 : 1600;
  for (let i = 0; i < starN; i++) {
    const r = 6 + Math.random() * 30, th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
    sp.push(r * Math.sin(ph) * Math.cos(th), r * Math.sin(ph) * Math.sin(th), -Math.abs(r * Math.cos(ph)) - 2);
  }
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ size: 0.06, map: dot, color: 0xcfe7ff, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false }));
  scene.add(stars);

  // ---- layout & scroll
  let W = 0, H = 0;
  function resize() {
    W = innerWidth; H = innerHeight;
    renderer.setSize(W, H, false);
    camera.aspect = W / H; camera.updateProjectionMatrix();
  }
  resize();
  addEventListener('resize', resize);

  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  addEventListener('pointermove', e => { mouse.tx = (e.clientX / W - 0.5) * 2; mouse.ty = (e.clientY / H - 0.5) * 2; }, { passive: true });

  const story = document.querySelector('.story');
  const hero = document.querySelector('.app-hero');
  const state = { p: 0, fade: 0 };

  function readScroll() {
    const y = scrollY;
    if (mode === 'home' && story) {
      const total = story.offsetHeight - H;
      state.p = clamp(y / Math.max(1, total));
      state.fade = clamp((y - total) / (H * 0.8));
    } else if (hero) {
      const h = hero.offsetHeight;
      state.p = clamp(y / h);
      state.fade = clamp((y - h * 0.35) / (h * 0.8));
    }
  }

  const s = { p: 0, fade: 0 };
  let t0 = performance.now();
  let running = true;
  document.addEventListener('visibilitychange', () => { running = !document.hidden; if (running) { t0 = performance.now(); loop(); } });

  function frame(now) {
    const t = now / 1000;
    readScroll();
    s.p = lerp(s.p, state.p, 0.08);
    s.fade = lerp(s.fade, state.fade, 0.08);
    mouse.x = lerp(mouse.x, mouse.tx, 0.05); mouse.y = lerp(mouse.y, mouse.ty, 0.05);

    const mobile = small();
    // position of the object: right of the text on desktop, above it on mobile
    let baseX = mobile ? 0 : (mode === 'home' ? 2.6 : 2.4);
    let baseY = mobile ? 1.6 : 0;
    // home story: the object travels a little between the steps
    if (mode === 'home') {
      const k = smooth(s.p);
      baseX += mobile ? 0 : Math.sin(k * Math.PI) * 0.6;
      baseY += mobile ? 0 : Math.sin(k * Math.PI * 2) * 0.35;
    }
    world.position.x = baseX;
    world.position.y = baseY - s.fade * 2.5;
    const sc = (mobile ? 0.72 : 1) * (1 - s.fade * 0.35);
    world.scale.setScalar(sc);

    // tile rotation: scroll-driven turn + idle float + mouse
    const turn = mode === 'home' ? s.p * Math.PI * 2 : s.p * Math.PI * 0.9;
    tile.rotation.y = turn + Math.sin(t * 0.6) * 0.12 + mouse.x * 0.25;
    tile.rotation.x = Math.sin(t * 0.5) * 0.06 - mouse.y * 0.15 + (mode === 'home' ? Math.sin(s.p * Math.PI) * 0.25 : 0);
    tile.position.y = Math.sin(t * 0.9) * 0.08;

    rings.rotation.z = t * 0.05 + s.p * 1.2;
    rings.children.forEach((r, i) => { r.rotation.x = Math.sin(t * 0.3 + i) * 0.08 + mouse.y * 0.05; r.rotation.y = Math.cos(t * 0.25 + i) * 0.08 + mouse.x * 0.05; });
    rings.scale.setScalar(1 + s.p * 0.25);

    // dot wave: radial ripple travelling outwards
    const pos = waveGeo.attributes.position.array;
    for (let i = 0, j = 0; i < pos.length; i += 3, j += 2) {
      const r = waveBase[j], a = waveBase[j + 1] + t * 0.02;
      const z = Math.sin(r * 1.4 - t * 1.6) * 0.18;
      pos[i] = Math.cos(a) * r; pos[i + 1] = Math.sin(a) * r; pos[i + 2] = -3.5 + z;
    }
    waveGeo.attributes.position.needsUpdate = true;
    waveMat.opacity = 0.5 * (1 - s.fade * 0.7);

    stars.rotation.y = t * 0.01 + mouse.x * 0.03;
    stars.rotation.x = mouse.y * 0.02;
    halo.material.opacity = 0.3 + Math.sin(t * 1.2) * 0.05;

    camera.position.z = 11 - (mode === 'home' ? Math.sin(s.p * Math.PI) * 1.2 : 0);
    renderer.render(scene, camera);
  }

  function loop() {
    if (!running) return;
    frame(performance.now());
    if (!reduce) requestAnimationFrame(loop);
  }
  loop();
  if (reduce) addEventListener('scroll', () => frame(performance.now()), { passive: true });
  return { renderer };
}
