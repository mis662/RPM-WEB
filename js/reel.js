/* The paper reel on the first screen. FIGURES is what gets printed on the paper. */
{
const FIGURES = [["52+", "years in paper"], ["8,600+", "clients"], ["$600 million+", "revenue"], ["3+", "countries"]];
const hero = document.querySelector(".hero"), canvas = document.querySelector("#reel");
const R = 1.75, H = 2.3, still = matchMedia("(prefers-reduced-motion:reduce)").matches;

async function start() {
  await Promise.all(["800 200px 'RPM Sans'", "500 60px 'RPM Sans'"].map(f => document.fonts.load(f)));
  const gl = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  gl.outputEncoding = THREE.sRGBEncoding;
  gl.shadowMap.enabled = true;
  gl.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(25, 1, .1, 200);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xeadbd5, .62));
  const sun = new THREE.DirectionalLight(0xffffff, .62);
  sun.position.set(-5, 11, 9);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -.0006;
  sun.shadow.normalBias = .03;
  Object.assign(sun.shadow.camera, { left: -17, right: 9, top: 9, bottom: -9, far: 40 });
  scene.add(sun);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 60), new THREE.ShadowMaterial({ color: 0x5a3a33, opacity: .32 }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // Printed sheet
  const art = document.createElement("canvas"), g = art.getContext("2d"), S = 400;
  const size = t => { g.font = `800 ${S * .56}px 'RPM Sans'`; return g.measureText(t).width; };
  const gap = S * .62, total = FIGURES.reduce((a, f) => a + size(f[0]) + gap, 0);
  art.width = 4096;
  art.height = S;
  const L = total / S * H;
  g.fillStyle = "#fff";
  g.fillRect(0, 0, 4096, S);
  g.scale(4096 / total, 1);
  let x = gap / 2;
  for (const [n, t] of FIGURES) {
    const w = size(n);
    g.fillStyle = "#bb2024";
    g.fillText(n, x, S * .58);
    g.fillStyle = "#231716";
    g.font = `500 ${S * .18}px 'RPM Sans'`;
    g.fillText(t, x + 6, S * .81);
    x += w + gap;
  }
  const print = new THREE.CanvasTexture(art);
  print.encoding = THREE.sRGBEncoding;
  print.wrapS = THREE.RepeatWrapping;
  print.anisotropy = gl.capabilities.getMaxAnisotropy();

  // Reels, seen from slightly above so the wound edge shows
  function reel(px, pz, r, h, colour, rim) {
    const c = document.createElement("canvas"), k = c.getContext("2d");
    c.width = c.height = 1024;
    k.fillStyle = rim;
    k.fillRect(0, 0, 1024, 1024);
    k.lineWidth = 1.5;
    for (let i = 130; i < 512; i += 4) { k.strokeStyle = `rgba(70,40,30,${.05 + (i * 37 % 11) / 70})`; k.beginPath(); k.arc(512, 512, i, 0, 7); k.stroke(); }
    k.fillStyle = "#a9743f"; k.beginPath(); k.arc(512, 512, 128, 0, 7); k.fill();
    k.fillStyle = "#3a1d14"; k.beginPath(); k.arc(512, 512, 98, 0, 7); k.fill();
    const top = new THREE.CanvasTexture(c);
    top.encoding = THREE.sRGBEncoding;
    top.anisotropy = 8;
    const side = new THREE.MeshStandardMaterial({ color: colour, roughness: .9 });
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 96), [side, new THREE.MeshStandardMaterial({ map: top, roughness: .9 }), side]);
    m.position.set(px, h / 2, pz);
    m.castShadow = m.receiveShadow = true;
    scene.add(m);
    return m;
  }
  const main = reel(0, 0, R, H, "#ffffff", "#f6f1ec");
  reel(1.2, -4.1, 1.45, 3.5, "#c9955a", "#d9ab74");
  reel(-2.3, -4.6, 1.2, 2.7, "#c9955a", "#d9ab74");
  reel(4.3, -3.2, 1.4, 2.6, "#f3eee6", "#f3eee6");

  // The sheet: wraps the front of the reel, then runs left in slow waves
  const N = 320, A = -R * 1.5, B = 22, geo = new THREE.PlaneGeometry(1, 1, N, 1), P = geo.attributes.position, U = geo.attributes.uv;
  const web = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: print, side: THREE.DoubleSide, roughness: .9 }));
  web.frustumCulled = false;
  web.castShadow = web.receiveShadow = true;
  scene.add(web);
  function shape(t, run) {
    const r = R + .015;
    for (let i = 0; i <= N; i++) {
      const s = B + (A - B) * i / N, e = Math.min(1, Math.max(0, s) / 5);
      const X = s < 0 ? r * Math.sin(-s / R) : -s;
      const Z = s < 0 ? r * Math.cos(s / R) : r + e * e * .5 * Math.sin(s * .85 - t * .5);
      for (const row of [0, 1]) {
        const k = row * (N + 1) + i;
        P.setXYZ(k, X, row ? .03 : H, Z);
        U.setXY(k, (run - s) / L, row ? 0 : 1);
      }
    }
    P.needsUpdate = U.needsUpdate = true;
    geo.computeVertexNormals();
  }

  let scale = 1;
  function fit() {
    const W = hero.clientWidth, Ht = hero.clientHeight, phone = W < 700;
    const ppu = phone ? 78 : Math.min(118, 66 + W * .031, Ht * .135); // pixels per unit
    scale = ppu;
    const d = Ht / (2 * Math.tan(12.5 * Math.PI / 180) * ppu), tilt = .27;
    gl.setPixelRatio(Math.min(devicePixelRatio, 2));
    gl.setSize(W, Ht, false);
    cam.aspect = W / Ht;
    cam.position.set(0, 1.1 + d * Math.sin(tilt), d * Math.cos(tilt));
    cam.lookAt(0, 1.1, 0);
    cam.updateProjectionMatrix();
    // Slide the picture so the reel sits at the lower right at any screen size
    cam.projectionMatrix.elements[8] = -(1 - 2 * ppu * (phone ? 1.2 : 2.1) / W);
    cam.projectionMatrix.elements[9] = 1 - 2 * ppu * 1.95 / Ht;
    cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
  }
  let run = 0, t = 0, last = 0, push = 0, sy = scrollY, seen = true, raf = 0;
  const draw = () => { shape(t, run); main.rotation.y = -run / R; gl.render(scene, cam); };
  function tick(now) {
    const dt = Math.min(.05, (now - last) / 1000);
    last = now;
    push = push * .94 + Math.abs(scrollY - sy) * .012; // scrolling unrolls it faster
    sy = scrollY;
    t += dt;
    run += dt * (.42 + Math.min(push, 5));
    draw();
    raf = seen ? requestAnimationFrame(tick) : 0;
  }
  const ro = new ResizeObserver(() => { fit(); draw(); });
  ro.observe(hero);
  fit();
  run = hero.clientWidth / scale - (hero.clientWidth < 700 ? 1.2 : 2.1) - Math.max(18, hero.clientWidth * .05) / scale + .6 - Math.max(.25, hero.clientWidth * .0022 - 1.4); // start with the first figure at the left
  draw();
  hero.classList.add("live");
  if (!still) {
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !raf) raf = requestAnimationFrame(tick); });
    io.observe(hero);
  }
}
start().catch(() => { canvas.hidden = true; }); // no 3D support: the still picture stays
}
