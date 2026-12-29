// 3B ofis sahnesi. window.Ofis.kur(kap, ajanlar, secildi) -> {guncelle, buyudu}
{
const T = window.THREE;
T.ColorManagement.legacyMode = false; // renkler gerçek (sRGB) değerleriyle
const AJAN_YER = [
  { x: -4.1, z: -2.0, r: 0.45, sac: 0x2a1c14, ust: 0x1f5fa8, ten: 0xd9a27e, kadin: true },
  { x: -1.35, z: -2.35, r: 0.12, sac: 0x14110f, ust: 0x1c8f8f, ten: 0xc98d68 },
  { x: 1.45, z: -2.3, r: -0.2, sac: 0x6b4326, ust: 0xb9473a, ten: 0xe3b594, kadin: true },
  { x: -3.7, z: 1.15, r: 0.75, sac: 0x3b2a20, ust: 0x45506b, ten: 0xd4a07c },
  { x: -0.7, z: 0.75, r: 0.3, sac: 0x1d1512, ust: 0x3f7d4a, ten: 0xb97d58 },
  { x: 4.0, z: -2.15, r: Math.PI - .5, sac: 0x3a2418, ust: 0x14233f, ten: 0xdba883, kadin: true, sef: true },
];

function tuval(w, h, ciz) { const c = document.createElement('canvas'); c.width = w; c.height = h; ciz(c.getContext('2d'), w, h); return c; }
function doku(c, rx = 1, ry = 1) { const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; return t; }
const zar = s => () => (s = (s * 16807) % 2147483647) / 2147483647;

function parke() {
  const r = zar(77);
  return tuval(1024, 1024, (g, w, h) => {
    const sira = 8, en = h / sira;
    for (let i = 0; i < sira; i++) {
      let x = -r() * 300;
      while (x < w) {
        const u = 260 + r() * 260, l = 44 + r() * 12;
        g.fillStyle = `hsl(${26 + r() * 5},${34 + r() * 10}%,${l}%)`; g.fillRect(x, i * en, u, en);
        g.globalAlpha = .16;
        for (let k = 0; k < 16; k++) { g.strokeStyle = r() > .5 ? '#4b2c14' : '#e6bd8a'; g.lineWidth = .6 + r() * 1.6; const y = i * en + r() * en; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + u * .3, y + r() * 8 - 4, x + u * .6, y + r() * 8 - 4, x + u, y + r() * 5 - 2); g.stroke(); }
        g.globalAlpha = 1; g.fillStyle = 'rgba(40,22,10,.55)'; g.fillRect(x, i * en, 2, en); x += u;
      }
      g.fillStyle = 'rgba(40,22,10,.55)'; g.fillRect(0, i * en, w, 2);
    }
  });
}
function kumas(renk) {
  const r = zar(9);
  return tuval(256, 256, (g, w, h) => { g.fillStyle = renk; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 4) for (let x = 0; x < w; x += 4) { g.fillStyle = `rgba(${r() > .5 ? '255,255,255' : '0,0,0'},${r() * .16})`; g.fillRect(x, y, (x + y) % 8 ? 4 : 2, (x + y) % 8 ? 2 : 4); } });
}
function sehir(gece) {
  const r = zar(31);
  return tuval(1024, 512, (g, w, h) => {
    const s = g.createLinearGradient(0, 0, 0, h);
    (gece ? [[0, '#0b1838'], [.55, '#33406f'], [.8, '#b8674f'], [1, '#f0a35e']] : [[0, '#5fa3dc'], [.6, '#b9dcf2'], [1, '#eef6f7']]).forEach(a => s.addColorStop(...a));
    g.fillStyle = s; g.fillRect(0, 0, w, h);
    g.fillStyle = gece ? '#2c3760' : '#93b4c4'; g.beginPath(); g.moveTo(0, h);
    for (let x = 0; x <= w; x += 32) g.lineTo(x, h * .66 - Math.sin(x / 120) * 34 - Math.sin(x / 47) * 12); g.lineTo(w, h); g.fill();
    for (let kat = 0; kat < 2; kat++) for (let x = -20; x < w;) {
      const u = 34 + r() * 56, y = h * (.62 + kat * .1) - r() * 110;
      g.fillStyle = gece ? ['#1d2547', '#121831'][kat] : ['#8fa6b2', '#6d8592'][kat]; g.fillRect(x, y, u, h - y);
      for (let b = y + 10; b < h - 8; b += 15) for (let a = x + 6; a < x + u - 8; a += 12) if (r() < (gece ? .42 : .8)) { g.fillStyle = gece ? `rgba(255,${200 + r() * 40 | 0},130,${.5 + r() * .5})` : 'rgba(225,238,244,.55)'; g.fillRect(a, b, 6, 8); }
      x += u + r() * 10;
    }
  });
}

function kur(kap, ajanlar, secildi, yuz) {
  const kucuk = Math.min(innerWidth, screen.width) < 720, sakin = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const cizer = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  cizer.setPixelRatio(Math.min(devicePixelRatio || 1, kucuk ? 1.6 : 2));
  cizer.outputEncoding = T.sRGBEncoding; cizer.toneMapping = T.ACESFilmicToneMapping; cizer.physicallyCorrectLights = false;
  cizer.shadowMap.enabled = true; cizer.shadowMap.type = T.PCFSoftShadowMap; cizer.shadowMap.autoUpdate = false;
  kap.prepend(cizer.domElement);
  const sahne = new T.Scene(), saat = new Date().getHours(), gece = saat < 7 || saat >= 17;
  cizer.toneMappingExposure = gece ? 0.92 : 0.98;
  sahne.background = new T.Color(gece ? 0x0a1330 : 0xc9d6de);
  const pm = new T.PMREMGenerator(cizer); sahne.environment = pm.fromScene(new T.RoomEnvironment(), .04).texture; pm.dispose();
  const kam = new T.PerspectiveCamera(38, 1, .1, 60);
  const kontrol = new T.OrbitControls(kam, cizer.domElement);
  Object.assign(kontrol, { enableDamping: true, dampingFactor: .07, enablePan: false, minDistance: 1, maxDistance: 19, minPolarAngle: .55, maxPolarAngle: 1.45, minAzimuthAngle: -.75, maxAzimuthAngle: 1.05, rotateSpeed: .6 });
  // Telefonda tek parmak sayfayı kaydırabilsin: dikey hareket sayfanın, yatay hareket sahnenin.
  cizer.domElement.style.touchAction = 'pan-y'; kontrol.enableZoom = false;

  const mat = (renk, r = .7, m = 0, ek) => { const a = new T.MeshStandardMaterial({ color: renk, roughness: r, metalness: m, envMapIntensity: .55, ...ek }); return a; };
  const M = {
    ahsap: mat(0xffffff, .5, 0, { map: doku(tuval(512, 256, (g, w, h) => { g.fillStyle = '#a8794b'; g.fillRect(0, 0, w, h); const r = zar(5); g.globalAlpha = .2; for (let i = 0; i < 60; i++) { g.strokeStyle = r() > .4 ? '#5d381a' : '#e0b27c'; g.lineWidth = .5 + r() * 2; const y = r() * h; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(w * .3, y + r() * 20 - 10, w * .7, y + r() * 20 - 10, w, y); g.stroke(); } })) }),
    siyah: mat(0x16181c, .45, .3), metal: mat(0xb9bec4, .28, .9), beyaz: mat(0xf1f0ec, .6), duvar: mat(0xe9e5dc, .95), koyu: mat(0x173a5e, .9),
    deri: mat(0x7a3f22, .42, .02, { envMapIntensity: .8 }), saksi: mat(0xd8d2c6, .8), yaprak: mat(0x2f7a3b, .6, 0, { side: T.DoubleSide }), toprak: mat(0x33241a, 1), kagit: mat(0xfbfaf5, .9, 0, { side: T.DoubleSide }),
    cam: new T.MeshPhysicalMaterial({ color: 0xffffff, roughness: .05, transparent: true, opacity: .24, metalness: 0 }), cay: mat(0xa8320f, .2, 0, { transparent: true, opacity: .9 }),
    pantolon: mat(0x2b3140, .9), kot: mat(0x34507a, .92), ayakkabi: mat(0x2a1d16, .5), hali: mat(0xffffff, 1, 0, { map: doku(kumas('#1f4f7d'), 5, 4) }), file: mat(0x23272e, .85),
  };
  const ekle = (ust, geo, m, x = 0, y = 0, z = 0, golge = 3) => { const a = new T.Mesh(geo, m); a.position.set(x, y, z); a.castShadow = !!(golge & 1); a.receiveShadow = !!(golge & 2); ust.add(a); return a; };
  const kutu = (ust, w, h, d, m, x, y, z, r = .015) => ekle(ust, new T.RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), m, x, y, z);
  const silindir = (ust, a, b, h, m, x, y, z, n = 24) => ekle(ust, new T.CylinderGeometry(a, b, h, n), m, x, y, z);
  const V = (x, y, z) => new T.Vector3(x, y, z), YUK = V(0, 1, 0);
  const uzuv = (ust, a, b, r, m) => { const y = b.clone().sub(a), u = y.length(), o = ekle(ust, new T.CapsuleGeometry(r, u, 5, 14), m, ...a.clone().add(b).multiplyScalar(.5).toArray()); o.quaternion.setFromUnitVectors(YUK, y.normalize()); return o; };

  // ODA
  const yer = ekle(sahne, new T.PlaneGeometry(12.8, 15), mat(0xffffff, .42, 0, { map: doku(parke(), 3.2, 3.6), envMapIntensity: .5 }), 0, 0, 3.1, 2); yer.rotation.x = -Math.PI / 2;
  ekle(sahne, new T.PlaneGeometry(13, 1), M.duvar, 0, .5, -4.4, 2); ekle(sahne, new T.PlaneGeometry(13, .7), M.duvar, 0, 3.35, -4.4, 2);
  const manzara = ekle(sahne, new T.PlaneGeometry(17, 5), new T.MeshBasicMaterial({ map: doku(sehir(gece)), toneMapped: false }), 0, 2.1, -6.4, 0); manzara.material.color.setScalar(gece ? .9 : 1);
  for (let i = 0; i <= 6; i++) kutu(sahne, i % 6 ? .07 : .5, 2.1, .1, i % 6 ? M.siyah : M.duvar, -6.4 + i * 2.133, 2, -4.38, .005);
  kutu(sahne, 13, .07, .22, M.beyaz, 0, 1.0, -4.32); kutu(sahne, 13, .06, .1, M.siyah, 0, 3.02, -4.36);
  const sol = ekle(sahne, new T.PlaneGeometry(15, 3.7), M.koyu, -6.4, 1.85, 3.1, 2); sol.rotation.y = Math.PI / 2;
  const sag = ekle(sahne, new T.PlaneGeometry(15, 3.7), M.duvar, 6.4, 1.85, 3.1, 2); sag.rotation.y = -Math.PI / 2;
  [[-1.6, 1.0, 0x17a2a8], [.0, .8, 0xe0b04c]].forEach(([z, w, r]) => { kutu(sahne, .04, 1.1, w, M.ahsap, 6.36, 2.05, z); const t = ekle(sahne, new T.PlaneGeometry(w - .1, 1), mat(0xffffff, .9, 0, { map: doku(tuval(128, 160, g => { g.fillStyle = '#f4efe3'; g.fillRect(0, 0, 128, 160); g.fillStyle = '#' + r.toString(16).padStart(6, '0'); g.beginPath(); g.ellipse(64, 66, 34, 34, 0, 0, 7); g.fill(); g.fillStyle = '#2f7a3b'; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(24 + i * 20, 128, 9, 26, (i - 2) * .3, 0, 7); g.fill(); } })) }), 6.335, 2.05, z, 2); t.rotation.y = -Math.PI / 2; });
  for (let i = 0; i < 26; i++) kutu(sahne, .05, 3.6, .1, M.ahsap, -6.36, 1.85, -4.1 + i * .16, .004);
  // raf
  const raf = new T.Group(); raf.position.set(-6.1, 0, 2.1); raf.rotation.y = Math.PI / 2; sahne.add(raf);
  const rr = zar(12), kr = [0x1f5fa8, 0x1c8f8f, 0xd9d2c3, 0xb9473a, 0x24344f, 0xe0b04c, 0x5c7d4a];
  const kitapGeo = new T.BoxGeometry(1, 1, 1), kitaplar = new T.InstancedMesh(kitapGeo, mat(0xffffff, .8), 96); let kn = 0; const gec = new T.Object3D(); kitaplar.castShadow = true;
  for (let k = 0; k < 5; k++) { kutu(raf, 2.3, .04, .36, M.ahsap, 0, .35 + k * .52, 0, .006); if (k < 4) for (let x = -1.05; x < 1.02 && kn < 96;) { const w = .035 + rr() * .045, h = .26 + rr() * .14; if (rr() < .14) { x += .2; continue; } gec.position.set(x + w / 2, .37 + k * .52 + h / 2, .02); gec.scale.set(w, h, .24); gec.rotation.z = rr() < .1 ? .12 : 0; gec.updateMatrix(); kitaplar.setMatrixAt(kn, gec.matrix); kitaplar.setColorAt(kn++, new T.Color(kr[rr() * kr.length | 0])); x += w + .006; } }
  kitaplar.count = kn; raf.add(kitaplar); [-1.16, 1.16].forEach(x => kutu(raf, .04, 2.5, .36, M.ahsap, x, 1.25, 0, .006));

  // bitki
  const bitki = (x, z, s = 1, tur = 0) => { const g = new T.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); sahne.add(g); silindir(g, .2, .15, .36, M.saksi, 0, .18, 0); silindir(g, .18, .18, .02, M.toprak, 0, .355, 0); const r = zar(100 + x * 13 + z * 7 | 0 || 3);
    const sekil = new T.Shape(); sekil.moveTo(0, 0); sekil.bezierCurveTo(.11, .1, .1, .32, 0, .46); sekil.bezierCurveTo(-.1, .32, -.11, .1, 0, 0); const yg = new T.ShapeGeometry(sekil, 8), p = yg.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, -(p.getY(i) ** 2) * .7 + Math.abs(p.getX(i)) * .5); yg.computeVertexNormals();
    for (let i = 0; i < 20; i++) { const a = i * 2.4, h = .55 + r() * (tur ? .5 : .85), uc = V(Math.cos(a) * .1 * h, h, Math.sin(a) * .1 * h); if (i % 2 === 0) uzuv(g, V(0, .35, 0), uc, .008, M.yaprak); const l = ekle(g, yg, M.yaprak, ...uc.toArray()); l.rotation.set(0, -a + Math.PI / 2, 0); l.rotateX(.35 + r() * .8); l.scale.setScalar(.75 + r() * .5); } return g; };
  bitki(-5.6, -3.7, 1.35); bitki(3.35, -3.75, 1.2, 1); bitki(5.8, -.1, 1.3);

  // EKRAN dokuları
  const ekranlar = [];
  const ekranYap = (i) => { const c = tuval(320, 184, () => { }), t = doku(c); const e = { c, t, i, kay: 0, r: zar(i * 91 + 7), son: -1 }; ekranlar.push(e); return new T.MeshBasicMaterial({ map: t, toneMapped: false }); };
  const cizEkran = (e, z) => { const g = e.c.getContext('2d'), W = 320, H = 184, k = Math.floor(z * 2.5); if (k === e.son) return; e.son = k; const tur = e.i % 5; g.fillStyle = ['#0d1b34', '#f6f8fb', '#101a2c', '#f7f5ef', '#0c2420'][tur]; g.fillRect(0, 0, W, H); g.fillStyle = ['#1f5fa8', '#0b2e6b', '#24344f', '#b9473a', '#1c8f6a'][tur]; g.fillRect(0, 0, W, 16);
    const r = zar(e.i * 991 + 5);
    if (tur === 0) for (let y = 0; y < 11; y++) { const s = (y + k) % 40, q = zar(s * 57 + 3); let x = 12 + (q() * 3 | 0) * 14; for (let a = 0; a < 4; a++) { const u = 16 + q() * 62; g.fillStyle = ['#7ad0ff', '#ffd27a', '#8be0b4', '#cdd8ee'][q() * 4 | 0]; g.fillRect(x, 26 + y * 14, y === 10 && a > k % 4 ? 0 : u, 6); x += u + 8; } }
    if (tur === 1) { ['#17a2a8', '#ffcf5c', '#e2674a'].forEach((f, a) => { g.fillStyle = f; const s = 1 + Math.sin(z * .8 + a * 2) * .12; g.fillRect(18 + a * 64, 34, 54 * s, 60); }); g.strokeStyle = '#0b2e6b'; g.lineWidth = 3; g.beginPath(); for (let x = 0; x <= 180; x += 6) g.lineTo(18 + x, 132 + Math.sin(x / 22 + z) * 18); g.stroke(); g.fillStyle = '#dfe6ee'; g.fillRect(222, 30, 84, 134); g.fillStyle = '#0b2e6b'; for (let y = 0; y < 6; y++) g.fillRect(230, 40 + y * 20, 30 + r() * 38, 6); }
    if (tur === 2) for (let y = 0; y < 7; y++) { const o = (y + (k / 3 | 0)) % 20; g.fillStyle = '#e8c15a'; g.fillRect(14, 28 + y * 22, 18, 12); g.fillStyle = '#c8d3e6'; g.fillRect(42, 30 + y * 22, 60 + (o * 37) % 110, 7); g.fillStyle = '#2b3b5c'; g.fillRect(236, 30 + y * 22, 68, 7); g.fillStyle = '#3cc7b4'; g.fillRect(236, 30 + y * 22, y === 3 ? (k * 6) % 68 : 68, 7); }
    if (tur === 3) for (let y = 0; y < 5; y++) for (let x = 0; x < 7; x++) { const n = y * 7 + x; g.fillStyle = n === k % 35 ? '#b9473a' : r() < .3 ? '#ffd889' : '#e6e1d4'; g.fillRect(14 + x * 42, 26 + y * 31, 38, 27); }
    if (tur === 4) { g.strokeStyle = '#1f4d42'; g.lineWidth = 1; for (let y = 30; y < 180; y += 24) { g.beginPath(); g.moveTo(12, y); g.lineTo(308, y); g.stroke(); } ['#7be0a4', '#ffd27a'].forEach((f, a) => { g.strokeStyle = f; g.lineWidth = 3; g.beginPath(); for (let x = 0; x <= 296; x += 8) g.lineTo(12 + x, 105 + a * 26 - x * .16 + Math.sin((x + k * 8) / (26 + a * 9)) * 15); g.stroke(); }); }
    e.t.needsUpdate = true; };

  // İNSAN
  const insan = (g, o) => {
    const ten = mat(o.ten, .62, 0, { envMapIntensity: .35 }), sac = mat(o.sac, .75), ust = mat(o.ust, .88, 0, { envMapIntensity: .3 }), alt = o.alt || M.pantolon;
    const govde = new T.Group(); govde.position.y = o.otur; govde.rotation.x = o.egim; g.add(govde);
    const prof = [[.0, 0], [.155, 0], [.172, .06], [.158, .2], [.182, .36], [.188, .43], [.15, .5], [.07, .54], [0, .545]].map(a => new T.Vector2(...a));
    const t = ekle(govde, new T.LatheGeometry(new T.SplineCurve(prof).getPoints(26), 26), ust); t.scale.z = .66;
    ekle(govde, new T.CylinderGeometry(.05, .058, .12, 16), ten, 0, .57, .0);
    const kafa = new T.Group(); kafa.position.set(0, .73, -.015); govde.add(kafa); const yuz = ekle(kafa, new T.SphereGeometry(.105, 28, 22), ten); yuz.scale.set(.88, 1.16, .98);
    const s1 = ekle(kafa, new T.SphereGeometry(.113, 28, 18, 0, 6.283, 0, 1.75), sac, 0, .018, .014); s1.scale.set(.92, 1.12, 1.0); s1.rotation.x = .42;
    if (o.kadin) { const a = ekle(kafa, new T.SphereGeometry(.1, 20, 16), sac, 0, -.04, .055); a.scale.set(1, 1.5, .62); }
    const burun = ekle(kafa, new T.ConeGeometry(.014, .04, 10), ten, 0, -.008, -.108); burun.rotation.x = -.25;
    [-1, 1].forEach(y => { const k = ekle(kafa, new T.SphereGeometry(.024, 12, 10), ten, y * .092, -.005, .008); k.scale.x = .5; ekle(kafa, new T.SphereGeometry(.0085, 10, 8), M.siyah, y * .034, .018, -.097); const kas = kutu(kafa, .034, .006, .008, sac, y * .034, .04, -.098, .002); kas.rotation.z = -y * .08; });
    const agiz = kutu(kafa, .036, .005, .006, mat(0x9b4a40, .7), 0, -.048, -.094, .002); if (o.gozluk) [-1, 1].forEach(y => { const c = ekle(kafa, new T.TorusGeometry(.022, .003, 8, 20), M.siyah, y * .034, .016, -.106); });
    // kollar: dirsekten dönen ön kol
    const onkol = [-1, 1].map(y => { const omuz = V(y * .185, .44, 0), dirsek = V(y * (o.dx || .235), .2, o.dz || -.09); uzuv(govde, omuz, dirsek, .046, ust); const e = new T.Group(); e.position.copy(dirsek); govde.add(e); const el = (o.el && o.el[y > 0 ? 1 : 0]) || V(-y * .1, .015, -.27); uzuv(e, V(0, 0, 0), el.clone().multiplyScalar(.82), .037, ust); const avuc = ekle(e, new T.SphereGeometry(.04, 14, 10), ten, ...el.toArray()); avuc.scale.set(.85, .55, 1.25); return e; });
    const kalca = [-1, 1].map(y => V(y * .085, o.otur + .05, -.02));
    (o.bacak || [[V(-.1, o.otur + .03, -.42), V(-.1, .09, -.4)], [V(.1, o.otur + .03, -.42), V(.11, .09, -.46)]]).forEach(([diz, bilek], i) => { uzuv(g, kalca[i], diz, .072, alt); uzuv(g, diz, bilek, .052, alt); const a = ekle(g, new T.CapsuleGeometry(.042, .13, 5, 12), M.ayakkabi, bilek.x, Math.max(.05, bilek.y - .035), bilek.z - .06); a.rotation.x = o.ayak && o.ayak[i] || Math.PI / 2; });
    return { govde, kafa, onkol };
  };

  // MASALAR
  const kisiler = [];
  AJAN_YER.forEach((a, i) => {
    const g = new T.Group(); g.position.set(a.x, 0, a.z); g.rotation.y = a.r; sahne.add(g);
    kutu(g, 1.62, .04, .78, M.ahsap, 0, .74, 0, .012); [[-.74, -.32], [.74, -.32], [-.74, .32], [.74, .32]].forEach(([x, z]) => kutu(g, .045, .72, .045, M.siyah, x, .36, z, .006)); kutu(g, 1.45, .3, .02, M.siyah, 0, .55, -.33, .004); kutu(g, .38, .5, .55, M.beyaz, .54, .3, -.02, .02);
    const em = ekranYap(i);
    [a.sef ? [-.5, .5, .5, .3] : [0, 0, .66, .385], ...(i % 2 && !a.sef ? [[-.6, .42, .44, .27]] : [])].forEach(([x, ry, w, h], k) => { const m = new T.Group(); m.position.set(x, 1.09, -.17 + (k ? .04 : 0)); m.rotation.y = ry; g.add(m); kutu(m, w + .03, h + .03, .025, M.siyah, 0, 0, 0, .008); ekle(m, new T.PlaneGeometry(w, h), em, 0, 0, .0145, 0); kutu(m, .05, .26, .03, M.metal, 0, -.25, -.03, .006); kutu(m, .24, .012, .17, M.metal, 0, -.335, 0, .005); });
    kutu(g, .42, .018, .14, M.beyaz, 0, .771, .17, .006); for (let r = 0; r < 3; r++) kutu(g, .39, .006, .032, M.file, 0, .783, .13 + r * .04, .002); const fare = ekle(g, new T.SphereGeometry(.035, 14, 10), M.beyaz, .32, .768, .19); fare.scale.set(.8, .5, 1.3);
    silindir(g, .038, .033, .09, [M.beyaz, M.koyu][i % 2], -.36, .805, .12); silindir(g, .034, .034, .004, M.toprak, -.36, .846, .12); for (let k = 0; k < 4; k++) { const p = kutu(g, .21, .004, .29, M.kagit, .57, .764 + k * .005, .1, .001); p.rotation.y = .1 * (k - 1); }
    // masa lambası
    silindir(g, .06, .07, .02, M.siyah, .68, .77, -.2); uzuv(g, V(.68, .78, -.2), V(.7, 1.12, -.24), .007, M.siyah); uzuv(g, V(.7, 1.12, -.24), V(.56, 1.24, -.1), .007, M.siyah); const b = ekle(g, new T.ConeGeometry(.065, .09, 20, 1, true), mat([0x1f5fa8, 0x17a2a8, 0xe2674a, 0xe0b04c, 0x3f7d4a, 0xd9a93a][i], .4, .2, { side: T.DoubleSide }), .54, 1.22, -.08); ekle(g, new T.SphereGeometry(.022, 12, 8), new T.MeshBasicMaterial({ color: 0xffe2ae }), .54, 1.195, -.08, 0);
    if (a.sef) { kutu(g, 1.5, .5, .025, M.ahsap, 0, .46, -.36, .006); const isim = kutu(g, .42, .11, .02, mat(0xffffff, .5, 0), 0, .82, -.33, .004); isim.material = mat(0xe8c15a, .35, .5); const yz = ekle(g, new T.PlaneGeometry(.4, .1), new T.MeshBasicMaterial({ map: doku(tuval(256, 64, c => { c.fillStyle = '#e8c15a'; c.fillRect(0, 0, 256, 64); c.fillStyle = '#14233f'; c.font = 'bold 44px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('ŞEF', 128, 35); })) }), 0, .82, -.342, 0); yz.rotation.y = Math.PI; }
    // sandalye
    const s = new T.Group(); s.position.z = .74; g.add(s); kutu(s, .5, .08, .48, M.file, 0, .47, 0, .035); const srt = kutu(s, .46, .6, .055, M.file, 0, .87, .27, .027); srt.rotation.x = .12; kutu(s, .06, .3, .03, M.metal, 0, .62, .28, .01); silindir(s, .028, .028, .36, M.metal, 0, .27, 0); for (let k = 0; k < 5; k++) { const q = k * 1.2566, u = V(Math.cos(q) * .28, .075, Math.sin(q) * .28); uzuv(s, V(0, .1, 0), u, .017, M.siyah); ekle(s, new T.SphereGeometry(.032, 12, 8), M.siyah, u.x, .033, u.z); } [-1, 1].forEach(y => { kutu(s, .05, .03, .27, M.siyah, y * .28, .7, 0, .012); uzuv(s, V(y * .28, .69, .02), V(y * .24, .48, .04), .011, M.siyah); });
    const k = new T.Group(); k.position.z = .74; g.add(k);
    const p = insan(k, { ...a, otur: .52, egim: -.09, alt: i % 2 ? M.kot : M.pantolon, gozluk: i === 1 || i === 3 || a.sef, dx: .24, dz: -.13, el: [V(.1, .04, -.27), V(-.1, .04, -.27)] });
    const ic = new T.PointLight([0x7fb2ff, 0xd8e8ff, 0x86a6ff, 0xffe3b0, 0x7dffc4, 0xffe0a0][i], gece ? .42 : .16, 1.8, 2); ic.position.set(0, 1.12, .2); g.add(ic);
    const ust = g.localToWorld(V(0, 1.72, .7)); g.updateMatrixWorld(); kisiler.push({ ...p, g, faz: i * 1.7, nokta: g.localToWorld(V(0, 1.55, .74)), masa: g.localToWorld(V(.1, .95, .05)) });
  });

  // SENİN KÖŞEN: deri berjer, puf, lambader, sehpa, çay
  const kose = new T.Group(); kose.position.set(3.75, 0, 1.45); kose.rotation.y = 2.25; sahne.add(kose);
  const hali = ekle(sahne, new T.CircleGeometry(1.75, 48), M.hali, 3.75, .012, 1.4, 2); hali.rotation.x = -Math.PI / 2; const kenar = ekle(sahne, new T.RingGeometry(1.66, 1.75, 48), mat(0xe9dfc8, 1), 3.75, .014, 1.4, 2); kenar.rotation.x = -Math.PI / 2;
  kutu(kose, .82, .2, .78, M.deri, 0, .26, 0, .07); kutu(kose, .6, .15, .66, M.deri, 0, .4, -.05, .07); const sirt = kutu(kose, .7, .86, .2, M.deri, 0, .76, .36, .09); sirt.rotation.x = .26; const bas = kutu(kose, .5, .2, .15, M.deri, 0, 1.13, .39, .07); bas.rotation.x = .26;
  [-1, 1].forEach(y => { kutu(kose, .15, .42, .76, M.deri, y * .4, .43, .02, .07); const kulak = kutu(kose, .1, .5, .3, M.deri, y * .36, .95, .33, .05); kulak.rotation.x = .26; }); [[-.33, -.3], [.33, -.3], [-.33, .32], [.33, .32]].forEach(([x, z]) => silindir(kose, .025, .016, .17, M.ahsap, x, .085, z, 12));
  kutu(kose, .56, .2, .44, M.deri, 0, .33, -1.02, .08); [[-.2, -1.17], [.2, -1.17], [-.2, -.87], [.2, -.87]].forEach(([x, z]) => silindir(kose, .02, .014, .24, M.ahsap, x, .12, z, 10));
  const ben = insan(kose, { ten: 0xc08f74, sac: 0x2b221d, ust: 0x24466e, alt: mat(0xb29a74, .92), otur: .47, egim: .24, dx: .3, dz: -.05, el: [V(.02, -.02, -.25), V(-.13, .13, -.2)], bacak: [[V(-.12, .56, -.46), V(-.05, .5, -.98)], [V(.12, .58, -.46), V(.03, .59, -.97)]], ayak: [.25, .3] });
  ben.govde.position.z = .08; ben.govde.children.forEach(() => { });
  { const e = ben.onkol[1], c = new T.Group(); c.position.set(-.13, .15, -.24); e.add(c); c.rotation.x = -.24; const pr = [[.012, 0], [.024, .003], [.027, .02], [.019, .045], [.026, .08]].map(a => new T.Vector2(...a)); ekle(c, new T.LatheGeometry(pr, 20), M.cam, 0, 0, 0, 0); ekle(c, new T.LatheGeometry([[0, .004], [.023, .004], [.025, .02], [.018, .044], [.022, .066], [0, .066]].map(a => new T.Vector2(...a)), 20), M.cay, 0, 0, 0, 0); }
  const sehpa = new T.Group(); sehpa.position.set(.82, 0, -.12); kose.add(sehpa); silindir(sehpa, .24, .24, .025, M.ahsap, 0, .5, 0, 36); silindir(sehpa, .015, .015, .48, M.siyah, 0, .25, 0); silindir(sehpa, .16, .17, .015, M.siyah, 0, .01, 0); [0x1f5fa8, 0xe0b04c, 0xb9473a].forEach((r, i) => { const q = kutu(sehpa, .2, .028, .14, mat(r, .8), -.04, .528 + i * .029, .02, .004); q.rotation.y = i * .3; }); silindir(sehpa, .05, .05, .008, M.beyaz, .13, .517, -.1);
  const lamb = new T.Group(); lamb.position.set(-.85, 0, .35); kose.add(lamb); silindir(lamb, .15, .16, .025, M.siyah, 0, .013, 0); silindir(lamb, .012, .012, 1.6, M.metal, 0, .82, 0); ekle(lamb, new T.CylinderGeometry(.15, .23, .3, 32, 1, true), new T.MeshStandardMaterial({ color: 0xf6e3bd, emissive: 0xffc777, emissiveIntensity: gece ? .75 : .3, side: T.DoubleSide, roughness: 1 }), 0, 1.7, 0, 0);
  const li = new T.PointLight(0xffc27a, gece ? 1.5 : .5, 5.5, 1.8); li.position.set(0, 1.62, 0); lamb.add(li);

  // IŞIK
  const gunes = new T.DirectionalLight(gece ? 0xffb07a : 0xfff2dc, gece ? .75 : 1.5); gunes.position.set(gece ? 5 : 4.5, 6.5, gece ? 5 : 4); gunes.target.position.set(-.6, 0, -.6); sahne.add(gunes, gunes.target); gunes.castShadow = true;
  const gk = gunes.shadow; gk.mapSize.setScalar(kucuk ? 1024 : 2048); Object.assign(gk.camera, { left: -7.5, right: 7.5, top: 6, bottom: -6, near: 1, far: 18 }); gk.bias = -.0006; gk.normalBias = .025; gk.radius = 5;
  sahne.add(new T.HemisphereLight(gece ? 0x7f95cf : 0xdfeeff, 0x6d4a2c, gece ? .32 : .4));
  [-3, .2].forEach(x => { const s = kutu(sahne, 2.4, .05, .16, M.siyah, x, 3.1, -.7, .01); const p = ekle(sahne, new T.PlaneGeometry(2.3, .1), new T.MeshBasicMaterial({ color: 0xfff1d8 }), x, 3.07, -.7, 0); p.rotation.x = Math.PI / 2; [-1, 1].forEach(y => uzuv(sahne, V(x + y, 3.12, -.7), V(x + y, 3.7, -.7), .004, M.siyah)); const l = new T.PointLight(0xffe6c2, gece ? .8 : .35, 7, 1.7); l.position.set(x, 2.95, -.7); sahne.add(l); });

  // ETKİNLİK: masadan masaya giden kâğıtlar, buhar
  const kagitlar = [0, 1, 2].map(i => { const m = ekle(sahne, new T.PlaneGeometry(.2, .28), M.kagit, 0, -5, 0, 0); return { m, t: i * 1.5, bas: i, son: (i + 2) % 5 }; });
  const bd = new T.CanvasTexture(tuval(64, 64, g => { const s = g.createRadialGradient(32, 32, 0, 32, 32, 32); s.addColorStop(0, 'rgba(255,255,255,.5)'); s.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = s; g.fillRect(0, 0, 64, 64); }));
  const buhar = []; const buharEkle = p => { for (let i = 0; i < 4; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: bd, transparent: true, depthWrite: false, opacity: 0 })); sahne.add(s); buhar.push({ s, p, f: i / 4 }); } };
  sahne.updateMatrixWorld(true); kisiler.forEach(k => buharEkle(k.g.localToWorld(V(-.36, .86, .12)))); buharEkle(ben.onkol[1].localToWorld(V(-.13, .23, -.26)));
  const benNokta = kose.localToWorld(V(0, 1.5, .25));

  // ETİKETLER
  const et = document.createElement('div'); et.className = 'etiketler'; kap.append(et);
  const etiket = kisiler.map((k, i) => { const b = document.createElement('button'); b.type = 'button'; b.onclick = () => { secildi(i); odak(i); }; et.append(b); return { b, p: k.nokta }; });
  const benE = document.createElement('button'); benE.type = 'button'; benE.className = 'ben'; benE.textContent = 'Ben'; benE.onclick = () => { secildi(-1); odak(-1); }; et.append(benE); etiket.push({ b: benE, p: benNokta });
  const guncelle = l => l.forEach((a, i) => { if (etiket[i] && i < kisiler.length) { etiket[i].b.textContent = a.ad; etiket[i].b.classList.toggle('calisiyor', !!a.calisiyor); } }); guncelle(ajanlar);

  let hedef = null; const bak = V(.05, .75, -.35);
  const genel = () => { const o = kam.aspect, dar = o < 1.1, u = dar ? Math.min(17, 11.6 / Math.max(.55, o)) : Math.max(9.4, 13 / Math.sqrt(o)), b = dar ? V(.55, 1.35, -.2) : bak.clone(); return { k: (dar ? V(1.6, 4.3, 8.2) : V(2.0, 3.7, 8.2)).normalize().multiplyScalar(u).add(b), b }; };
  const odak = i => { if (i === undefined || i === null) hedef = genel(); else { const p = i < 0 ? benNokta : kisiler[i].nokta, dar = kam.aspect < 1.1, b = p.clone(); b.y = dar ? .1 : .95; const yon = i < 0 ? (yuz ? V(-.72, .16, 1) : V(-.1, .32, 1)) : V(.75, .42, 1); if (i < 0 && yuz) b.y = dar ? 1 : 1.13; hedef = { k: b.clone().add(yon.normalize().multiplyScalar(i < 0 && yuz ? (dar ? 2 : 1.45) : dar ? 4.9 : 3.7)), b }; } if (sakin) { kam.position.copy(hedef.k); kontrol.target.copy(hedef.b); hedef = null; } iste(); };
  kontrol.addEventListener('start', () => { hedef = null; });
  let ilk = true; const boyut = () => { const w = kap.clientWidth, h = kap.clientHeight; if (!w || !h) return; cizer.setSize(w, h, false); kam.aspect = w / h; kam.fov = w / h < 1.1 ? 45 : 36; kam.updateProjectionMatrix(); if (ilk) { const g = genel(); kam.position.copy(g.k); kontrol.target.copy(g.b); ilk = false; } cizer.shadowMap.needsUpdate = true; iste(); };
  const ip = V(0, 0, 0); let z0 = performance.now(), z = 0, gorunur = true, sonKare = 0;
  const kare = simdi => { bekliyor = false; if (!gorunur || document.hidden) return; if (kucuk && simdi - sonKare < 30) { iste(); return; } sonKare = simdi; const dt = Math.min(.05, (simdi - z0) / 1000); z0 = simdi; if (!sakin) z += dt;
    ekranlar.forEach(e => cizEkran(e, z + e.i));
    kisiler.forEach((k, i) => { const yaz = Math.sin(z * .55 + k.faz) > -.55 ? 1 : 0; k.onkol.forEach((o, y) => { o.rotation.x = yaz * (Math.sin(z * (13 + y * 2.3) + k.faz) * .035 + Math.sin(z * 7.1 + y * 2) * .02); }); k.kafa.rotation.y = Math.sin(z * .4 + k.faz) * .22 * (yaz ? .4 : 1.5); k.kafa.rotation.x = -.05 + Math.sin(z * .7 + k.faz) * .04; k.govde.scale.y = 1 + Math.sin(z * 1.5 + k.faz) * .006; });
    ben.kafa.rotation.y = Math.sin(z * .3) * .28; ben.kafa.rotation.x = -.16 + Math.sin(z * .5) * .03; ben.govde.scale.y = 1 + Math.sin(z * 1.2) * .008;
    kagitlar.forEach(k => { k.t += sakin ? 0 : dt / 2.6; const t = k.t % 2; if (t < 1) { const a = kisiler[k.bas].masa, b = kisiler[k.son].masa, e = t * t * (3 - 2 * t); k.m.position.lerpVectors(a, b, e); k.m.position.y += Math.sin(Math.PI * t) * .85; k.m.rotation.set(-1.2 + Math.sin(t * 9) * .3, t * 5, Math.sin(t * 7) * .3); k.gitti = false; } else { k.m.position.y = -5; if (!k.gitti) { k.gitti = true; k.bas = k.son; k.son = (k.son + 1 + (z * 10 | 0) % 4) % 5; } } });
    buhar.forEach(b => { const t = (z * .28 + b.f) % 1; b.s.position.set(b.p.x + Math.sin(t * 6 + b.f * 9) * .018, b.p.y + t * .24, b.p.z); b.s.scale.setScalar(.03 + t * .1); b.s.material.opacity = Math.sin(t * Math.PI) * .32; });
    if (hedef) { const k = 1 - Math.pow(.02, dt); kam.position.lerp(hedef.k, k); kontrol.target.lerp(hedef.b, k); if (kam.position.distanceTo(hedef.k) < .02) hedef = null; }
    kontrol.update(); cizer.render(sahne, kam);
    const W = kap.clientWidth, H = kap.clientHeight; etiket.forEach(e => { ip.copy(e.p).project(kam); const x = (ip.x + 1) / 2 * W, y = (1 - ip.y) / 2 * H; e.b.style.transform = `translate(${x}px,${y}px) translate(-50%,-100%)`; e.b.style.visibility = ip.z < 1 && x > 24 && x < W - 24 && y > 96 && y < H ? 'visible' : 'hidden'; });
    if (!sakin || hedef) iste(); };
  // YAKINLAŞMA: parmakların altındaki nokta yerinde kalır. İki parmak, + ve −, Ctrl+tekerlek; karaktere dokununca ona gider.
  const isin = new T.Raycaster(), tuv = cizer.domElement, UZ = [1.1, 19];
  const vur = (x, y) => { const k = tuv.getBoundingClientRect(); isin.setFromCamera({ x: (x - k.left) / k.width * 2 - 1, y: 1 - (y - k.top) / k.height * 2 }, kam); return isin.intersectObjects(sahne.children, true).find(h => h.object.isMesh); };
  const olcek = (P, c, t, s) => { const u = c.distanceTo(t), k = Math.min(UZ[1], Math.max(UZ[0], u * s)) / u; return { k: P.clone().add(c.clone().sub(P).multiplyScalar(k)), b: P.clone().add(t.clone().sub(P).multiplyScalar(k)) }; };
  const parmak = new Map(); let cimdik = null, dokunus = null;
  const ikili = () => { const [a, b] = [...parmak.values()]; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, u: Math.max(20, Math.hypot(a.x - b.x, a.y - b.y)) }; };
  kap.addEventListener('touchstart', e => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false }); kap.addEventListener('touchmove', e => { if (e.touches.length > 1 || cimdik) e.preventDefault(); }, { passive: false });
  kap.addEventListener('pointerdown', e => { if (e.target.closest('#kartvizit,.ust button,.yk')) return; parmak.set(e.pointerId, { x: e.clientX, y: e.clientY }); dokunus = parmak.size === 1 && e.target === tuv ? { x: e.clientX, y: e.clientY, t: performance.now() } : null; if (parmak.size === 2) { const i = ikili(), h = vur(i.x, i.y); hedef = null; kontrol.enabled = false; cimdik = { u: i.u, P: h ? h.point.clone() : kontrol.target.clone(), c: kam.position.clone(), t: kontrol.target.clone() }; } });
  addEventListener('pointermove', e => { if (!parmak.has(e.pointerId)) return; parmak.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (cimdik && parmak.size === 2) { const y = olcek(cimdik.P, cimdik.c, cimdik.t, cimdik.u / ikili().u); kam.position.copy(y.k); kontrol.target.copy(y.b); iste(); } });
  const birak = e => { if (!parmak.delete(e.pointerId)) return; if (cimdik && parmak.size < 2) { cimdik = null; if (kam.position.distanceTo(kontrol.target) > genel().k.distanceTo(genel().b) * .97) hedef = genel(); } if (!parmak.size) kontrol.enabled = true; iste(); };
  addEventListener('pointerup', e => { const d = dokunus; if (d && parmak.size === 1 && parmak.has(e.pointerId) && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 9 && performance.now() - d.t < 500) { let o = vur(e.clientX, e.clientY)?.object; for (; o; o = o.parent) { const i = o === kose ? -1 : kisiler.findIndex(k => k.g === o); if (o === kose || i >= 0) { secildi(i); odak(i); break; } } } dokunus = null; birak(e); });
  addEventListener('pointercancel', birak);
  tuv.addEventListener('wheel', e => { if (!e.ctrlKey) return; e.preventDefault(); const h = vur(e.clientX, e.clientY), y = olcek(h ? h.point : kontrol.target, kam.position, kontrol.target, Math.exp(e.deltaY * .01)); hedef = null; kam.position.copy(y.k); kontrol.target.copy(y.b); iste(); }, { passive: false });
  const yk = document.createElement('div'); yk.className = 'yk'; et.style.touchAction = 'pan-y'; etiket.forEach(e => { e.b.style.touchAction = 'pan-y'; }); yk.style.cssText = 'position:absolute;right:14px;bottom:14px;display:flex;flex-direction:column;gap:8px;z-index:2';
  [['+', 'Yakınlaş', .62], ['−', 'Uzaklaş', 1.6]].forEach(([m, ad, s]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = m; b.setAttribute('aria-label', ad); b.style.cssText = 'width:46px;height:46px;border-radius:12px;border:1px solid #ffffff55;background:#0b2e6bdd;color:#fff;font:700 24px/1 system-ui,sans-serif;cursor:pointer';
    b.onclick = () => { const n = hedef || { k: kam.position, b: kontrol.target }, y = olcek(n.b, n.k, n.b, s), g = genel(); hedef = s > 1 && y.k.distanceTo(y.b) > g.k.distanceTo(g.b) * .97 ? g : y; if (sakin) { kam.position.copy(hedef.k); kontrol.target.copy(hedef.b); hedef = null; } iste(); }; yk.append(b); });
  kap.append(yk);
  let bekliyor = false; function iste() { if (!bekliyor) { bekliyor = true; requestAnimationFrame(kare); } }
  kontrol.addEventListener('change', () => { if (sakin) iste(); });
  new ResizeObserver(boyut).observe(kap); new IntersectionObserver(e => { gorunur = e[e.length - 1].isIntersecting; if (gorunur) { z0 = performance.now(); iste(); } }).observe(kap);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { z0 = performance.now(); iste(); } });
  cizer.domElement.addEventListener('webglcontextlost', e => { e.preventDefault(); kap.classList.add('yok'); });
  // Sertaç'ın yüzü: fotoğraf, yüz hattına göre biçimlenmiş başa önden giydirilir.
  const yuzTak = (kisi, img) => {
    const S = 3000, MX = 862, ky = p => -.118 + (1715 - p) / S, U = p => (p - 500) / 700, W = p => 1 - (p - 740) / 990;
    const HAT = [[985, 585, 1108], [1100, 582, 1122], [1200, 580, 1122], [1250, 592, 1120], [1300, 608, 1119], [1350, 630, 1119], [1400, 642, 1120], [1450, 656, 1120], [1500, 670, 1116], [1550, 684, 1104], [1600, 708, 1078], [1650, 748, 1026], [1680, 788, 984], [1702, 828, 938]];
    const hat = p => { let i = 1; while (i < HAT.length - 1 && HAT[i][0] < p) i++; const a = HAT[i - 1], b = HAT[i], t = Math.min(1, Math.max(0, (p - a[0]) / (b[0] - a[0]))); return [a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; };
    const der = p => p < 1500 ? .1 : .1 - .034 * ((p - 1500) / 202) ** 2, G = (x, y, a, b, c, d) => Math.exp(-(((x - a) / c) ** 2) - ((y - b) / d) ** 2);
    const izgara = (n, m, f) => { const p = [], u = [], q = []; for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { const r = f(i / n, j / m); p.push(r[0], r[1], r[2]); u.push(r[3] || 0, r[4] || 0); if (i < n && j < m) { const a = i * (m + 1) + j, b = a + m + 1; q.push(a, b, a + 1, b, b + 1, a + 1); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.setIndex(q); g.computeVertexNormals(); return g; };
    const { kafa } = kisi; kafa.clear(); kafa.scale.setScalar(1.24); kafa.position.y = .712;
    const resim = new T.Texture(img); resim.encoding = T.sRGBEncoding; resim.anisotropy = cizer.capabilities.getMaxAnisotropy(); resim.needsUpdate = true;
    const deri = new T.MeshStandardMaterial({ map: resim, roughness: .8, envMapIntensity: .35, emissive: 0xffffff, emissiveMap: resim, emissiveIntensity: .16, side: T.DoubleSide });
    const onYuz = izgara(60, 48, (i, j) => { const alt = Math.max(0, i - .94) / .06, p = 985 + Math.min(1, i / .94) * 717, [l, r] = hat(p), a = (j - .5) * Math.PI, px = (l + r) / 2 + (r - l) / 2 * Math.sin(a), k = Math.cos(a);
      let z = der(p) * Math.pow(k, .8); z += (.02 * G(px, p, 850, 1335, 46, 62) + .011 * G(px, p, 846, 1240, 34, 70) + .006 * G(px, p, 860, 1475, 110, 45) + .006 * G(px, p, 865, 1640, 90, 50) + .007 * G(px, p, 700, 1230, 110, 85) + .007 * G(px, p, 985, 1215, 115, 85)) * Math.min(1, k * 2.5);
      return [-(px - MX) / S * (1 - alt * .5), ky(p) - alt * .008 * k, -z * (1 - alt * .75), U(px), W(p)]; });
    ekle(kafa, onYuz, deri);
    const ten = mat(0xb98a72, .7, 0, { envMapIntensity: .3, side: T.DoubleSide }), sac = mat(0x2c2420, .95, 0, { envMapIntensity: .2, side: T.DoubleSide }), sp = mat(0x37363e, .92, 0, { envMapIntensity: .25, side: T.DoubleSide });
    const arka = (a, b, m, kat) => ekle(kafa, izgara(20, 24, (i, j) => { const p = a + (b - a) * i, [l, r] = hat(Math.min(1640, p)), q = (j - .5) * Math.PI; return [-((l + r) / 2 - MX + (r - l) / 2 * Math.sin(q)) / S * kat, ky(p), Math.cos(q) * (p < 1450 ? .1 : .1 - .04 * ((p - 1450) / 252) ** 1.5)]; }), m);
    arka(985, 1400, sac, 1.004); arka(1395, 1702, ten, .998);
    [[1138, 1], [580, -1]].forEach(([p, y]) => { const k = ekle(kafa, new T.SphereGeometry(.026, 16, 14), ten, -(p - MX) / S, ky(1270), .012); k.scale.set(.42, 1.15, .75); k.rotation.y = y * .35; kutu(kafa, .005, .009, .075, M.siyah, -(p - MX) / S * .985, ky(1195), -.018, .002); });
    // şapka: kumaş rengi ve işleme fotoğraftan
    const kep = doku(tuval(2048, 512, (g, w, h) => { g.fillStyle = '#26252b'; g.fillRect(0, 0, w, h); const r = zar(3); for (let i = 0; i < 9000; i++) { g.fillStyle = r() > .5 ? 'rgba(255,255,255,.03)' : 'rgba(0,0,0,.09)'; g.fillRect(r() * w, r() * h, 3, 1.5); }
      const s = tuval(260, 200, c => { c.save(); c.beginPath(); [[0, 84], [104, 20], [140, 12], [260, 42], [260, 200], [0, 200]].forEach(q => c.lineTo(...q)); c.clip(); c.drawImage(img, 186, 24, 250, 180, 0, 0, 260, 200); c.restore(); const m = c.createRadialGradient(130, 98, 0, 130, 98, 130); m.addColorStop(.84, '#000'); m.addColorStop(1, 'rgba(0,0,0,0)'); c.globalCompositeOperation = 'destination-in'; c.setTransform(1, 0, 0, .77, 0, 22); c.fillStyle = m; c.fillRect(0, -40, 260, 320); });
      g.drawImage(s, w / 2 - 190, h * .13, 380, 330); g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = 2; for (let i = 0; i < 6; i++) { const x = w * (i + .001) / 6; if (i !== 3) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } } }));
    const kumasM = mat(0xffffff, .92, 0, { map: kep, envMapIntensity: .25, side: T.DoubleSide }), OX = -.0005;
    ekle(kafa, izgara(24, 64, (i, j) => { const h = 1 - i, k = Math.pow(Math.max(0, 1 - h ** 3.6), 1 / 3.6), q = (j - .5) * 2 * Math.PI, on = Math.max(0, Math.cos(q)); return [OX - .0965 * k * Math.sin(q), .083 + .024 * on * (1 - h) + (.115 - .024 * on * (1 - h)) * h, -.107 * k * Math.cos(q), j, h]; }), kumasM);
    ekle(kafa, new T.SphereGeometry(.007, 12, 8), sp, OX, .199, 0);
    const siper = d => izgara(12, 32, (i, j) => { const u = (j - .5) * 2, a = u * 1.32, y = .118 - .042 * u * u - i * .018 - d; return [OX - Math.sin(a) * (.096 + .006 * i), y, -.1 * Math.cos(a) - i * .072 * Math.sqrt(Math.max(0, 1 - u * u))]; });
    ekle(kafa, siper(0), sp); ekle(kafa, siper(.004), sp);
    cizer.shadowMap.needsUpdate = true; iste();
  };
  if (yuz) { const r = new Image(); r.onload = () => { try { yuzTak(ben, r); } catch (e) { console.warn(e); } }; r.src = yuz; }
  boyut();
  return { guncelle, odak, tam: v => { cizer.domElement.style.touchAction = v ? 'none' : 'pan-y'; } };
}
window.Ofis = { kur };
}
