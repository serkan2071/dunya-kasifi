// Bilim insanlarının buluşları: masa üstünde duran, işleyen modeller. Her bölüm "//@ ad" satırıyla başlar.
window.BLM = (K, ek = {}) => {
  const { T, Parca } = K, PI = Math.PI, S = Math.sin, C = Math.cos;
  const M = K.mal({
    pir: [0, 1, { color: 0xe6bb5e, metalness: .38, roughness: .30 }], bak: [0, 1, { color: 0xd98652, metalness: .34, roughness: .34 }], dem: ['demir', 2, { color: 0x8a8c92, metalness: .45, roughness: .6 }], cel: ['celik', 2, { metalness: .6, roughness: .32 }], siy: [0, 1, { color: 0x24262b, roughness: .55 }], gum: [0, 1, { color: 0xe2e6ea, metalness: .4, roughness: .24 }],
    ahs: ['ahsap', 1.6, {}], koy: ['koyuahsap', 1.6, {}], mer: ['mermer', 2.4, {}], tas: ['kirec', 3, {}], tug: ['tugla', 2.2, {}], bez: ['bez', 1.4, {}], kag: [0, 1, { color: 0xf3e9d0, roughness: .95 }], fil: [0, 1, { color: 0xf4ecd8, roughness: .5 }], bey: [0, 1, { color: 0xf3f3f0, roughness: .6 }],
    kir: [0, 1, { color: 0xdd4a3c, roughness: .5 }], mav: [0, 1, { color: 0x4a8ce0, roughness: .45 }], yes: [0, 1, { color: 0x58b46a, roughness: .6 }], sar: [0, 1, { color: 0xf0b323, roughness: .5 }], tur: [0, 1, { color: 0xf39244, roughness: .5 }], mor: [0, 1, { color: 0x9a6ad6, roughness: .5 }], gri: [0, 1, { color: 0x9aa1aa, roughness: .6 }], kah: [0, 1, { color: 0x94683f, roughness: .8 }], ten: [0, 1, { color: 0xc6a088, roughness: .75 }],
    cam: [0, 1, { color: 0xd9ecf5, roughness: .06, metalness: .1, transparent: true, opacity: .26, depthWrite: false, yan: 1 }], sis: [0, 1, { color: 0x8fd0ff, transparent: true, opacity: .22, depthWrite: false, roughness: 1 }], su: [0, 1, { color: 0x2f86b8, roughness: .12, transparent: true, opacity: .82 }],
    hal: [0, 1, { color: 0x5dffc0, emissive: 0x2dffa0, emissiveIntensity: .9, transparent: true, opacity: .09, depthWrite: false, roughness: 1 }], halS: [0, 1, { color: 0xffd890, emissive: 0xffb84a, emissiveIntensity: .9, transparent: true, opacity: .08, depthWrite: false, roughness: 1 }], hlk: [0, 1, { color: 0xd9c08c, roughness: .9, yan: 1 }], ayi: [0, 1, { color: 0xf2efe4, roughness: 1, emissive: 0x6a675c, emissiveIntensity: .5 }], ayk: [0, 1, { color: 0x23262f, roughness: 1 }],
    prz: [0, 1, { color: 0xe4f3ff, roughness: .04, metalness: .15, transparent: true, opacity: .34, depthWrite: false, yan: 1 }], beyI: [0, 1, { color: 0xffffff, emissive: 0xffffff, emissiveIntensity: .8 }], izg: [0, 1, { color: 0x9fd0ff, emissive: 0x3a86e0, emissiveIntensity: .8 }], ort: [0, 1, { color: 0x16315f, roughness: .8, transparent: true, opacity: .62, yan: 1 }], bezY: ['bez', 1.4, { color: 0xfffaee, yan: 1 }], kirB: ['bez', 1.2, { color: 0xb0483c }],
    yel: ['bez', 1.2, { color: 0xfff6e2, yan: 1 }], deniz: ['su', 3, { color: 0xffffff, roughness: .18 }], camK: [0, 1, { color: 0xd4e9f2, roughness: .05, metalness: .1, transparent: true, opacity: .42, depthWrite: false, yan: 1 }], bal: [0, 1, { color: 0xf4c652, roughness: .15, transparent: true, opacity: .8 }], bul: [0, 1, { color: 0xb09a62, roughness: .5, transparent: true, opacity: .72 }], yos: [0, 1, { color: 0x4f5a2c, roughness: .9 }],
    aga: [0, 1, { color: 0xe6c98a, roughness: .28 }], kaya: ['kaya', 5, { roughness: 1 }], kuf1: [0, 1, { color: 0x7fae9a, roughness: 1 }], kuf2: [0, 1, { color: 0x3f7f7a, roughness: 1 }], bak1: [0, 1, { color: 0xf6e7a6, roughness: .35 }], cimx: ['cim', 3, {}], toprx: ['toprak', 2.4, {}], kayx: ['kaya', 3, {}], 'parş': ['bez', 5, { color: 0xecd2a0, roughness: .95 }],
    kum: ['kum', 3, {}], cim: ['cim', 3, {}], toprak: ['toprak', 3, {}],
    isi: [0, 1, { color: 0xfff0c0, emissive: 0xffd86a, emissiveIntensity: 1.7 }], kor: [0, 1, { color: 0xffb060, emissive: 0xff7a1c, emissiveIntensity: 1.8 }], gun: [0, 1, { color: 0xffd060, emissive: 0xffa21e, emissiveIntensity: 1.35 }], isiY: [0, 1, { color: 0x9dffd0, emissive: 0x35ffa8, emissiveIntensity: 1.5 }], isiM: [0, 1, { color: 0x9fd8ff, emissive: 0x3aa8ff, emissiveIntensity: 1.3 }], ...ek
  });
  const don = (g, ax) => { if (ax === 'x') g.rotateZ(-PI / 2); else if (ax === 'z') g.rotateX(PI / 2); return g; };
  const H = {
    /** eksen boyunca silindir, ortası x,y,z */
    cyl: (p, m, r, h, x, y, z, ax = 'y', seg = 28, r2 = r) => p.geo(m, don(new T.CylinderGeometry(r2, r, h, seg, 1), ax), x, y, z, 6.28 * r, h),
    tor: (p, m, R, r, x, y, z, ax = 'y', seg = 48, a = PI * 2) => { const g = new T.TorusGeometry(R, r, 10, seg, a); if (ax === 'y') g.rotateX(PI / 2); else if (ax === 'x') g.rotateY(PI / 2); return p.geo(m, g, x, y, z, 6.28 * R, 6.28 * r); },
    /** dişli çark: ekseni ax */
    cark: (p, m, R, n, th, x, y, z, ax = 'z', kol = 5) => { const N = [], d = Math.min(.16 * R, 2.2 * R / n * 1.1); for (let i = 0; i < n; i++) for (const [a, r] of [[-.25, R - d], [-.14, R], [.14, R], [.25, R - d]]) { const t = (i + a) / n * 2 * PI; N.push([r * C(t), r * S(t)]); }
      const s = new T.Shape(N.map(q => new T.Vector2(q[0], q[1]))); if (kol) for (let i = 0; i < kol; i++) { const a = (i + .16) / kol * 2 * PI, b = (i + .84) / kol * 2 * PI, r1 = R * .3, r2 = (R - d) * .82, P = []; for (let j = 0; j <= 6; j++) { const t = a + (b - a) * j / 6; P.push(new T.Vector2(r2 * C(t), r2 * S(t))); } for (let j = 6; j >= 0; j--) { const t = a + (b - a) * j / 6; P.push(new T.Vector2(r1 * C(t), r1 * S(t))); } s.holes.push(new T.Path(P)); }
      const g = new T.ExtrudeGeometry(s, { depth: th, bevelEnabled: false }); g.translate(0, 0, -th / 2); if (ax === 'x') g.rotateY(PI / 2); else if (ax === 'y') g.rotateX(PI / 2); return p.geo(m, g, x, y, z); },
    /** eğri boyunca boru; P noktalar ya da f(t) */
    tup: (p, m, P, r, n = 60, kapali = false, seg = 10) => { const Q = typeof P === 'function' ? Array.from({ length: n + (kapali ? 0 : 1) }, (_, i) => P(i / n)) : P, c = new T.CatmullRomCurve3(Q.map(q => new T.Vector3(q[0], q[1], q[2])), kapali); return p.geo(m, new T.TubeGeometry(c, n, r, seg, kapali), 0, 0, 0, 1, 1); },
    /** iki nokta arası ışık çubuğu */
    isin: (p, m, a, b, r) => p.uz(m, a, b, r, r, 8, 0),
    /** köşeli profili yumuşatır */
    yum: (P, n = 6) => { const c = new T.CatmullRomCurve3(P.map(q => new T.Vector3(q[0], q[1], 0)), false, 'centripetal'); return c.getPoints((P.length - 1) * n).map(q => [Math.max(.001, q.x), q.y]); },
    masa: (p, w = 5, d = 3.4, m = 'koy') => { p.pah(m, w, .16, d, 0, -.08, 0, { r: .05 }); return p; }
  };
  const par = (f, o = {}) => ({ o: () => { const p = new Parca(M); f(p); return p.bitir(); }, n: 0, bas: 1, ...o });
  /** ortak çerçeve: w,h kadraj, cy orta yükseklik */
  const son = (L, { w = 5.6, h = 4, cy = 1.4, k = 15 / w, p = 72, az = -28, boy = 5, gol = 8.6, r = 2.1, EF, gy = -.16, w1 = 1.32, ...o } = {}) => ({ k, boy, r: r * w / 5.6, gy, tepe: cy * k, gol, AD: [{ t: 'Bütün', b: '' }, { t: 'Parçalar', b: '' }], L, M, E: [], EF, asin: 0, sig: i => i === 1 ? [w * w1, h * w1, cy] : [w, h, cy], kam: () => [p, az], ...o });
  return { T, K, M, Parca, PI, S, C, ...H, par, son, hs: K.hs, mix: K.mix, sst: K.sst, fb: K.fb };
};

YAPI.ekle('i_heysem', K => { const { PI, S, par, son, isin, cyl } = BLM(K), D = [-1.7, 1.25, 0], U = 1.9, V = 3.2; // delik, dışarıdaki uzaklık, içerideki uzaklık
  const agac = (p, x, y, k) => { p.uz('kah', [x, y - .62 * k, 0], [x, y - .1 * k, 0], .06, .05, 10); for (const [r, h, q] of [[.34, .5, -.16], [.27, .45, .12], [.18, .4, .38]]) p.geo('yes', new K.T.ConeGeometry(r, h, 18), x, y + k * q + .02, 0); p.kure('kir', .085, x, y + k * .66, 0, 12); };
  const sal = z => .16 * S(z * 1.1);
  return son([
    par(p => { const y = 1.35, w = 3.6, d = 2.5; p.pah('koy', w + .3, .14, d + .3, .1, -.07, 0, { r: .04 }); p.kutu('ahs', .1, 2.7, d, 1.86, y, 0).kutu('ahs', w, 2.7, .1, .1, y, -d / 2); { const u = .42, m = (u - d / 2) / 2, e = u + d / 2; p.kutu('ahs', .1, 1.16, e, D[0], .58, m).kutu('ahs', .1, 1.36, e, D[0], 2.02, m).kutu('ahs', .1, .18, u - .09, D[0], 1.25, (u + .09) / 2).kutu('ahs', .1, .18, d / 2 - .09, D[0], 1.25, -d / 4 - .045); } p.kutu('koy', w + .2, .1, .14, .1, 2.72, -d / 2).kutu('koy', .14, .1, d, 1.86, 2.72, 0).kutu('koy', .14, .1, .42 + d / 2, D[0], 2.72, (.42 - d / 2) / 2); }, {}),
    par(p => { p.kutu('bey', .03, 2.1, 1.9, 1.79, 1.3, 0); for (const s of [1, -1]) p.kutu('koy', .06, 2.2, .06, 1.78, 1.3, s * .98); }, { pat: [.7, 0, 0] }),
    par(p => { agac(p, 0, 0, 1); }, { pat: [-.7, 0, 0], kon: [D[0] - U, 1.25, 0], han: (z, g, q, t) => { g.position.y = 1.25 + sal(t); } }),
    par(p => { p.disk('tas', .5, .56, .56, 30); }, { pat: [-.7, 0, 0], kon: [D[0] - U, 0, 0] }),
    // duvardaki görüntü: ters ve büyük
    par(p => { const k = V / U; p.yer(0, 0, 0, 0, q => { q.kutu('kah', .02, .5 * k, .1 * k, 0, .36 * k, 0); q.uzat('yes', [[-.34 * k, .16 * k + .25 * k], [.34 * k, .16 * k + .25 * k], [0, -.09 * k]], 0, .02); q.uzat('yes', [[-.27 * k, .1 * k], [.27 * k, .1 * k], [0, -.36 * k]], 0, .025); q.uzat('yes', [[-.18 * k, -.18 * k], [.18 * k, -.18 * k], [0, -.6 * k]], 0, .03); q.kure('kir', .085 * k, 0, -.66 * k, .01, 14); }); }, { kon: [1.72, 1.25, 0], han: (z, g, q, t) => { g.rotation.y = -PI / 2; g.scale.set(.72, .72, .3); g.position.y = 1.25 - sal(t) * V / U * .72; } }),
    par(p => { const y = .66; isin(p, 'isi', [-U, y, 0], [V, -y * V / U * .72, 0], .012); isin(p, 'isi', [-U, -.6, 0], [V, .6 * V / U * .72, 0], .012); }, { sus: 1, kon: D, han: (z, g, q, t) => { g.rotation.z = -Math.atan(sal(t) / U); } }),
    par(p => { cyl(p, 'pir', .17, .06, 0, 0, 0, 'x'); cyl(p, 'isi', .05, .075, 0, 0, 0, 'x'); }, { kon: [D[0] - .03, D[1], 0], pat: [-.25, 0, 0] })
  ], { w: 6.7, h: 4.0, cy: 1.3, az: 34, p: 72 }); });


YAPI.ekle('i_gutenberg', K => { const { PI, S, par, son, masa, cyl, tup, hs } = BLM(K), bas = t => { const u = (t * .22) % 1; return u < .3 ? K.sst(0, .3, u) : u < .45 ? 1 : u < .75 ? 1 - K.sst(.45, .75, u) : 0; };
  const harf = p => { for (let s = 0; s < 2; s++) for (let i = 0; i < 13; i++) { let x = -.44; const z0 = s ? .42 : -.42; for (let j = 0; j < 9; j++) { const w = .03 + .075 * hs(i * 3 + s, j); if (x + w > .42) break; p.kutu('dem', w, .05, .035, x + w / 2, .025, z0 - .36 + i * .06); x += w + .02; } } };
  return son([
    par(p => { p.pah('koy', 2.7, .2, 1.5, 0, .1, 0, { r: .04 }); for (const s of [1, -1]) { p.pah('ahs', .3, 3.7, .42, s * 1.12, 1.95, 0, { r: .04 }); p.pah('koy', .42, .16, .56, s * 1.12, 3.82, 0, { r: .03 }); p.kiris('ahs', [s * 1.12, .25, .2], [s * 1.12, .9, .7], .16); } p.pah('koy', 2.3, .42, .52, 0, 3.4, 0, { r: .05 }).pah('koy', 2.1, .26, .4, 0, 2.55, 0, { r: .04 }).pah('koy', 2.3, .2, .9, 0, .72, 0, { r: .04 }); }),
    par(p => { p.pah('ahs', 1.35, .1, 2.6, 0, .9, .25, { r: .03 }); p.kutu('tas', 1.12, .1, 2.0, 0, .98, .3); harf(p.yer(0, 0, 0, 0, q => { q.yer(0, 1.03, .3, 0, w => harf(w)); })); }, { pat: [0, 0, 1.6] }),
    par(p => { p.kutu('kag', 1.06, .012, 1.0, 0, 0, 0); for (let s = 0; s < 2; s++) for (let i = 0; i < 11; i++) p.kutu('siy', .38, .004, .022, s ? .25 : -.25, .008, -.38 + i * .072); for (const x of [-.25, .25]) p.kutu('kir', .1, .006, .09, x - .16, .009, -.36); }, { kon: [1.9, .02, 1.15], don3: [0, -.35, 0], pat: [.4, 0, .4] }),
    par(p => { cyl(p, 'ahs', .13, 1.5, 0, .55, 0); for (let i = 0; i < 1; i++) tup(p, 'koy', t => [.145 * Math.cos(t * 30), .1 + t * 1.1, .145 * S(t * 30)], .03, 150, false, 6); p.uz('dem', [0, .02, 0], [1.25, .02, .5], .045, .035, 10); p.uz('ahs', [1.05, .02, .42], [1.55, .02, .62], .06, .055, 12); }, { kon: [0, 2.12, 0], pat: [0, .5, 0], han: (z, g, q, t) => { const b = bas(t); g.position.y = 2.12 - .2 * b; g.rotation.y = .9 - 1.5 * b; } }),
    par(p => { p.pah('koy', 1.1, .2, .95, 0, 0, 0, { r: .03 }); for (const s of [1, -1]) p.uz('dem', [s * .3, .1, 0], [s * .14, .56, 0], .025, .025, 8); }, { kon: [0, 1.52, .02], han: (z, g, q, t) => { g.position.y = 1.44 - .27 * bas(t); }, pat: [0, .25, 0] })
  ], { w: 5.4, h: 4.6, cy: 1.95, az: -32 }); });


YAPI.ekle('i_galileo', K => { const { PI, S, C, par, son, cyl, tor } = BLM(K, { j1: [0, 1, { color: 0xd8b98e, roughness: .9 }], j2: [0, 1, { color: 0xa66a42, roughness: .9 }], j3: [0, 1, { color: 0xefe0c4, roughness: .9 }], j4: [0, 1, { color: 0xc04a2c, roughness: .9 }] }), JP = [1.35, 2.75, -.6], R = .62;
  const ay = (r, d, T0, f, m) => par(p => p.kure(m, r, 0, 0, 0, 16), { sus: 1, kon: JP, han: (z, g, q, t) => { const a = t * 2.6 / T0 + f; g.position.set(JP[0] + d * C(a), JP[1] + d * .16 * S(a), JP[2] + d * S(a) * .98); } });
  return son([
    par(p => { p.disk('koy', .62, .1, .1, 36); p.disk('koy', .46, .08, .18, 36); cyl(p, 'ahs', .06, 1.0, 0, .68, 0); p.kure('pir', .09, 0, 1.2, 0, 16); }, { kon: [-1.2, 0, .5] }),
    par(p => { const n = [['koy', .1, -1.25, -.95], ['bak', .115, -.95, .55], ['koy', .125, .55, .62], ['bak', .12, .62, 1.2], ['pir', .15, 1.2, 1.34]]; for (const [m, r, a, b] of n) cyl(p, m, r, b - a, (a + b) / 2, 0, 0, 'x', 30); for (const x of [-.9, -.2, .3]) tor(p, 'pir', .118, .012, x, 0, 0, 'x'); cyl(p, 'pir', .07, .12, -1.3, 0, 0, 'x'); cyl(p, 'cam', .12, .02, 1.35, 0, 0, 'x'); cyl(p, 'pir', .05, .12, 0, -.13, 0); }, { kon: [-1.2, 1.32, .5], don3: [0, .38, .47], pat: [0, .4, 0] }),
    // Jüpiter: kuşaklar
    par(p => { const B = [[0, .16, 'j2'], [.16, .27, 'j1'], [.27, .36, 'j3'], [.36, .43, 'j2'], [.43, .55, 'j3'], [.55, .63, 'j2'], [.63, .72, 'j1'], [.72, .84, 'j3'], [.84, 1, 'j2']]; for (const [a, b, m] of B) { const P = []; for (let i = 0; i <= 8; i++) { const t = (a + (b - a) * i / 8) * PI; P.push([Math.max(.001, R * S(t)), -R * .94 * C(t)]); } p.don(m, P, 56); } { const g = new K.T.SphereGeometry(.12, 18, 12); g.scale(1.3, .62, .3); g.translate(0, 0, R * .93); g.rotateX(.36); p.geo('j4', g); } }, { kon: JP, han: (z, g, q, t) => { g.rotation.y = t * .5; } }),
    ay(.055, .98, 1.77, 0, 'sar'), ay(.05, 1.25, 3.55, 1.4, 'bey'), ay(.075, 1.62, 7.15, 3.2, 'gri'), ay(.07, 2.1, 16.7, 4.6, 'kah')
  ], { w: 6.6, h: 4.3, cy: 1.75, az: -16, p: 80 }); });


YAPI.ekle('i_watt', K => { const { PI, S, C, par, son, cyl, tor, cark } = BLM(K), H = 2.75, W = 1.5, RK = .42, hiz = 1.5, ac = t => S(t * hiz) * .285; // kiriş açısı
  return son([
    par(p => { p.kutu('tug', 4.3, .5, 1.7, 0, .25, 0); p.pah('tas', 4.5, .08, 1.9, 0, .52, 0, { r: .03 }); for (const s of [1, -1]) { p.kiris('dem', [-.45, .55, s * .5], [0, H, s * .28], .12); p.kiris('dem', [.45, .55, s * .5], [0, H, s * .28], .12); p.kiris('dem', [-.24, 1.55, s * .4], [.24, 1.55, s * .4], .08); } cyl(p, 'pir', .09, .8, 0, H, 0, 'z'); }),
    par(p => { cyl(p, 'bak', .36, 1.25, 0, .62, 0, 'y', 36); for (const y of [.04, 1.22]) cyl(p, 'pir', .44, .08, 0, y, 0, 'y', 36); for (let i = 0; i < 10; i++) { const a = i / 10 * 2 * PI; p.kure('dem', .028, .4 * C(a), 1.28, .4 * S(a), 8); } cyl(p, 'pir', .09, .12, 0, 1.32, 0); cyl(p, 'dem', .07, .5, 0, .1, .5, 'z'); }, { kon: [-W, .56, 0], pat: [-.6, 0, 0] }),
    par(p => { cyl(p, 'cel', .045, 1.5, 0, 0, 0); p.kure('pir', .08, 0, .75, 0, 12); }, { kon: [-W, 2.0, 0], han: (z, g, q, t) => { g.position.y = 1.98 + S(ac(t)) * -W; }, pat: [-.6, .2, 0] }),
    par(p => { p.uzat('dem', [[-W - .12, -.07], [-W - .12, .07], [-.3, .2], [0, .25], [.3, .2], [W + .12, .07], [W + .12, -.07], [.3, -.2], [0, -.25], [-.3, -.2]], -.09, .09); cyl(p, 'pir', .16, .24, 0, 0, 0, 'z'); for (const s of [1, -1]) cyl(p, 'pir', .08, .24, s * W, 0, 0, 'z'); }, { kon: [0, H, 0], han: (z, g, q, t) => { g.rotation.z = ac(t); }, pat: [0, .5, 0] }),
    // volan
    par(p => { tor(p, 'dem', 1.0, .085, 0, 0, 0, 'z', 72); for (let i = 0; i < 6; i++) { const a = i / 6 * 2 * PI; p.uz('dem', [0, 0, 0], [.97 * C(a), .97 * S(a), 0], .05, .04, 10, 0); } cyl(p, 'pir', .15, .3, 0, 0, 0, 'z'); cyl(p, 'pir', .06, .3, RK, 0, .16, 'z'); p.uz('dem', [0, 0, .2], [RK, 0, .2], .06, .05, 10); }, { kon: [W, 1.32, -.36], han: (z, g, q, t) => { g.rotation.z = t * hiz - PI / 2 + PI; }, pat: [.7, 0, 0] }),
    par(p => { p.uz('cel', [0, 0, 0], [0, -1.43, 0], .05, .05, 10); p.kure('pir', .09, 0, 0, 0, 12); p.kure('pir', .09, 0, -1.43, 0, 12); }, { kon: [W, H, -.06], han: (z, g, q, t) => { const a = ac(t), x = W * C(a), y = H + W * S(a), f = t * hiz + PI / 2, kx = W + RK * C(f), ky = 1.32 + RK * S(f); g.position.set(x, y, -.06); g.rotation.z = Math.atan2(kx - x, -(ky - y)); }, pat: [.7, .3, 0] }),
    // ayrı yoğuşturucu
    par(p => { cyl(p, 'mav', .25, .8, 0, .4, 0, 'y', 28); cyl(p, 'pir', .28, .05, 0, .82, 0); p.boru('bak', [[0, .82, 0], [0, 1.0, 0], [-.62, 1.0, 0], [-.62, .6, -.35]], .06, 12); }, { kon: [-.72, .56, .62], pat: [0, 0, .9] })
  ], { w: 5.4, h: 4.3, cy: 1.85, az: -20, p: 78, EF: [{ tip: 'buhar', p: [[-W, 2.0, .2], [-W + .3, 1.95, 0]], r: .16, h: .9, s: .34, ad: 26, a: .4, gec: [0, 0], hep: 1 }] }); });


YAPI.ekle('i_tesla', K => { const { PI, S, C, par, son, cyl, tor, cark } = BLM(K), w = 1.7;
  const bob = i => par(p => { const a = i / 6 * 2 * PI; p.yer(0, 0, 0, 0, q => { const b = q.b; const n0 = {}; for (const m in b) n0[m] = b[m].p.length; for (let j = 0; j < 9; j++) { const g = new K.T.TorusGeometry(.25, .026, 8, 26); g.scale(1, 1.9, 1); g.rotateX(PI / 2); g.rotateZ(0); g.translate(0, .78 + j * .042, 0); g.rotateZ(a); q.geo('bak', g); } { const g = new K.T.BoxGeometry(.3, .5, .82); g.translate(0, .93, 0); g.rotateZ(a); q.geo('gri', g); } }); }, { ad: 'b' + i, pat: [-.55 * S(i / 6 * 2 * PI), .55 * C(i / 6 * 2 * PI), 0], kon: [0, 1.65, 0], han: (z, g, q, t) => { const f = Math.cos(t * w * 1.12 - i / 3 * PI * 1); q.vur.value = Math.max(0, f * f * f) * 1.25; } });
  return son([
    par(p => { p.pah('siy', 2.7, .16, 1.7, 0, .08, 0, { r: .05 }); for (const s of [1, -1]) p.pah('dem', .4, .5, .8, s * .8, .36, 0, { r: .05 }); const N = [], I = []; for (let i = 0; i < 64; i++) { const a = i / 64 * 2 * PI; N.push([1.42 * C(a), 1.42 * S(a)]); I.push([1.17 * C(a), 1.17 * S(a)]); } p.yer(0, 1.65, 0, 0, q => q.uzat('cel', N, -.42, .42, [I])); }),
    ...[0, 1, 2, 3, 4, 5].map(bob),
    par(p => { cyl(p, 'bak', .56, .08, 0, 0, .42, 'z', 40); cyl(p, 'bak', .56, .08, 0, 0, -.42, 'z', 40); cyl(p, 'cel', .5, .78, 0, 0, 0, 'z', 40); for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * PI; p.uz('bak', [.52 * C(a), .52 * S(a), -.42], [.52 * C(a), .52 * S(a), .42], .038, .038, 8, 0); } cyl(p, 'gum', .07, 2.3, 0, 0, .3, 'z', 20); }, { kon: [0, 1.65, 0], pat: [0, 0, 1.5], han: (z, g, q, t) => { g.rotation.z = t * w; } }),
    par(p => { cyl(p, 'kir', .24, .1, 0, 0, 0, 'z', 30); for (let i = 0; i < 4; i++) { const g = new K.T.BoxGeometry(.2, .62, .03); g.rotateY(.5); g.translate(0, .48, 0); g.rotateZ(i * PI / 2); p.geo('kir', g); } }, { kon: [0, 1.65, 1.38], pat: [0, 0, 1.8], han: (z, g, q, t) => { g.rotation.z = t * w; } })
  ], { w: 4.7, h: 3.9, cy: 1.55, az: -34, p: 76 }); });


YAPI.ekle('i_curie', K => { const { PI, S, C, par, son, masa, cyl, tor, hs } = BLM(K);
  return son([
    par(p => { masa(p, 4.6, 2.6); }),
    // cam kaptaki ışıyan tuz
    par(p => { p.don('fil', [[.001, .02], [.34, .02], [.5, .16], [.53, .2], [.49, .2], [.32, .07], [.001, .07]], 40); }, { kon: [0, 0, .45] }),
    par(p => { const g = new K.T.SphereGeometry(.36, 26, 14); g.scale(1, .36, 1); p.geo('isiY', g, 0, .11, 0); for (let i = 0; i < 40; i++) { const a = i * 2.4, r = .3 * Math.sqrt(hs(i, 1)); p.pah('isiY', .05, .05, .05, r * C(a), .22 - r * .22, r * S(a), { r: .012, ry: i, rx: i * .7 }); } }, { kon: [0, 0, .45], sus: 1, han: (z, g, q, t) => { q.vur.value = 0; g.scale.setScalar(1 + .015 * S(t * 2.2)); } }),
    par(p => { for (const [r, o] of [[.62], [.8], [1.02]]) p.kure('hal', r, 0, .2, 0, 24, .8); }, { kon: [0, 0, .45], sus: 1, buyuk: 1, han: (z, g, q, t) => { g.scale.setScalar(1 + .05 * S(t * 1.6)); } }),
    // zift taşı
    par(p => { for (let i = 0; i < 13; i++) { const a = i * 2.1, r = .38 * Math.sqrt(hs(i, 3)), w = .22 + .16 * hs(i, 4); p.pah(i % 3 ? 'siy' : 'kah', w, w * .8, w, r * C(a), .1 + (.4 - r) * .5, r * S(a), { r: .05, pr: .06, ry: i * 1.3, rx: i * .8 }); } }, { kon: [-1.5, 0, .1], pat: [-.5, 0, 0] }),
    // elektrometre: ibre ışıma arttıkça oynar
    par(p => { p.pah('koy', .95, .16, .6, 0, .08, 0, { r: .03 }); p.pah('koy', .8, .95, .42, 0, .62, 0, { r: .05 }); cyl(p, 'pir', .33, .06, 0, .68, .22, 'z', 40); cyl(p, 'kag', .29, .065, 0, .68, .225, 'z', 40); for (let i = 0; i <= 8; i++) { const a = PI * (.2 + .6 * i / 8); p.kutu('siy', .012, .06, .01, .24 * C(a), .68 + .24 * S(a), .262, 0, 0, a - PI / 2); } for (const s of [1, -1]) { cyl(p, 'pir', .05, .14, s * .26, 1.16, 0); p.kure('pir', .07, s * .26, 1.26, 0, 12); } }, { kon: [1.4, 0, -.35], pat: [.5, 0, 0] }),
    par(p => { p.kiris('kir', [0, 0, 0], [0, .24, 0], .016); cyl(p, 'pir', .025, .03, 0, 0, 0, 'z', 12); }, { kon: [1.4, .68, -.075], sus: 1, pat: [.5, 0, 0], han: (z, g, q, t) => { g.rotation.z = -.55 + .1 * S(t * 7.3) + .07 * S(t * 12.7); } }),
    // cam balonlar ve defter
    par(p => { p.don('cam', [[.001, .02], [.2, .02], [.3, .14], [.3, .28], [.2, .42], [.075, .52], [.07, .86], [.1, .9]], 30); p.don('sis', [[.001, .03], [.19, .03], [.28, .14], [.285, .24], [.001, .24]], 30); }, { kon: [-.75, 0, -.55], sus: 1 }),
    par(p => { p.pah('kah', .85, .05, .6, 0, .025, 0, { r: .01 }); for (const s of [1, -1]) { p.pah('kag', .39, .05, .54, s * .2, .07, 0, { r: .012 }); for (let i = 0; i < 9; i++) p.kutu('gri', .28 * (.6 + .4 * hs(i, s)), .004, .012, s * .2, .098, -.2 + i * .048); } }, { kon: [.95, 0, .75], don3: [0, -.3, 0], pat: [.4, 0, .3] })
  ], { w: 5, h: 3, cy: .75, p: 66, az: -18, gy: -.17 }); });


YAPI.ekle('i_kopernik', K => { const { PI, S, C, par, son, cyl, tor, cark } = BLM(K), Y = 1.35, G = [[.62, .06, 'gri', 4.15], [.92, .095, 'fil', 1.62], [1.27, .1, 'mav', 1], [1.62, .075, 'kir', .53], [2.15, .2, 'tur', .16], [2.7, .17, 'sar', .09]];
  return son([
    par(p => { p.disk('koy', .8, .12, .12, 48); cyl(p, 'pir', .07, 1.1, 0, .66, 0); cyl(p, 'pir', .16, .08, 0, .2, 0); cyl(p, 'pir', .12, .1, 0, 1.15, 0); }),
    par(p => { p.kure('gun', .3, 0, 0, 0, 40); }, { kon: [0, Y, 0], sus: 1 }),
    par(p => { for (const [d] of G) tor(p, 'pir', d, .009, 0, 0, 0, 'y', 90); }, { kon: [0, Y, 0], sus: 1, pat: [0, -.5, 0] }),
    ...G.map(([d, r, m, h], i) => par(p => { p.uz('pir', [0, -.12, 0], [d, -.12, 0], .014, .012, 8); p.uz('pir', [d, -.12, 0], [d, 0, 0], .01, .01, 8); p.kure(m, r, d, 0, 0, 26); if (i === 2) { p.kure('yes', r * .72, d + .03, .035, .035, 16); p.kure('bey', .028, d + .17, 0, .05, 12); } if (i === 5) { const g = new K.T.RingGeometry(.23, .36, 40); g.rotateX(-PI / 2 + .35); p.geo('hlk', g, d, 0, 0); } }, { kon: [0, Y, 0], han: (z, g, q, t) => { g.rotation.y = t * .55 * h + i * 1.1; } }))
  ], { w: 6.4, h: 3.6, cy: 1.05, p: 62, az: -10 }); });


YAPI.ekle('i_ulugbey', K => { const { PI, S, C, par, son, cyl, tor, mix } = BLM(K), R = 2.55, MX = [0, 3.0, 0], a0 = -1.35, a1 = -.32; // yay merkezi yukarıda: en alt nokta yerin altında
  const P = (a, r) => [MX[1] * 0 + r * C(a), MX[1] + r * S(a)], A = u => -PI / 2 + .0 + u * 1.25;
  return son([
    par(p => { const g = []; p.plaka({ R: 2.6, ust: 'kum', yan: 'kaya', h: .5, seg: 60, hal: 6 }); }),
    // yarısı açık silindir yapı
    par(p => { const N = 26; for (const [m, r0, r1, y0, y1] of [['tug', 2.2, 2.05, .0, 1.5], ['tug', 2.12, 1.98, 1.5, 2.5]]) { p.don(m, [[r1, y0], [r0, y0], [r0, y1], [r1, y1], [r1, y0]], N, 0, 0, { a0: .0, a1: PI }); } for (let i = 0; i < 13; i++) { const a = PI * (i + .5) / 13; p.yer(2.19 * C(a), .35, -2.19 * S(a), a + PI / 2, q => { q.kutu('mav', .26, .8, .04, 0, .4, 0).kutu('koy', .18, .62, .06, 0, .32, 0); }); } p.don('mav', [[2.16, 1.44], [2.26, 1.44], [2.26, 1.56], [2.16, 1.56]], N, 0, 0, { a0: 0, a1: PI }); p.don('mav', [[1.95, 2.46], [2.18, 2.46], [2.18, 2.58], [1.95, 2.58]], N, 0, 0, { a0: 0, a1: PI }); }, { pat: [0, 0, -1.2] }),
    // iki mermer ray, arasında basamak
    par(p => { const N = 44; for (const s of [1, -1]) for (let i = 0; i < N; i++) { const a = A(i / N), b = A((i + 1) / N), q = (t, r) => [-1.0 + r * S(t + PI / 2) * 1, 2.78 - r * C(t + PI / 2) * 1, 0]; const [x0, y0] = [-.95 + 2.6 * S(i / N * 1.2), 2.72 - 2.6 * C(i / N * 1.2)], [x1, y1] = [-.95 + 2.6 * S((i + 1) / N * 1.2), 2.72 - 2.6 * C((i + 1) / N * 1.2)]; p.kiris('mer', [x0, y0, s * .2], [x1, y1, s * .2], .14, .1); if (i % 4 === 0) p.kutu('pir', .02, .03, .15, x0, y0 + .055, s * .2, 0, 0, i / N * 1.2); } for (let i = 0; i < 22; i++) { const a = (i + .5) / 22 * 1.2; p.kutu('tas', .13, .09, .26, -.95 + 2.6 * S(a), 2.72 - 2.6 * C(a) - .06, 0); } p.kutu('tug', .3, 2.0, .7, 1.62, .9, 0); p.kutu('tug', 2.6, .12, .7, .3, .02, 0); }, { pat: [0, 0, .5] }),
    par(p => { p.kutu('tug', .16, .5, .7, -.95, 2.72, -.0); }, { bas: 0, son: -1 }),
    // tepedeki delikten giren güneş ışığı, rayın üstünde gezer
    par(p => { p.uz('isi', [0, 0, 0], [0, -2.52, 0], .016, .03, 10, 0); p.kure('isi', .07, 0, -2.52, 0, 16, .5); }, { kon: [-.95, 2.72, 0], sus: 1, han: (z, g, q, t) => { g.rotation.z = .62 + .46 * S(t * .5); } }),
    par(p => { p.pah('tug', .5, .3, .5, 0, 0, 0, { r: .03 }); cyl(p, 'siy', .07, .32, 0, 0, 0); p.kiris('koy', [.1, -.05, -1.9], [.1, -.05, .1], .1); }, { kon: [-.95, 2.74, 0] })
  ], { w: 5.8, h: 3.8, cy: 1.2, p: 72, az: -20, r: 0 }); });


YAPI.ekle('i_alikuscu', K => { const { PI, S, C, par, son, cyl, tor, hs } = BLM(K), Y = 1.6, R = 1.75;
  const ay = (r, p, x = 0) => { const a = new K.T.SphereGeometry(r, 30, 20, 0, PI), b = new K.T.SphereGeometry(r, 30, 20, PI, PI); a.rotateY(-PI / 2); b.rotateY(-PI / 2); p.geo('ayk', a, x); p.geo('ayi', b, x); };
  return son([
    par(p => { p.disk('koy', 1.0, .12, .12, 50); cyl(p, 'pir', .05, 1.2, 0, .7, 0); }),
    par(p => { p.kure('mav', .42, 0, 0, 0, 40); for (const [la, lo, s, e] of [[30, 20, .2, 1.4], [5, 22, .2, 1.3], [48, 60, .24, 1.7], [45, 100, .24, 1.3], [40, -100, .22, 1.3], [-15, -60, .17, 1.2], [-25, 135, .13, 1.3], [60, -20, .1, 1]]) { const g = new K.T.SphereGeometry(s, 14, 10), a = la * PI / 180, o = lo * PI / 180, d = .29; g.scale(e, 1, 1); g.translate(0, 0, d); g.rotateX(-a); g.rotateY(o); p.geo('yes', g); } { const g = new K.T.SphereGeometry(.16, 16, 8); g.scale(1, .3, 1); p.geo('bey', g, 0, -.385, 0); } }, { kon: [0, Y, 0], don3: [0, 0, -.4], han: (z, g, q, t) => { g.rotation.set(0, t * 1.3, -.4, 'ZYX'); } }),
    par(p => { tor(p, 'pir', R, .01, 0, 0, 0, 'y', 90); }, { kon: [0, Y, 0], sus: 1 }),
    // sekiz evre: aydınlık yüz hep Güneş'e bakar
    ...Array.from({ length: 1 }, () => par(p => { for (let i = 0; i < 8; i++) { const a = i / 8 * 2 * PI; p.yer(R * C(a), 0, -R * S(a), 0, q => ay(.13, q)); } }, { kon: [0, Y, 0] })),
    par(p => { ay(.2, p); tor(p, 'pir', .27, .012, 0, 0, 0, 'x', 40); }, { kon: [0, Y, 0], han: (z, g, q, t) => { const a = t * .5; g.position.set(R * C(a), Y, -R * S(a)); } }),
    par(p => { p.kure('gun', .36, 0, 0, 0, 36); for (let i = 0; i < 5; i++) p.uz('isi', [-.5, -.36 + i * .18, 0], [-1.0, -.36 + i * .18, 0], .012, .004, 8, 0); }, { kon: [3.2, Y, 0], sus: 1, pat: [.5, 0, 0] })
  ], { w: 6.6, h: 3.4, cy: 1.35, p: 58, az: -8 }); });


YAPI.ekle('i_takiyuddin', K => { const { PI, S, C, par, son, cyl, tor, cark } = BLM(K), tk = (t, h) => { const n = Math.floor(t * h), f = t * h - n; return n + K.sst(0, .22, f); }, ck = (m, R, n, x, y, z, w, th = .07) => par(p => { cark(p, m, R, n, th, 0, 0, 0, 'z'); cyl(p, 'cel', .04, .5, 0, 0, 0, 'z', 14); }, { kon: [x, y, z], pat: [x * .5, (y - 1.8) * .4, z * 1.4], han: (z0, g, q, t) => { g.rotation.z = tk(t, 2) * w; } });
  return son([
    par(p => { p.pah('koy', 2.5, .22, 1.5, 0, .11, 0, { r: .05 }); for (const s of [1, -1]) for (const z of [-.45, .45]) { p.uz('pir', [s * .95, .2, z], [s * .95, 3.1, z], .055, .055, 14); p.kure('pir', .09, s * .95, 3.18, z, 14); } for (const z of [-.45, .45]) for (const y of [.42, 2.98]) p.kutu('pir', 1.9, .1, .05, 0, y, z); for (const y of [1.6, 2.3]) p.kutu('pir', 1.9, .07, .05, 0, y, -.45); }),
    ck('pir', .72, 60, 0, 1.75, -.12, .1047), ck('bak', .24, 20, .0, 2.71, -.12, -.314), ck('pir', .42, 36, -.0, 1.75, .12, .1047), ck('gum', .3, 26, .0, 1.03, .12, -.145), ck('bak', .5, 42, -.42, .98, -.28, .06),
    // terazi kolu: iki yana salınır, saati o yürütür
    par(p => { p.uz('dem', [-.85, 0, 0], [.85, 0, 0], .035, .035, 12); for (const s of [1, -1]) cyl(p, 'pir', .1, .2, s * .8, -.12, 0); cyl(p, 'cel', .03, .5, 0, -.2, 0); }, { kon: [0, 3.4, -.12], pat: [0, .4, 0], han: (z, g, q, t) => { g.rotation.y = .75 * S(t * PI * 2); } }),
    // kadran: saat, dakika, saniye
    par(p => { cyl(p, 'kag', .78, .05, 0, 0, 0, 'z', 60); tor(p, 'pir', .8, .05, 0, 0, .01, 'z', 70); for (let i = 0; i < 60; i++) { const a = i / 60 * 2 * PI, b = i % 5 === 0; p.kutu('siy', b ? .03 : .01, b ? .12 : .05, .01, .68 * S(a), .68 * C(a), .03, 0, 0, -a); } }, { kon: [0, 1.75, .52], pat: [0, 0, 1.0] }),
    par(p => { p.uz('siy', [0, 0, 0], [.18, .34, 0], .03, .012, 8).uz('siy', [0, 0, 0], [-.3, .5, 0], .022, .008, 8); cyl(p, 'pir', .05, .06, 0, 0, 0, 'z', 18); }, { kon: [0, 1.75, .58], pat: [0, 0, 1.25] }),
    par(p => { p.uz('kir', [0, -.14, 0], [0, .62, 0], .012, .006, 8); }, { kon: [0, 1.75, .61], pat: [0, 0, 1.4], han: (z, g, q, t) => { g.rotation.z = -tk(t, 1) * PI / 30; } }),
    par(p => { cyl(p, 'dem', .13, .42, 0, -.2, 0); p.uz('fil', [0, 0, 0], [0, .7, 0], .012, .012, 6); }, { kon: [.62, .72, -.3] })
  ], { w: 4.6, h: 4.3, cy: 1.85, az: -30, p: 76 }); });


YAPI.ekle('i_oklid', K => { const { PI, S, C, par, son, cyl, tor, T } = BLM(K), Q = [['TetrahedronGeometry', .62, 'kir'], ['BoxGeometry', .8, 'yes'], ['OctahedronGeometry', .66, 'sar'], ['DodecahedronGeometry', .64, 'mor'], ['IcosahedronGeometry', .64, 'mav']];
  const cis = ([g0, r, m], i) => { const a = (i - 2) * .56, x = 2.75 * S(a), z = 1.9 - 2.5 * C(a) + .2, y = 1.05; return par(p => { const g = g0 === 'BoxGeometry' ? new T.BoxGeometry(r, r, r) : new T[g0](r); p.geo(m, g); const E = new T.EdgesGeometry(g).attributes.position; for (let k = 0; k < E.count; k += 2) p.uz('pir', [E.getX(k), E.getY(k), E.getZ(k)], [E.getX(k + 1), E.getY(k + 1), E.getZ(k + 1)], .02, .02, 8, 1); }, { kon: [x, y, z], han: (z0, h, q, t) => { h.rotation.set(.35, t * .45 + i, 0); h.position.y = y + .05 * S(t * 1.2 + i); } }); };
  return son([
    par(p => { for (let i = 0; i < 5; i++) { const a = (i - 2) * .56, x = 2.75 * S(a), z = 1.9 - 2.5 * C(a) + .2; p.don('mer', [[.001, 0], [.42, 0], [.42, .07], [.3, .12], [.27, .3], [.34, .36], [.34, .42], [.001, .42]], 40, x, z); } }), ...Q.map(cis),
    // açık kitap ve pergel
    par(p => { p.pah('kah', 1.25, .06, .85, 0, .03, 0, { r: .01 }); for (const s of [1, -1]) { p.pah('kag', .58, .06, .78, s * .3, .08, 0, { r: .015 }); for (let i = 0; i < 8; i++) if (s > 0 || i > 4) p.kutu('gri', .42, .004, .012, s * .3, .113, -.26 + i * .07); } p.tup; tor(p, 'siy', .15, .006, -.3, .115, -.14, 'y', 40); p.kiris('siy', [-.45, .115, -.14], [-.225, .115, -.27], .008).kiris('siy', [-.45, .115, -.14], [-.225, .115, -.01], .008).kiris('siy', [-.225, .115, -.27], [-.225, .115, -.01], .008); }, { kon: [0, 0, 1.15] }),
    par(p => { p.uz('pir', [0, .6, 0], [-.18, 0, 0], .02, .006, 8).uz('pir', [0, .6, 0], [.18, 0, 0], .02, .006, 8); p.kure('pir', .045, 0, .63, 0, 14); p.uz('pir', [0, .63, 0], [0, .78, 0], .018, .018, 8); }, { kon: [1.0, .02, 1.1], don3: [.0, .5, 0] })
  ], { w: 6.6, h: 3.3, cy: .8, p: 66, az: -4 }); });


YAPI.ekle('i_harezmi', K => { const { PI, S, C, par, son, cyl, tor, sst } = BLM(K), ev = t => { const u = (t * .16) % 1; return u < .3 ? 0 : u < .5 ? sst(.3, .5, u) : u < .85 ? 1 : 1 - sst(.85, .97, u); }, KX = 1.35, KY = 1.5, sal = t => .03 * S(t * 1.7);
  const kefe = s => par(p => { p.don('pir', [[.001, -.02], [.5, .05], [.62, .16], [.6, .16], [.48, .08], [.001, .01]], 44); for (let i = 0; i < 3; i++) { const a = i / 3 * 2 * PI + .5; p.uz('pir', [.6 * C(a), .16, .6 * S(a)], [0, 1.25, 0], .01, .01, 6, 0); } }, { kon: [s * KX, KY - 1.0, 0], han: (z, g, q, t) => { g.position.y = KY - .75 + s * sal(t) * KX; } });
  const bil = (s, i, x, z, git) => par(p => { p.kure('bak', .13, 0, 0, 0, 20); }, { kon: [s * KX + x, .9, z], han: (z0, g, q, t) => { const e = git ? ev(t) : 0; g.position.set(s * KX + x, KY - .75 + .17 + s * sal(t) * KX + e * 1.9, z + e * .3); g.scale.setScalar(git ? Math.max(.001, 1 - sst(.55, 1, e)) : 1); } });
  return son([
    par(p => { p.don('koy', [[.001, 0], [.75, 0], [.75, .1], [.55, .2], [.2, .26], [.1, .34], [.001, .34]], 44); cyl(p, 'pir', .055, 2.3, 0, 1.45, 0); p.kure('pir', .1, 0, 2.66, 0, 18); }),
    par(p => { p.uz('pir', [-KX, 0, 0], [KX, 0, 0], .045, .045, 12); for (const s of [1, -1]) p.kure('pir', .07, s * KX, 0, 0, 14); cyl(p, 'pir', .1, .16, 0, 0, 0, 'z'); p.kiris('kir', [0, 0, .06], [0, .34, .06], .02); }, { kon: [0, 2.0, 0], han: (z, g, q, t) => { g.rotation.z = sal(t); } }), kefe(1), kefe(-1),
    // bilinmeyen: üstünde x yazan kutu
    par(p => { p.pah('mav', .42, .42, .42, 0, 0, 0, { r: .04 }); for (const a of [.78, -.78]) p.kutu('bey', .05, .3, .02, 0, 0, .215, 0, 0, a).kutu('bey', .05, .3, .02, -.215, 0, 0, PI / 2, 0, a); }, { kon: [-KX - .12, .9, 0], han: (z, g, q, t) => { g.position.set(-KX - .12, KY - .75 + .27 - sal(t) * KX, -.05); } }),
    bil(-1, 0, .24, .14, 1), bil(-1, 1, .24, -.16, 1), bil(1, 0, -.26, .1, 1), bil(1, 1, .0, -.27, 1), bil(1, 2, .26, .1, 0), bil(1, 3, .0, .27, 0), bil(1, 4, .0, 0, 0)
  ], { w: 4.9, h: 3.4, cy: 1.35, az: -8, p: 74 }); });


YAPI.ekle('i_ada', K => { const { PI, S, C, par, son, cyl, tor, cark } = BLM(K), N = 6, KT = 9, rk = j => .8 + .0 * j;
  const sut = i => { const x = (i % 3 - 1) * 1.02, z = i < 3 ? -.5 : .5; return [x, z]; };
  const tk = (t, h, f) => { const u = t * h + f, n = Math.floor(u); return (n + K.sst(0, .4, u - n)) * PI / 5; };
  const disk = (i, j) => { const [x, z] = sut(i); return par(p => { cyl(p, 'pir', .36, .15, 0, 0, 0, 'y', 40); for (let a = 0; a < 10; a++) { const b = a / 10 * 2 * PI; p.kutu(a % 2 ? 'siy' : 'fil', .13, .09, .012, .362 * S(b), 0, .362 * C(b), b); } tor(p, 'cel', .3, .014, 0, .08, 0); }, { kon: [x, .55 + j * .25, z], han: (q0, g, q, t) => { g.rotation.y = tk(t, .9 / Math.pow(1.7, j % 5), i * .37); }, pat: [x * .35, j * .06, z * .8] }); };
  const L = [par(p => { p.pah('koy', 3.6, .2, 2.0, 0, .1, 0, { r: .04 }); p.pah('dem', 3.4, .08, 1.8, 0, .36, 0, { r: .02 }); for (const z of [-.8, -.5, .5, .8]) p.kutu('pir', 3.3, .06, .09, 0, 2.86, z); for (const x of [-1.6, -.52, .52, 1.6]) p.kutu('pir', .09, .07, 1.7, x, 2.88, 0); for (const x of [-1.6, 1.6]) for (const z of [-.8, .8]) p.uz('dem', [x, .3, z], [x, 2.9, z], .06, .06, 12); for (let i = 0; i < N; i++) { const [x, z] = sut(i); cyl(p, 'cel', .05, 2.5, x, 1.6, z, 'y', 14); } }),
    par(p => { cyl(p, 'pir', .08, .5, 0, 0, 0, 'x'); p.uz('dem', [.2, 0, 0], [.2, .5, 0], .04, .04, 10); p.uz('koy', [.2, .5, 0], [.5, .5, 0], .05, .05, 12); }, { kon: [1.85, 1.5, 0], han: (z, g, q, t) => { g.rotation.x = t * 2.2; }, pat: [.4, 0, 0] }),
    // delikli kartlar
    par(p => { for (let i = 0; i < 7; i++) { const a = i * .34, y = 2.75 - (i < 3 ? i * .02 : (i - 2.4) * .42), x = -1.95 - (i < 3 ? i * .24 : .62), rz = i < 3 ? 0 : PI / 2 - .12; p.yer(x + .35, y, 0, 0, q => { q.kutu('kag', .36, .012, .9, 0, 0, 0, 0, 0, rz); for (let u = 0; u < 5; u++) for (let v = 0; v < 9; v++) if (K.hs(i * 7 + u, v) > .5) { const du = -.13 + u * .065; q.kutu('siy', .026, .016, .04, du * Math.cos(rz), du * Math.sin(rz), -.36 + v * .09, 0, 0, rz); } }); } }, { pat: [-.5, 0, 0] })];
  for (let i = 0; i < N; i++) for (let j = 0; j < KT; j += 1) if (i >= 3 || j > 5 || i % 3 !== 1) L.push(disk(i, j)); return son(L, { w: 5.4, h: 3.7, cy: 1.55, az: -30, p: 72 }); });


YAPI.ekle('i_turing', K => { const { PI, S, C, par, son, cyl, tor } = BLM(K), RE = ['kir', 'sar', 'yes', 'mav', 'tur', 'fil', 'kah', 'mor'], NX = 9;
  const tk = (t, h) => { const u = t * h, n = Math.floor(u); return (n + K.sst(0, .35, u - n)) * 2 * PI / 26; };
  const tam = (i, j) => par(p => { const m = RE[(i * 3 + j * 2 + (i >> 2)) % 8]; cyl(p, m, .185, .13, 0, 0, 0, 'z', 26); cyl(p, 'siy', .15, .015, 0, 0, .07, 'z', 22); cyl(p, 'pir', .035, .05, 0, 0, .08, 'z', 10); p.kutu('bey', .02, .1, .01, 0, .1, .08); }, { kon: [-1.76 + i * .44, .62 + j * .44, .36], han: (z, g, q, t) => { g.rotation.z = -tk(t, [5, .45, .06, 5, .45, .06][5 - j] * 1) - i; } });
  const L = [par(p => { p.pah('siy', 4.5, 3.3, .6, 0, 1.75, -.02, { r: .05 }); p.pah('dem', 4.6, .12, .8, 0, .08, 0, { r: .03 }); p.kutu('gri', 4.1, .05, .02, 0, 1.72, .29).kutu('gri', 4.1, .05, .02, 0, 3.24, .29).kutu('gri', 4.1, .05, .02, 0, .36, .29); for (const x of [-2.1, 2.1]) p.kutu('pir', .04, 2.9, .02, x, 1.8, .29); }),
    // arkadan sarkan kablolar
    par(p => { for (let i = 0; i < 16; i++) { const x = -1.9 + i * .25, h = .5 + .5 * K.hs(i, 2); p.boru('kir', [[x, 2.6, -.32], [x + .05, 2.6 - h * .5, -.52], [x + .12, 2.6 - h, -.5], [x + .25, 2.6 - h * .8, -.32]], .018, 6); } })];
  for (let j = 0; j < 6; j++) for (let i = 0; i < NX; i++) L.push(tam(i, j));
  L.push(par(p => { cyl(p, 'isi', .06, .03, 0, 0, 0, 'z', 16); }, { kon: [2.1, 3.36, .29], sus: 1, han: (z, g, q, t) => { g.visible = Math.floor(t * 1.4) % 2 === 0; } }));
  return son(L, { w: 5.4, h: 3.9, cy: 1.75, az: -26, p: 80 }); });


YAPI.ekle('i_arf', K => { const { PI, S, C, par, son, cyl, tor, tup } = BLM(K), dug = t => { const a = t * 2 * PI; return [.33 * (S(a) + 2 * S(2 * a)), .33 * (C(a) - 2 * C(2 * a)), -.36 * S(3 * a)]; }, hal = t => { const a = t * 2 * PI; return [.9 * C(a) + .12 * C(3 * a), .9 * S(a), .3 * S(2 * a)]; };
  const kaide = (x, r) => p => { p.don('mer', [[.001, 0], [.78, 0], [.78, .12], [.6, .2], [.56, .36], [.001, .36]], 48, x); };
  const rak = (x, n) => par(p => { p.pah('koy', .5, .5, .08, 0, 0, 0, { r: .03 }); if (n) p.kutu('pir', .07, .32, .03, 0, 0, .05).kutu('pir', .13, .05, .03, -.05, .12, .05, 0, 0, .7); else { const g = new K.T.TorusGeometry(.12, .035, 10, 34); g.scale(.8, 1.2, 1); p.geo('pir', g, 0, 0, .05); } }, { kon: [x, .34, .86], don3: [-.35, 0, 0] });
  return son([par(kaide(-1.45)), par(kaide(1.45)),
    par(p => { tup(p, 'pir', dug, .135, 190, true, 16); }, { kon: [-1.45, 1.75, 0], han: (z, g, q, t) => { g.rotation.y = t * .5; } }), par(p => { tup(p, 'mav', hal, .135, 120, true, 16); }, { kon: [1.45, 1.75, 0], han: (z, g, q, t) => { g.rotation.y = -t * .5; } }), rak(-1.45, 1), rak(1.45, 0)
  ], { w: 5.6, h: 3.6, cy: 1.35, az: -6, p: 78 }); });


YAPI.ekle('i_newton', K => { const { PI, S, C, par, son, cyl, tor, masa } = BLM(K, Object.fromEntries([[0xff3030, 'r0'], [0xff8a1e, 'r1'], [0xffe02a, 'r2'], [0x35d650, 'r3'], [0x2ac3ff, 'r4'], [0x3a5cff, 'r5'], [0xa040ff, 'r6']].map(([c, a]) => [a, [0, 1, { color: c, emissive: c, emissiveIntensity: .75 }]]))), Y = .95, X0 = -.27, X1 = .27, XE = 2.6;
  const yon = i => -.13 - i * .058, ucu = i => [XE, Y - .08 + (XE - X1) * Math.tan(yon(i)), 0];
  return son([
    par(p => { masa(p, 6.0, 2.4); p.pah('koy', .9, .5, .9, 0, .25, 0, { r: .04 }); }),
    par(p => { p.uzat('prz', [[-.62, .5], [.62, .5], [0, 1.55]], -.38, .38); for (const z of [-.38, .38]) for (const [a, b] of [[[-.62, .5], [.62, .5]], [[.62, .5], [0, 1.55]], [[0, 1.55], [-.62, .5]]]) p.uz('bey', [a[0], a[1], z], [b[0], b[1], z], .008, .008, 6); for (const [x, y] of [[-.62, .5], [.62, .5], [0, 1.55]]) p.uz('bey', [x, y, -.38], [x, y, .38], .008, .008, 6); }, { sus: 1 }),
    par(p => { p.uz('beyI', [-2.7, Y - .36, 0], [X0 - .04, Y + .05, 0], .028, .028, 10, 0); for (let i = 0; i < 7; i++) p.uz('r' + i, [X0 - .04, Y + .05, 0], [X1 + .02 + i * .008, Y - .02 - i * .014, 0], .012, .012, 6, 0); }, { sus: 1 }),
    par(p => { for (let i = 0; i < 7; i++) { const a = [X1 + .02 + i * .008, Y - .02 - i * .014, 0], b = [XE, a[1] - (XE - a[0]) * (.05 + i * .045), 0]; p.uz('r' + i, a, b, .014, .05, 10, 0); p.kutu('r' + i, .02, .115, .9, XE + .02, b[1], 0); } }, { sus: 1 }),
    par(p => { p.kutu('bey', .05, 1.7, 1.4, XE + .07, 1.0, 0); p.pah('koy', .5, .1, 1.0, XE + .1, .05, 0, { r: .03 }); }, { pat: [.4, 0, 0] }),
    // panjurdaki delik
    par(p => { const N = [[-.7, 0], [.7, 0], [.7, 1.7], [-.7, 1.7]], d = []; for (let i = 0; i < 20; i++) { const a = -i / 20 * 2 * PI; d.push([.07 * C(a), .62 + .07 * S(a)]); } p.yer(-2.55, 0, 0, PI / 2, q => q.uzat('koy', N, -.04, .04, [d])); }, { pat: [-.4, 0, 0] }),
    par(p => { p.don('kir', [[.001, .06], [.1, .02], [.2, .08], [.255, .22], [.22, .36], [.12, .42], [.04, .385], [.001, .36]], 30); p.uz('kah', [0, .36, 0], [.03, .5, 0], .012, .012, 6); { const g = new K.T.SphereGeometry(.1, 12, 8); g.scale(1, .2, .5); g.rotateZ(.4); p.geo('yes', g, .12, .48, 0); } }, { kon: [.95, 0, .85] })
  ], { w: 6.4, h: 3, cy: .85, az: -12, p: 76, gy: -.17 }); });


YAPI.ekle('i_faraday', K => { const { PI, S, C, par, son, cyl, tor, tup, masa } = BLM(K), Y = 1.0, x = t => -1.05 + 1.05 * S(t * 1.6), v = t => C(t * 1.6);
  return son([
    par(p => { masa(p, 5.6, 2.6); for (const s of [1, -1]) p.pah('ahs', .14, .5, 1.3, -.2 + s * .85, .25, 0, { r: .03 }); cyl(p, 'fil', .52, 1.9, -.2, Y, 0, 'x', 40); cyl(p, 'siy', .43, 1.94, -.2, Y, 0, 'x', 36); }),
    par(p => { for (let k = 0; k < 2; k++) tup(p, 'bak', t => [-.95 + t * 1.5, Y + (.56 + k * .05) * C(t * 2 * PI * 18), (.56 + k * .05) * S(t * 2 * PI * 18)], .032, 420, false, 7); }, {}),
    par(p => { cyl(p, 'kir', .27, .85, -.42, 0, 0, 'x', 30); cyl(p, 'mav', .27, .85, .42, 0, 0, 'x', 30); }, { kon: [-1, Y, 0], pat: [-1.4, 0, 0], han: (z, g, q, t) => { g.position.x = -.95 + x(t) * .95; } }),
    par(p => { p.boru('bak', [[.52, Y - .5, .3], [.9, .1, .5], [1.35, .06, .5], [1.6, .2, .2]], .025, 8); p.boru('bak', [[-.95, Y - .5, .35], [-.8, .08, .95], [1.3, .06, .95], [1.9, .2, .25]], .025, 8); p.pah('koy', 1.2, .2, .8, 1.75, .1, 0, { r: .04 }); cyl(p, 'pir', .62, .12, 1.75, .95, -.02, 'z', 50); cyl(p, 'kag', .56, .125, 1.75, .95, -.015, 'z', 50); for (let i = 0; i <= 10; i++) { const a = PI * (.18 + .64 * i / 10); p.kutu(i === 5 ? 'kir' : 'siy', .016, .1, .01, 1.75 + .46 * C(a), .95 + .46 * S(a), .055, 0, 0, a - PI / 2); } for (const s of [1, -1]) cyl(p, 'pir', .05, .2, 1.75 + s * .35, .26, .2); }, {}),
    par(p => { p.kiris('kir', [0, -.08, 0], [0, .44, 0], .028); cyl(p, 'pir', .045, .04, 0, 0, 0, 'z', 14); }, { kon: [1.75, .95, .075], sus: 1, han: (z, g, q, t) => { g.rotation.z = -.85 * v(t); } })
  ], { w: 5.9, h: 3, cy: .8, az: -16, p: 70, gy: -.17 }); });


YAPI.ekle('i_einstein', K => { const { PI, S, C, par, son, hs } = BLM(K), f = (x, z) => 1.5 - 1.45 / (1 + 2.6 * (x * x + z * z)), R = 2.6, N = 22, yo = t => { const a = t * 1.15, r = 1.35 + .28 * C(a * .94); return [r * C(a), r * S(a)]; };
  return son([
    par(p => { for (let i = 0; i <= N; i++) { const c = -R + 2 * R * i / N, A = [], B = []; for (let j = 0; j <= 44; j++) { const d = -R + 2 * R * j / 44; A.push([c, f(c, d), d]); B.push([d, f(d, c), c]); } p.boru('izg', A, .013, 5); p.boru('izg', B, .013, 5); } }, { sus: 1 }),
    par(p => { p.yuzey('ort', (u, v) => { const x = -R + 2 * R * u, z = R - 2 * R * v; return [x, f(x, z) - .015, z]; }, 60, 60, [1, 1]); }, { sus: 1, pat: [0, -.7, 0] }),
    par(p => { p.kure('gun', .46, 0, 0, 0, 44); }, { kon: [0, .5, 0], sus: 1, pat: [0, 1, 0], han: (z, g, q, t) => { g.rotation.y = t * .2; } }),
    par(p => { p.kure('mav', .15, 0, 0, 0, 24); p.kure('yes', .105, .035, .04, .055, 14); }, { kon: [1.35, 1.5, 0], han: (z, g, q, t) => { const [x, y] = yo(t); g.position.set(x, f(x, y) + .15, y); g.rotation.y = t * 2; } }),
    par(p => { p.kure('gri', .07, 0, 0, 0, 16); }, { kon: [2, 1.5, 0], han: (z, g, q, t) => { const a = -t * .62 + 2, x = 2.15 * C(a), y = 2.15 * S(a); g.position.set(x, f(x, y) + .07, y); } })
  ], { w: 6.2, h: 3.6, cy: .85, p: 58, az: -30, r: 0 }); });


YAPI.ekle('i_arsimet', K => { const { PI, S, C, par, son, cyl, tor, tup } = BLM(K), EG = .56, L0 = 4.0, W = 1.35, n = 6, ad = L0 / n, bas0 = [-1.75, .42, 0];
  const top = i => par(p => { const g = new K.T.SphereGeometry(.2, 18, 12); g.scale(1.25, .62, 1.1); p.geo('su', g); }, { sus: 1, kon: bas0, han: (z, g, q, t) => { const u = ((t * W / (2 * PI) + i) % n) * ad + .2, r = .2; g.position.set(bas0[0] + u * C(EG) + r * S(EG), bas0[1] + u * S(EG) - r * C(EG), 0); g.rotation.z = EG * .25; } });
  return son([
    par(p => { p.plaka({ R: 2.9, ust: 'cim', yan: 'toprak', h: .5, seg: 60, hal: 6, yf: (x, z) => x > .7 ? 1.55 * K.sst(.7, 1.5, x) : 0 }); }, { }),
    par(p => { cyl(p, 'su', .95, .1, -1.75, .1, 0, 'y', 40); tor(p, 'tas', .98, .09, -1.75, .1, 0, 'y', 50); p.pah('ahs', 1.5, .1, .62, 2.35, 1.66, 0, { r: .02 }); for (const s of [1, -1]) p.pah('ahs', 1.5, .2, .07, 2.35, 1.78, s * .3, { r: .02 }); p.kutu('su', 1.5, .1, .52, 2.36, 1.75, 0); }, {}),
    par(p => { p.kiris('koy', [-1.6, 0, .5], [-1.6, .75, .5], .1).kiris('koy', [-1.6, 0, -.5], [-1.6, .75, -.5], .1).kiris('koy', [-1.6, .6, -.5], [-1.6, .6, .5], .08); for (const s of [1, -1]) p.kiris('koy', [1.55, 1.4, s * .55], [1.55, 2.75, s * .55], .1); p.kiris('koy', [1.55, 2.68, -.55], [1.55, 2.68, .55], .08); }),
    // oluk: önü açık yarım boru
    par(p => { p.yuzey('ahs', (u, v) => { const a = -1.75 + u * 3.5, r = .43; return [v * L0, -r * C(a), r * S(a)]; }, 26, 1, [2.6, L0]); for (const s of [1, -1]) p.kiris('koy', [0, .08, s * .43], [L0, .08, s * .43], .06); for (let i = 0; i < 5; i++) tor(p, 'pir', .445, .02, .1 + i * .95, 0, 0, 'x', 40, PI * 2); }, { kon: bas0, don3: [0, 0, EG], pat: [0, -.5, 0] }),
    par(p => { cyl(p, 'koy', .085, L0 + .5, L0 / 2 + .05, 0, 0, 'x', 20); const N = 220; p.yuzey('bak', (u, v) => { const a = v * n * 2 * PI, r = .08 + u * .31; return [v * L0, r * C(a), r * S(a)]; }, 3, N, [.4, 12]); p.uz('dem', [L0 + .28, 0, 0], [L0 + .28, .42, 0], .04, .04, 10).uz('koy', [L0 + .28, .42, 0], [L0 + .62, .42, 0], .055, .055, 12); }, { kon: bas0, don3: [0, 0, EG], han: (z, g, q, t) => { g.rotation.order = 'ZXY'; g.rotation.set(-t * W, 0, EG); } }), ...Array.from({ length: n }, (_, i) => top(i))
  ], { w: 6.6, h: 4, cy: 1.35, az: -10, p: 72, r: 0 }); });


YAPI.ekle('i_edison', K => { const { PI, S, C, par, son, cyl, tor, tup, masa, yum } = BLM(K);
  return son([
    par(p => { p.don('koy', [[.001, 0], [1.0, 0], [1.0, .12], [.8, .22], [.42, .3], [.36, .5], [.3, .56], [.001, .56]], 56); for (const s of [1, -1]) { cyl(p, 'pir', .07, .2, s * .7, .3, .25); cyl(p, 'pir', .1, .05, s * .7, .4, .25); p.boru('bak', [[s * .7, .36, .25], [s * 1.1, .25, .6], [s * 1.5, .02, .7], [s * 2.3, .02, .5]], .03, 8); } }),
    par(p => { cyl(p, 'pir', .27, .34, 0, .72, 0, 'y', 36); for (let i = 0; i < 4; i++) tor(p, 'pir', .27, .03, 0, .6 + i * .08, 0, 'y', 40); p.don('cam', yum([[.2, .86], [.24, 1.0], [.5, 1.45], [.72, 1.95], [.76, 2.3], [.66, 2.72], [.42, 3.0], [.14, 3.14], [.05, 3.24], [.02, 3.36]]), 64); }, { sus: 1, pat: [0, .9, 0] }),
    par(p => { p.don('cam', [[.17, .8], [.15, 1.2], [.09, 1.5], [.001, 1.52]], 24); for (const s of [1, -1]) p.uz('gum', [s * .06, .8, 0], [s * .13, 1.72, 0], .014, .014, 8); }, { sus: 1 }),
    par(p => { tup(p, 'kor', t => { const a = -.32 + t * (PI + .64); return [.3 * C(a) * (t < .1 || t > .9 ? .62 + Math.min(t, 1 - t) * 3.8 : 1), 2.02 + .5 * S(a), 0]; }, .022, 70, false, 8); }, { sus: 1, han: (z, g, q, t) => { q.vur.value = .5 + .12 * S(t * 9) + .08 * S(t * 23); } }),
    par(p => { for (const r of [.55, .8, 1.15]) p.kure('halS', r, 0, 2.2, 0, 26); }, { sus: 1, buyuk: 1, han: (z, g, q, t) => { g.scale.setScalar(1 + .012 * S(t * 9)); g.position.y = -.026 * S(t * 9); } })
  ], { w: 4.8, h: 3.9, cy: 1.6, az: -20, p: 78 }); });


YAPI.ekle('i_wright', K => { const { PI, S, C, par, son, cyl, tor, mix } = BLM(K), B = 3.0, D = .92, H = 1.0; // kanat yarı boyu, eni, aralık
  const kanat = (p, y) => { p.yuzey('bezY', (u, v) => { const x = -B + 2 * B * u, s = v, e = .09 * S(PI * Math.min(1, s * 1.15)) - .09 * Math.abs(x / B) * .9; return [x, y + e, D / 2 - D * s]; }, 40, 10, [2 * B, D]); p.yuzey('bezY', (u, v) => { const x = -B + 2 * B * u, s = v, e = .09 * S(PI * Math.min(1, s * 1.15)) - .09 * Math.abs(x / B) * .9 - .02; return [x, y + e, D / 2 - D * s]; }, 40, 10, [2 * B, D], { ters: true }); for (let i = 0; i <= 26; i++) { const x = -B + 2 * B * i / 26, k = -.081 * Math.abs(x / B); p.boru('ahs', [0, .25, .5, .75, 1].map(s => [x, y + .095 * S(PI * Math.min(1, s * 1.15)) + k + .004, D / 2 - D * s]), .011, 5); } for (const z of [D / 2, -D / 2 + .2]) p.boru('ahs', [-1, -.5, 0, .5, 1].map(s => [s * B, y - .081 * Math.abs(s) + (z > 0 ? 0 : .06), z]), .022, 7); };
  const uc = (z, g, q, t) => { g.position.y += .0; };
  const g0 = f => ({ han: (z, g, q, t) => { const y = 1.35 + .12 * S(t * .9); g.position.set(q.kon[0] * 1, y + q.kon[1], q.kon[2]); g.rotation.z = .045 * S(t * .7); if (f) f(g, t, q); } });
  const per = s => par(p => { for (const k of [1, -1]) p.yuzey('ahs', (u, v) => { const r = .06 + .56 * v, a = .75 - .5 * v, w = (.05 + .1 * S(PI * v * .8 + .3)) * (u - .5); return [w * C(a), k * r, w * S(a) * 1.4 * k]; }, 4, 12, [.2, .6]); cyl(p, 'dem', .05, .12, 0, 0, 0, 'z', 14); }, { kon: [s * .95, .52, -.72], ...g0((g, t) => { g.rotation.order = 'ZXY'; g.position.x = s * .95 - .52 * S(.045 * S(t * .7)); g.rotation.z = s * t * 13; }) });
  return son([
    par(p => { kanat(p, 0); kanat(p, H); for (const x of [-2.75, -1.95, -1.1, -.42, .42, 1.1, 1.95, 2.75]) for (const z of [D / 2 - .02, -D / 2 + .2]) { const k = -.081 * Math.abs(x / B); p.uz('ahs', [x, k, z], [x, H + k, z], .018, .018, 7, 0); } for (const [a, b] of [[-2.75, -1.95], [-1.95, -1.1], [1.1, 1.95], [1.95, 2.75]]) { p.uz('dem', [a, 0, D / 2], [b, H, D / 2], .005, .005, 4, 0).uz('dem', [a, H, D / 2], [b, 0, D / 2], .005, .005, 4, 0); }
      // kızaklar, ön dümen, kuyruk
      for (const s of [1, -1]) { p.boru('ahs', [[s * .42, -.42, -.9], [s * .42, -.42, .9], [s * .42, -.3, 1.4], [s * .42, .18, 1.75]], .025, 7); for (const z of [.35, -.3]) p.uz('ahs', [s * .42, -.42, z], [s * .42, 0, z], .018, .018, 6); p.uz('ahs', [s * .42, H, D / 2], [s * .42, .12, 1.7], .014, .014, 6); p.uz('ahs', [s * .22, .1, -.4], [s * .22, .45, -1.75], .014, .014, 6).uz('ahs', [s * .22, H, -.4], [s * .22, .75, -1.75], .014, .014, 6); }
      for (const y of [.1, .45]) p.pah('bezY', 1.9, .025, .42, 0, y, 1.8, { r: .008 }); for (const x of [-.85, 0, .85]) p.uz('ahs', [x, .1, 1.8], [x, .45, 1.8], .014, .014, 6); for (const s of [1, -1]) p.pah('bezY', .025, 1.0, .36, s * .2, .55, -1.85, { r: .008 });
      p.pah('dem', .3, .24, .52, .38, .17, .0, { r: .04 }); for (let i = 0; i < 4; i++) cyl(p, 'siy', .045, .16, .38, .32, -.17 + i * .11, 'y', 10); for (const s of [1, -1]) p.uz('dem', [.38, .2, -.3], [s * .95, .52, -.62], .01, .01, 5); for (const s of [1, -1]) { p.uz('dem', [s * .95, .52, -.3], [s * .95, .52, -.68], .025, .025, 8); p.uz('ahs', [s * .95, 0, -.28], [s * .95, H, -.28], .016, .016, 6); } }, { kon: [0, 0, 0], ...g0() }),
    // yüzükoyun yatan pilot
    par(p => { p.uz('siy', [-.12, .19, .15], [-.12, .19, -.35], .11, .1, 12).uz('siy', [-.18, .17, -.35], [-.2, .15, -.95], .07, .045, 10).uz('siy', [-.06, .17, -.35], [-.04, .15, -.95], .07, .045, 10); p.kure('ten', .085, -.12, .28, .33, 16); p.kure('siy', .088, -.12, .305, .315, 14, .8); for (const s of [1, -1]) p.uz('siy', [-.12 + s * .13, .2, .1], [-.12 + s * .18, .1, .42], .045, .035, 8); }, { kon: [0, 0, 0], ...g0() }), per(1), per(-1),
    par(p => { p.plaka({ R: 3.3, ust: 'kum', yan: 'kum', h: .3, seg: 60, hal: 6, dalga: .05 }); p.kiris('ahs', [0, .05, -2.6], [0, .05, 1.6], .08); }, { kon: [0, -.3, 0] })
  ], { w: 7.0, h: 3.8, cy: 1.35, p: 66, az: -32, r: 0 }); });


YAPI.ekle('i_ibnisina', K => { const { PI, S, C, par, son, cyl, tor, masa, hs } = BLM(K);
  const kav = (x, z, r, h, m, k) => p => { p.don(m, [[.001, 0], [r * .7, 0], [r, h * .3], [r, h * .62], [r * .55, h * .84], [r * .55, h * .92], [r * .68, h], [r * .001, h]], 32, x, z); p.don(k, [[r * 1.005, h * .4], [r * 1.02, h * .42], [r * 1.02, h * .54], [r * 1.005, h * .56]], 32, x, z); };
  return son([
    par(p => { masa(p, 5, 2.8); }), par(p => { p.pah('kah', 2.0, .09, 1.35, 0, .045, 0, { r: .02 }); for (const s of [1, -1]) { p.yuzey('kag', (u, v) => { const x = s * .95 * (s > 0 ? u : 1 - u), a = Math.abs(x) / .95; return [x, .1 + .13 * S(PI * Math.pow(a, .6)) * .9, .61 - 1.22 * v]; }, 20, 1, [1, 1.2]); for (let i = 0; i < 13; i++) { const w = .56 + .2 * hs(i, s * 3); const y = a => .108 + .117 * S(PI * Math.pow(a, .6)); const P = [.14, .34, .54, .74, .86].map(a => [s * a * .95, y(a), -.47 + i * .078]); p.boru(i ? 'siy' : 'kir', s > 0 ? P : P.slice(0, i % 4 === 3 ? 3 : 5), .008, 4); } } p.kutu('mav', .3, .006, .2, .42, .225, -.5, 0, 0, -.05); }, { kon: [-.35, 0, .3], don3: [0, .12, 0] }),
    par(p => { p.don('pir', [[.001, 0], [.26, 0], [.24, .06], [.2, .1], [.36, .24], [.42, .62], [.46, .66], [.4, .66], [.34, .3], [.2, .2], [.001, .2]], 36); }, { kon: [1.55, 0, .25], pat: [.4, 0, 0] }),
    par(p => { p.uz('pir', [0, -.05, 0], [0, .78, 0], .075, .04, 14); p.kure('pir', .085, 0, -.05, 0, 14); p.kure('pir', .06, 0, .8, 0, 14); }, { kon: [1.55, .3, .25], pat: [.4, .6, 0], han: (z, g, q, t) => { const a = t * 2.6; g.position.set(1.55 + .1 * C(a), .32 + .05 * S(a * 2), .25 + .1 * S(a)); g.rotation.set(-.28 * S(a), 0, .28 * C(a) - .1); } }),
    par(p => { kav(-1.85, -.75, .3, .9, 'mav', 'bey')(p); kav(-1.1, -.95, .24, .7, 'bey', 'mav')(p); kav(1.0, -.95, .28, .8, 'yes', 'bey')(p); kav(1.75, -.8, .22, .62, 'bey', 'yes')(p); }, { pat: [0, 0, -.6] }),
    par(p => { for (let i = 0; i < 9; i++) { const a = i * .7, x = -1.8 + .3 * hs(i, 1), z = .75 + .35 * hs(i, 2); p.boru('yes', [[x, .02, z], [x + .15 * C(a), .1, z + .15 * S(a)], [x + .34 * C(a), .07, z + .34 * S(a)]], .01, 5); for (let j = 1; j < 5; j++) { const g = new K.T.SphereGeometry(.055, 10, 6); g.scale(1.3, .25, .7); g.rotateY(-a + (j & 1 ? .9 : -.9)); p.geo('yes', g, x + .075 * j * C(a) + .03, .09, z + .075 * j * S(a)); } } }, {})
  ], { w: 5.4, h: 3.1, cy: .55, p: 60, az: -14, gy: -.17 }); });


YAPI.ekle('i_zehravi', K => { const { PI, S, C, par, son, cyl, tor, tup, masa } = BLM(K);
  const sap = (p, x, m = 'gum') => { p.uz(m, [x, .06, .15], [x, .06, .85], .032, .045, 12); for (let i = 0; i < 4; i++) tor(p, 'pir', .045, .009, x, .06, .5 + i * .07, 'z', 18); p.kure('pir', .05, x, .06, .9, 12); };
  return son([
    par(p => { masa(p, 5.4, 2.9); p.yuzey('kirB', (u, v) => [-2.4 + 4.8 * u, .012 + .01 * S(u * 22) * S(v * 9), 1.22 - 2.44 * v], 60, 30, [4.8, 2.4]); }),
    // neşterler
    par(p => { sap(p, 0); p.uzat; p.yer(0, .06, 0, 0, q => { q.yat('gum', [[-.02, .17], [.05, .1], [.075, -.35], [.01, -.62], [-.02, -.3]], -.008, .008); }); }, { kon: [-2.0, 0, .1] }), par(p => { sap(p, 0); p.yat('gum', [[-.02, .17], [.1, 0], [.14, -.25], [.06, -.5], [-.02, -.55]], .052, .068); }, { kon: [-1.5, 0, .1] }),
    // kancalar
    par(p => { sap(p, 0); tup(p, 'gum', [[0, .06, .15], [0, .06, -.35], [0, .07, -.6], [.1, .1, -.72], [.2, .12, -.62], [.2, .12, -.5]], .018, 40, false, 8); }, { kon: [-1.0, 0, .1] }), par(p => { sap(p, 0); for (const s of [1, -1]) tup(p, 'gum', [[0, .06, .15], [0, .06, -.15], [s * .09, .06, -.3], [s * .11, .08, -.55], [s * .1, .16, -.66]], .016, 36, false, 8); }, { kon: [-.5, 0, .1] }),
    // forseps: açılıp kapanır
    ...[1, -1].map(s => par(p => { tup(p, 'gum', [[s * .16, 0, 1.0], [s * .1, 0, .6], [0, 0, 0], [-s * .06, 0, -.25], [-s * .1, 0, -.5], [-s * .02, 0, -.74]], .03, 50, false, 10); tor(p, 'gum', .09, .022, s * .2, 0, 1.06, 'y', 26); cyl(p, 'pir', .045, .08, 0, 0, 0, 'y', 14); }, { kon: [.25, .07 + s * .014, -.05], han: (z, g, q, t) => { g.rotation.y = s * (.07 + .07 * S(t * 1.6)); } })),
    // makas
    ...[1, -1].map(s => par(p => { p.yat('gum', [[s * .0 - .03, .04], [s * -.06, -.7], [s * .02, -.04]].sort(() => 0), -.007, .007); p.uz('gum', [0, 0, 0], [s * .14, 0, .62], .026, .022, 10); tor(p, 'gum', .11, .022, s * .2, 0, .73, 'y', 28); cyl(p, 'pir', .035, .05, 0, 0, 0, 'y', 14); }, { kon: [1.0, .06 + s * .012, -.05], han: (z, g, q, t) => { g.rotation.y = s * (.12 + .12 * S(t * 1.9 + 1)); } })),
    // bağırsak ipliği makarası ve iğneler
    par(p => { cyl(p, 'koy', .2, .06, 0, .06, 0, 'y', 28); cyl(p, 'koy', .2, .06, 0, .42, 0, 'y', 28); for (let i = 0; i < 9; i++) tor(p, 'fil', .13, .024, 0, .11 + i * .034, 0, 'y', 30); tup(p, 'fil', [[.14, .2, .05], [.3, .05, .3], [.1, .03, .6], [-.1, .03, .75], [.05, .03, .95]], .01, 40, false, 5); tup(p, 'gum', [[.05, .03, .95], [.18, .03, 1.02], [.28, .03, .95], [.33, .03, .82]], .012, 20, false, 6); }, { kon: [1.8, 0, -.45] })
  ], { w: 5.7, h: 3.2, cy: .1, p: 44, az: -12, gy: -.17 }); });


YAPI.ekle('i_darwin', K => { const { PI, S, C, par, son, cyl, tor, mix, sst, fb } = BLM(K), sal = (g, t, q) => { g.position.set(q.kon[0], .1 + .07 * S(t * 1.1), 0); g.rotation.set(.05 * S(t * .8), 0, .06 * S(t * 1.1 + .6)); };
  const Lz = 2.2, en = u => .62 * Math.pow(S(PI * Math.min(1, Math.max(0, .06 + u * .97))), .55), han = (z, g, q, t) => sal(g, t, q);
  const yel = (p, y0, y1, w0, w1, z) => p.yuzey('yel', (u, v) => { const w = mix(w0, w1, v), a = u - .5; return [z + .26 * S(PI * v) * (1 - 2.4 * a * a) + .02, mix(y0, y1, v), a * w]; }, 14, 8, [w0, y1 - y0]), dir = (x, h, S0) => p => { p.uz('kah', [x, .4, 0], [x, h, 0], .045, .02, 10); let y = .95; for (const [dh, w0, w1] of S0) { yel(p, y, y + dh, w0, w1, x); p.uz('kah', [x, y + dh, -w1 / 2 - .06], [x, y + dh, w1 / 2 + .06], .018, .018, 7); p.uz('kah', [x, y, -w0 / 2 - .06], [x, y, w0 / 2 + .06], .018, .018, 7); y += dh + .06; } for (const s of [1, -1]) for (let k = 0; k < 3; k++) p.uz('siy', [x, h * .82, 0], [x - .16 + k * .16, .5, s * .52], .006, .006, 4, 0); };
  return son([
    par(p => { const N = 46; for (const m of ['deniz']) p.yuzey(m, (u, v) => { const r = 3.1 * u, a = 2 * PI * v; return [r * C(a), .05 * S(r * C(a) * 3 + 1) + .035 * S(r * S(a) * 4.2) + .03 * S(r * C(a) * 6 + r * S(a) * 5), -r * S(a)]; }, 44, 90, [3, 6]); p.don('deniz', [[2.6, -.7], [3.0, -.4], [3.12, 0]], 60); }),
    par(p => { p.yuzey('kah', (u, v) => { const z0 = -Lz + 2 * Lz * v, a = PI * (u - .5), w = en(v), d = .55 + .12 * Math.pow(Math.abs(2 * v - 1), 3); return [z0 + (v > .9 ? (v - .9) * 1.6 * (1 - Math.abs(2 * u - 1)) * -1 : 0), .5 + .16 * Math.pow(2 * v - 1, 2) - d * C(a) * (1 - .35 * Math.pow(Math.abs(2 * v - 1), 4)), w * S(a)]; }, 22, 50, [1.6, 4.4], { ters: true }); p.yuzey('fil', (u, v) => { const s = u < .5 ? 1 : -1, q = (u * 2) % 1 * .12; const z0 = -Lz + 2 * Lz * v; return [z0, .36 + q + .16 * Math.pow(2 * v - 1, 2), s * (en(v) * 1.012 + .004)]; }, 1, 2, [1, 1]); p.yuzey('ahs', (u, v) => [-Lz + 2 * Lz * v, .44 + .15 * Math.pow(2 * v - 1, 2), (u - .5) * 2 * en(v) * .98], 6, 50, [1.2, 4.4], { ters: false }); p.uz('kah', [2.0, .68, 0], [3.0, 1.05, 0], .045, .02, 9); p.pah('koy', .5, .16, .4, -1.3, .56, 0, { r: .03 }).pah('koy', .3, .12, .3, .3, .52, 0, { r: .02 }); { const g = new K.T.SphereGeometry(.2, 16, 8); g.scale(2.4, .5, .8); p.geo('fil', g, -.55, .62, 0); } }, { kon: [0, 0, 0], han }),
    par(dir(1.15, 3.0, [[.75, 1.5, 1.25], [.55, 1.2, .9], [.34, .85, .6]]), { kon: [0, 0, 0], han, pat: [0, .7, 0] }), par(dir(-.1, 3.35, [[.85, 1.7, 1.4], [.62, 1.32, 1.0], [.4, .92, .66]]), { kon: [0, 0, 0], han, pat: [0, .9, 0] }), par(dir(-1.35, 2.6, [[.0, .5, .5], [.55, .9, .7]]), { kon: [0, 0, 0], han, pat: [0, .7, 0] }),
    par(p => { p.dort('yel', [1.35, .95, .03], [2.85, 1.05, 0], [1.25, 2.75, 0], [1.25, 2.75, 0]); p.dort('yel', [2.85, 1.05, 0], [1.35, .95, .03], [1.25, 2.75, 0], [1.25, 2.75, 0]); p.dort('yel', [-2.5, 1.0, 0], [-1.42, .95, 0], [-1.42, 1.9, 0], [-2.2, 2.05, 0]); p.dort('yel', [-1.42, .95, 0], [-2.5, 1.0, 0], [-2.2, 2.05, 0], [-1.42, 1.9, 0]); }, { kon: [0, 0, 0], han })
  ], { w: 6.8, h: 4.2, cy: 1.35, p: 74, az: -34, r: 0 }); });


YAPI.ekle('i_pasteur', K => { const { PI, S, C, par, son, cyl, tor, tup, masa, hs, yum } = BLM(K), GV = yum([[.001, .02], [.34, .02], [.62, .2], [.74, .52], [.68, .86], [.42, 1.14], [.17, 1.28], [.13, 1.42]]);
  const siv = m => p => p.don(m, [...yum([[.001, .04], [.33, .04], [.6, .2], [.72, .52], [.72, .6]]), [.001, .6]], 48);
  return son([
    par(p => { masa(p, 5.2, 2.6); }),
    par(p => { p.don('cam', GV, 44); tup(p, 'camK', [[0, 1.4, 0], [.02, 1.75, 0], [.2, 2.1, 0], [.55, 2.12, 0], [.8, 1.75, 0], [.95, 1.4, 0], [1.25, 1.28, 0], [1.5, 1.5, 0], [1.68, 1.72, 0]], .075, 90, false, 14); }, { kon: [-1.45, 0, 0], sus: 1 }), par(siv('bal'), { kon: [-1.45, 0, 0], sus: 1 }),
    par(p => { for (let i = 0; i < 16; i++) p.kure('siy', .014 + .012 * hs(i, 2), .95 + .4 * hs(i, 1), 1.245 + .02 * hs(i, 4) + Math.abs(.95 + .4 * hs(i, 1) - 1.2) * .3, .04 * (hs(i, 3) - .5), 8); }, { kon: [-1.45, 0, 0] }),
    // boynu kırık şişe: bulanık
    par(p => { p.don('cam', GV, 44); p.don('camK', [[.13, 1.42], [.12, 1.6], [.115, 1.7]], 26); }, { kon: [1.25, 0, 0], sus: 1 }), par(siv('bul'), { kon: [1.25, 0, 0], sus: 1 }),
    ...[0, 1, 2].map(k => par(p => { for (let i = 0; i < 26; i++) { const a = hs(i, k) * 6.28, r = .6 * Math.sqrt(hs(i, k + 3)); p.uz('yos', [r * C(a), .14 + .42 * hs(i, k + 5), r * S(a)], [r * C(a) + .05, .15 + .42 * hs(i, k + 5), r * S(a) + .03 * S(i)], .017, .017, 6); } }, { kon: [1.25, 0, 0], sus: 1, han: (z, g, q, t) => { g.rotation.y = t * (.12 + k * .06) * (k & 1 ? -1 : 1); g.position.y = .015 * S(t * .8 + k * 2); } })),
    par(p => { tup(p, 'camK', [[0, 0, 0], [.3, .02, .1], [.55, .02, .02], [.7, .02, -.18]], .07, 40, false, 14); }, { kon: [1.95, .08, .75], sus: 1 }),
    // havadaki toz: kırık boyundan içeri iner
    ...[0, 1, 2, 3, 4, 5].map(k => par(p => p.kure('siy', .022, 0, 0, 0, 8), { kon: [1.25, 2.4, 0], sus: 1, han: (z, g, q, t) => { const u = (t * .22 + k / 6) % 1; g.position.set(1.25 + .3 * S(k * 2.4 + u * 5) * Math.max(0, 1 - u * 1.9), 2.7 - u * 2.1, .25 * C(k * 1.7 + u * 4) * Math.max(0, 1 - u * 1.9)); g.visible = u < .98; } }))
  ], { w: 5.6, h: 3.4, cy: 1.1, p: 78, az: -10, gy: -.17 }); });


YAPI.ekle('i_fleming', K => { const { PI, S, C, par, son, cyl, tor, masa, hs } = BLM(K), KF = [-.95, -.35], R = 1.75;
  return son([
    par(p => { masa(p, 5.4, 4.4); }),
    par(p => { p.don('cam', [[.001, .02], [R + .08, .02], [R + .1, .06], [R + .1, .42], [R + .06, .42], [R + .05, .07], [.001, .07]], 80); }, { sus: 1 }), par(p => { cyl(p, 'aga', R, .16, 0, .15, 0, 'y', 80); }),
    // küf: ortası mavi yeşil, kenarı beyaz kadife
    par(p => { for (const [m, r, h, n] of [['bey', .62, .05, 90], ['kuf1', .5, .09, 80], ['kuf2', .33, .13, 60]]) { const g = new K.T.SphereGeometry(r, 40, 12); g.scale(1, h / r, 1); p.geo(m, g); for (let i = 0; i < n; i++) { const a = i * 2.4, q = r * Math.sqrt((i + .5) / n); p.kure(m, .035 + .03 * hs(i, 2), q * C(a), h * Math.sqrt(Math.max(0, 1 - q * q / r / r)) * .9, q * S(a), 7, .7); } } }, { kon: [KF[0], .23, KF[1]], pat: [0, .6, 0], han: (z, g, q, t) => { const s = 1 + .02 * S(t); g.scale.set(s, 1, s); } }),
    // bakteri noktaları: küfe yakın olanlar yok olmuş
    par(p => { for (let i = 0; i < 210; i++) { const a = i * 2.39996, q = (R - .12) * Math.sqrt((i + .5) / 210), x = q * C(a) + .08 * (hs(i, 1) - .5), z = q * S(a) + .08 * (hs(i, 2) - .5), d = Math.hypot(x - KF[0], z - KF[1]); if (d < 1.12) continue; const r = (.035 + .05 * hs(i, 3)) * Math.min(1, (d - 1.02) * 2.2); if (r > .012) p.kure('bak1', r, x, .235, z, 12, .5); } }),
    par(p => { tor(p, 'isiM', 1.08, .014, 0, 0, 0, 'y', 80, PI * 2); }, { kon: [KF[0], .25, KF[1]], sus: 1, bas: 0, son: -1 }),
    par(p => { p.uz('dem', [0, 0, 0], [1.6, .0, .2], .035, .03, 10); p.uz('gum', [-.5, 0, -.06], [0, 0, 0], .008, .01, 6); tor(p, 'gum', .06, .007, -.56, 0, -.07, 'y', 20); }, { kon: [.4, .07, 2.0], don3: [0, .0, 0] })
  ], { w: 5.8, h: 3.9, cy: .05, p: 42, az: -18, gy: -.17 }); });


YAPI.ekle('i_sancar', K => { const { PI, S, C, par, son, cyl, tor, tup, sst } = BLM(K), H = 4.6, D = 2.15, R = .62, N = 22, y = i => (i + .5) / N * H, ac = v => v / H * D * 2 * PI, RE = [['kir', 'yes'], ['sar', 'mav'], ['yes', 'kir'], ['mav', 'sar']], BZ = 11, SN = 9; // bozuk basamak
  const evr = t => (t / SN) % 1, don = g => { }, dn = t => t * .4, bs = (p, i, a, b) => { const v = y(i), q = ac(v), x = R * C(q), z = -R * S(q); if (a) p.uz(a, [x * .96, 0, z * .96], [x * .06, 0, z * .06], .07, .07, 10, 0); if (b) p.uz(b, [-x * .06, 0, -z * .06], [-x * .96, 0, -z * .96], .07, .07, 10, 0); };
  const g0 = f => ({ han: (z, g, q, t) => { g.rotation.y = dn(t); if (f) f(g, evr(t), t, q); } }), yb = y(BZ);
  return son([
    par(p => { for (const f of [0, PI]) tup(p, f ? 'gum' : 'pir', t => { const v = t * H, q = ac(v) + f; return [R * C(q), v, -R * S(q)]; }, .1, 170, false, 12); for (let i = 0; i < N; i++) if (i !== BZ) { const [a, b] = RE[(i * 7 + (i >> 2)) % 4]; p.yer(0, y(i), 0, 0, q => bs(q, i, a, b)); } }, g0()),
    // hasar: morötesi ışınla bozulan basamak, sonra kesilip yenisi takılır
    par(p => { bs(p, BZ, 'siy', 0); p.kure('kor', .15, R * .5 * C(ac(yb)), 0, -R * .5 * S(ac(yb)), 16); }, { kon: [0, yb, 0], sus: 1, ...g0((g, e) => { g.visible = e < .5; const k = sst(.40, .5, e); g.position.y = yb; g.scale.setScalar(1 + k * 1.6); }) }),
    par(p => { bs(p, BZ, 'sar', 0); }, { kon: [0, yb, 0], ...g0((g, e) => { g.visible = e > .55; const k = sst(.55, .7, e); g.scale.setScalar(.2 + .8 * k); }) }), par(p => { bs(p, BZ, 0, 'mav'); }, { kon: [0, yb, 0], ...g0() }),
    // onarıcı protein
    par(p => { for (const [x, z, r] of [[.0, 0, .72], [.62, .2, .5], [-.55, .25, .52], [.1, -.55, .5]]) p.kure('sis', r, x, 0, z, 26, .85); }, { kon: [0, yb, 0], sus: 1, buyuk: 1, han: (z, g, q, t) => { const e = evr(t), u = e < .3 ? 1 - sst(.05, .3, e) : e > .75 ? sst(.75, .98, e) : 0, s = e > .75 ? -1 : 1; g.position.set(s * u * 3.4, yb + u * 1.2 * s, u * .8); g.rotation.y = dn(t) * .6; g.visible = u < .97; } })
  ], { w: 5.2, h: 5.0, cy: 2.3, p: 84, az: -10, r: 1.4, gy: -.05 }); });


YAPI.ekle('i_biruni', K => { const { PI, S, C, par, son, cyl, tor, tup, mix } = BLM(K), R = 3.4, H = .95, a = Math.acos(R / (R + H)), CY = -2.0; // yer merkezi, dağ yüksekliği, ufuk açısı
  const Q = (r, t) => [r * S(t), CY + r * C(t), 0], T0 = [0, CY + R + H, 0], U = Q(R, a);
  return son([
    par(p => { const w = .75, N = 60, a0 = -.62, a1 = 1.0; for (let i = 0; i < N; i++) { const t0 = mix(a0, a1, i / N), t1 = mix(a0, a1, (i + 1) / N), su = t0 > .42, A = Q(R, t0), B = Q(R, t1), k = .84, E = [A[0] * k, CY + (A[1] - CY) * k], F = [B[0] * k, CY + (B[1] - CY) * k], m = su ? 'mav' : 'cimx'; p.dort(m, [A[0], A[1], w], [B[0], B[1], w], [B[0], B[1], -w], [A[0], A[1], -w]); p.dort('toprx', [E[0], E[1], w], [F[0], F[1], w], [B[0], B[1], w], [A[0], A[1], w]); p.dort('toprx', [F[0], F[1], -w], [E[0], E[1], -w], [A[0], A[1], -w], [B[0], B[1], -w]); p.dort('toprx', [F[0], F[1], w], [E[0], E[1], w], [E[0], E[1], -w], [F[0], F[1], -w]); } }),
    par(p => { const g = new K.T.ConeGeometry(.95, H + .16, 26, 9), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), h = (y / (H + .16) + .5), n = 1 + .22 * S(Math.atan2(z, x) * 5 + h * 4) * (1 - h) + .12 * S(Math.atan2(z, x) * 11 + h * 9) * (1 - h); P.setX(i, x * n); P.setZ(i, z * n * .76); } g.computeVertexNormals(); p.geo('kayx', g, 0, CY + R + H / 2 - .06, 0, 3, 2); p.don('bey', [[.2, H - .2], [.11, H - .08], [.02, H + .03], [.001, H + .04]].map(q => [q[0], q[1] + CY + R]), 20); }, { pat: [0, .5, 0] }),
    // ufka bakış çizgisi, yarıçap ve dağdan inen çizgi
    par(p => { p.uz('isi', [T0[0], T0[1] + .03, 0], U, .02, .02, 8, 0); const V = [U[0] + .4 * (U[0] - T0[0]), U[1] + .4 * (U[1] - T0[1]), 0]; for (let i = 0; i < 5; i++) { const q = i / 5, e = q + .1; p.uz('isi', [mix(U[0], V[0], q), mix(U[1], V[1], q), 0], [mix(U[0], V[0], e), mix(U[1], V[1], e), 0], .012, .012, 6, 0); } }, { sus: 1 }), par(p => { p.uz('kor', [0, CY, 0], U, .022, .022, 8, 0).uz('kor', [0, CY, 0], [0, CY + R, 0], .022, .022, 8, 0); p.kure('kor', .07, 0, CY, 0, 16); tup(p, 'isiM', t => [.8 * S(t * a), CY + .8 * C(t * a), 0], .018, 20, false, 6); }, { sus: 1 }),
    par(p => { p.uz('isiM', [0, 0, 0], [1.35, 0, 0], .012, .012, 6, 0); tup(p, 'isiM', t => [1.0 * C(t * a), -1.0 * S(t * a), 0], .016, 20, false, 6); }, { kon: [0, T0[1] + .03, 0], sus: 1 }), par(p => { p.kure('isi', .055, 0, 0, 0, 14); }, { kon: T0, sus: 1, han: (z, g, q, t) => { const e = (t * .35) % 1; g.position.set(mix(T0[0], U[0], e), mix(T0[1] + .03, U[1], e), 0); } })
  ], { w: 5.8, h: 5.4, cy: .1, p: 82, az: -8, r: 0 }); });


YAPI.ekle('i_piri', K => { const { PI, S, C, par, son, cyl, tor, tup, masa, mix } = BLM(K), W = 2.1, H = 3.0;
  // boylam -62..8, enlem -30..48 -> parşömen; kıyılar bugünkü haritadan sadeleştirildi
  const XY = (lo, la) => [(lo + 27) / 35 * W * .49, -((la - 9) / 39) * H * .47], ey = (x, z) => .05 + .15 * Math.pow(Math.max(0, Math.abs(x) / (W / 2) - .74) / .26, 2) + .015 * S(x * 5 + z * 3), nk = L => L.map(([lo, la]) => { const [x, z] = XY(lo, la); return [x, ey(x, z) + .012, z]; });
  const AF = [[-8.9, 43.2], [-9.3, 38.8], [-8.9, 37], [-6.4, 36.8], [-5.6, 36], [-5.9, 35.8], [-6.8, 34], [-9.2, 32], [-9.8, 29.5], [-13, 27.7], [-15, 24.5], [-17, 21], [-16.3, 18], [-17.5, 14.7], [-16.7, 12], [-13.4, 9], [-11.4, 6.7], [-7.6, 4.4], [-3, 5], [1.5, 6.2], [4.4, 6.3], [6, 4.3], [8.5, 4.5]], AM = [[-61, 10.7], [-57.5, 6.2], [-52, 4.8], [-50, .5], [-48, -.8], [-44.3, -2.5], [-40, -2.9], [-37, -4.8], [-35.1, -5.5], [-34.8, -8], [-37, -11.2], [-39, -13.5], [-39.2, -17.5], [-41, -21.8], [-44, -23], [-48.3, -26], [-48.8, -28.6], [-50.2, -30]], AD = [[-25, 37.8, 2], [-16.5, 28.3, 2], [-24, 15.5, 2], [-17, 32.7, 1.5], [-61, 15, 1.6], [-61.2, 13, 1.4]];
  const kara = (p, L, m, ek) => { const P = L.map(([a, b]) => XY(a, b)), Q = [...P, ...ek.map(([a, b]) => XY(a, b))]; const s = Math.sign(K.T.ShapeUtils ? 1 : 1); p.yat(m, Q, .068, .074); };
  return son([
    par(p => { masa(p, 4.6, 3.9); }),
    par(p => { const f = d => (u, v) => { const x = -W / 2 + W * u, z = H / 2 - H * v, k = .012 * S(v * 31) + .01 * S(v * 73); return [x + (u < .02 ? k : u > .98 ? -k : 0), ey(x, z) + d, z + (v < .02 || v > .98 ? .014 * S(u * 37) : 0)]; }; p.yuzey('parş', f(0), 46, 46, [W, H]); p.yuzey('parş', f(-.02), 46, 46, [W, H], { ters: true }); }),
    par(p => { tup(p, 'kah', nk(AF), .016, 120, false, 6); tup(p, 'kah', nk(AM), .016, 120, false, 6); for (const [lo, la, r] of AD) { const [x, z] = XY(lo, la); p.kure('kir', .02 * r, x, ey(x, z) + .01, z, 12, .35); } const [x, z] = XY(-29, 24), [x2, z2] = XY(-25, -14); for (const [a, b, r] of [[x, z, .2], [x2, z2, .16]]) { tor(p, 'kir', r, .008, a, ey(a, b) + .012, b, 'y', 40); tor(p, 'mav', r * .55, .008, a, ey(a, b) + .012, b, 'y', 30); for (let i = 0; i < 32; i++) { const t = i / 32 * 2 * PI, L = i % 4 === 0 ? 1.4 : i % 2 ? .5 : .9, c = [a + L * C(t), b + L * S(t)], q = Math.max(.1, Math.min(1, ...[c[0] > W * .42 ? (W * .42 - a) / (c[0] - a) : 1, c[0] < -W * .42 ? (-W * .42 - a) / (c[0] - a) : 1, c[1] > H * .47 ? (H * .47 - b) / (c[1] - b) : 1, c[1] < -H * .47 ? (-H * .47 - b) / (c[1] - b) : 1])); p.uz(i % 4 === 0 ? 'kir' : 'siy', [a, ey(a, b) + .008, b], [a + L * q * C(t), .064, b + L * q * S(t)], .003, .003, 4, 0); } } }),
    // küçük yelkenliler
    ...[[-38, 14, .3], [-20, -2, 2.2]].map(([lo, la, a], i) => par(p => { const g = new K.T.SphereGeometry(.1, 14, 8, 0, 2 * PI, PI / 2, PI / 2); g.scale(1.5, .8, .6); p.geo('kah', g, 0, .06, 0); p.uz('kah', [0, .05, 0], [0, .3, 0], .008, .006, 6); p.yuzey('bey', (u, v) => [.05 * S(PI * v), .1 + .17 * v, (u - .5) * .17], 8, 6, [.2, .2]); p.yuzey('bey', (u, v) => [.05 * S(PI * v), .1 + .17 * v, (u - .5) * .17], 8, 6, [.2, .2], { ters: true }); }, { kon: [XY(lo, la)[0], .06, XY(lo, la)[1]], han: (z, g, q, t) => { g.position.x = q.kon[0] + .12 * S(t * .25 + i); g.position.y = .07 + .008 * S(t * 2 + i); g.rotation.set(.07 * S(t * 1.6 + i), a, 0); } })),
    par(p => { cyl(p, 'pir', .3, .1, 0, .05, 0, 'y', 40); cyl(p, 'kag', .26, .105, 0, .05, 0, 'y', 40); for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * PI; p.kutu('siy', .008, .004, i % 4 ? .04 : .08, .22 * S(a), .105, .22 * C(a), a); } }, { kon: [1.65, 0, .9] }), par(p => { p.yat('kir', [[-.025, 0], [.025, 0], [0, -.2]], 0, .012); p.yat('siy', [[-.025, 0], [0, .2], [.025, 0]], 0, .012); }, { kon: [1.65, .115, .9], han: (z, g, q, t) => { g.rotation.y = .5 * S(t * .9) * Math.exp(-((t % 9) / 5)) + .1 * S(t * 2.3); } }),
    par(p => { p.uz('pir', [0, .03, 0], [.75, .03, -.2], .022, .008, 8).uz('pir', [0, .03, 0], [.72, .03, .2], .022, .008, 8); p.kure('pir', .05, 0, .03, 0, 12); }, { kon: [-2.0, 0, 1.1], don3: [0, .6, 0] })
  ], { w: 5.0, h: 3.9, cy: 0, p: 34, az: -12, gy: -.17 }); });


YAPI.ekle('i_niepce', K => { const { PI, S, C, par, son, isin, cyl, tor, masa } = BLM(K), D = [.35, 1.3, 0], U = 2.1, V = 1.55; // merceğin yeri, dışarıdaki uzaklık, içerideki uzaklık
  const ev = (p, x, y, k) => { p.kutu('fil', .06, .62 * k, .5 * Math.abs(k), x, y - .1 * k, 0); p.yer(x, y + .21 * k, 0, 0, q => { q.uzat('kir', k > 0 ? [[-.34, 0], [.34, 0], [0, .3]] : [[-.34, 0], [0, -.3], [.34, 0]], -.04, .04); }); };
  const evY = p => { p.kutu('fil', .5, .62, .72, -1.95, .75, 0); const g = new K.T.ConeGeometry(.62, .42, 4); g.rotateY(PI / 4); p.geo('kir', g, -1.95, 1.27, 0); for (const z of [-.18, .18]) p.kutu('mav', .02, .18, .14, -1.69, .86, z); p.kutu('koy', .02, .3, .16, -1.69, .6, 0); p.uz('kah', [-2.05, .44, .85], [-2.05, 1.0, .85], .05, .04, 10); p.kure('yes', .3, -2.05, 1.2, .85, 18); p.pah('cimx', 1.3, .1, 2.6, -2.1, .39, .1, { r: .04 }); p.pah('koy', 1.4, .36, 2.7, -2.1, .16, .1, { r: .03 }); };
  // buzlu camdaki ters görüntü
  const ters = p => { const x = D[0] + V - .02; p.kutu('ayi', .02, 1.02, 1.02, x + .02, D[1], 0); p.kutu('fil', .012, .34, .4, x, D[1] + .1, 0); p.geo('kir', new K.T.ConeGeometry(.3, .2, 4).rotateX(PI).scale(.05, 1, 1.1), x, D[1] - .17, 0); p.kutu('yes', .012, .16, .9, x, D[1] + .35, 0); p.geo('yes', new K.T.SphereGeometry(.14, 16, 10).scale(.06, 1, 1), x, D[1] - .1, -.4); p.uz('kah', [x, D[1] + .28, -.4], [x, D[1] + .02, -.4], .02, .02, 8); };
  const kb = p => { const x0 = D[0] + .12, x1 = D[0] + V + .1, L = x1 - x0, xm = (x0 + x1) / 2; p.kutu('koy', L, .06, 1.24, xm, D[1] - .62, 0).kutu('koy', L, .06, 1.24, xm, D[1] + .62, 0).kutu('koy', L, 1.2, .05, xm, D[1], -.6); for (const y of [-.62, .62]) p.kutu('pir', L + .02, .025, .03, xm, D[1] + y * 1.05, .62); // ön yüz delikli
    p.kutu('koy', .06, .42, 1.24, x0, D[1] + .41, 0).kutu('koy', .06, .42, 1.24, x0, D[1] - .41, 0).kutu('koy', .06, .42, .42, x0, D[1], .41).kutu('koy', .06, .42, .42, x0, D[1], -.41); for (const [y, z] of [[.5, .5], [.5, -.5], [-.5, .5], [-.5, -.5]]) p.kutu('pir', .02, .16, .16, x0 - .035, D[1] + y, z); };
  return son([
    par(p => { masa(p, 5.6, 3.1); evY(p); }),
    par(p => { kb(p); for (const x of [.2, 1.5]) p.kutu('koy', .12, .62, 1.1, D[0] + x, .32, 0); }, { pat: [0, 0, -.5] }),
    par(p => { cyl(p, 'pir', .22, .34, D[0] - .02, D[1], 0, 'x', 36); tor(p, 'pir', .22, .03, D[0] - .2, D[1], 0, 'x'); p.geo('cam', new K.T.SphereGeometry(.19, 24, 16).scale(.32, 1, 1), D[0] - .12, D[1], 0); }, { pat: [-.5, .4, .6] }),
    par(ters, { pat: [.7, 0, 0] }),
    par(p => { const a = [D[0] - U + .05, 1.42], b = [D[0] - U + .05, .5]; for (const [y0, m] of [[a[1], 'kir'], [b[1], 'yes'], [.96, 'sar']]) { const y2 = D[1] + (D[1] - y0) * V / U * .62; isin(p, m, [a[0], y0, 0], [D[0] - .1, D[1], 0], .011); isin(p, m, [D[0] - .1, D[1], 0], [D[0] + V - .03, y2, 0], .011); } }, { gls: 0 }),
    par(p => { for (let i = 0; i < 3; i++) p.kure(['kir', 'sar', 'yes'][i], .05, 0, 0, i * .001, 12); }, { sus: 1, han: (z, g, q, t) => { const u = (t * .5) % 1, k = Math.floor(t * .5) % 3, y0 = [1.42, .96, .5][k], y2 = D[1] + (D[1] - y0) * V / U * .62, x0 = D[0] - U + .05, f = u * (U + V - .1), y = f < U ? K.mix(y0, D[1], f / U) : K.mix(D[1], y2, (f - U) / V); g.position.set(x0 + f, y, 0); g.scale.setScalar(.7 + .3 * S(u * PI)); } })
  ], { w: 5.8, h: 3.4, cy: 1.05, az: 22, p: 74 }); });


YAPI.ekle('i_stephenson', K => { const { PI, S, C, par, son, cyl, tor, M } = BLM(K), hz = 2.6, R1 = .62, R2 = .36, X1 = 1.05, X2 = -.75, KR = .2, zt = .62; // büyük tekerlek önde
  const tek = (R, n) => p => { for (const s of [1, -1]) { tor(p, 'dem', R - .03, .035, 0, 0, s * zt, 'z', 56); tor(p, 'sar', R - .08, .03, 0, 0, s * zt, 'z', 56); for (let i = 0; i < n; i++) { const a = i / n * 2 * PI; p.uz('sar', [0, 0, s * zt], [(R - .08) * C(a), (R - .08) * S(a), s * zt], .024, .02, 8, 0); } cyl(p, 'sar', .09, .12, 0, 0, s * zt, 'z', 20); } cyl(p, 'dem', .035, zt * 2.3, 0, 0, 0, 'z', 12); };
  const krank = p => { for (const s of [1, -1]) { p.uz('cel', [0, 0, s * (zt + .09)], [KR * C(s > 0 ? 0 : PI / 2), KR * S(s > 0 ? 0 : PI / 2), s * (zt + .09)], .04, .035, 10); cyl(p, 'pir', .035, .14, KR * C(s > 0 ? 0 : PI / 2), KR * S(s > 0 ? 0 : PI / 2), s * (zt + .13), 'z', 12); } };
  const SX = -1.28, SY = 1.42, bi = s => t => { const f = -t * hz + (s > 0 ? 0 : PI / 2), kx = X1 + KR * C(f), ky = R1 + KR * S(f), L = Math.hypot(X1 - SX, R1 - SY), ex = (X1 - SX) / L, ey = (R1 - SY) / L, pr = (kx - SX) * ex + (ky - SY) * ey, dk = -(kx - SX) * ey + (ky - SY) * ex, LB = 1.35, c = pr - Math.sqrt(LB * LB - dk * dk); return { kx, ky, cx: SX + ex * c, cy: SY + ey * c, a: Math.atan2(ey, ex) }; };
  const kol = s => par(p => { p.uz('cel', [0, 0, 0], [1.35, 0, 0], .035, .03, 10); cyl(p, 'pir', .06, .07, 0, 0, 0, 'z', 14); cyl(p, 'pir', .06, .07, 1.35, 0, 0, 'z', 14); }, { kon: [0, 1, s * (zt + .16)], han: (z, g, q, t) => { const b = bi(s)(t); g.position.set(b.cx, b.cy, s * (zt + .16)); g.rotation.z = Math.atan2(b.ky - b.cy, b.kx - b.cx); }, pat: [0, .1, s * .9] });
  const pis = s => par(p => { p.uz('cel', [-.62, 0, 0], [0, 0, 0], .025, .025, 10); }, { kon: [0, 1, s * (zt + .16)], han: (z, g, q, t) => { const b = bi(s)(t); g.position.set(b.cx, b.cy, s * (zt + .16)); g.rotation.z = b.a; }, pat: [0, .1, s * .9] });
  return son([
    par(p => { p.pah('toprx', 6.6, .22, 2.5, 0, -.27, 0, { r: .04 }); for (let i = 0; i < 12; i++) p.kutu('koy', .2, .09, 2.0, -3.02 + i * .55, -.13, 0); for (const s of [1, -1]) { p.kutu('cel', 6.6, .09, .07, 0, -.045, s * zt); p.kutu('cel', 6.6, .02, .12, 0, -.09, s * zt); } }),
    // kazan, ateş kutusu, çerçeve
    par(p => { cyl(p, 'sar', .47, 2.0, .28, 1.28, 0, 'x', 40); for (const x of [-.7, -.2, .3, .8, 1.26]) tor(p, 'pir', .475, .018, x, 1.28, 0, 'x', 48); cyl(p, 'dem', .46, .05, 1.3, 1.28, 0, 'x', 40); p.pah('bak', .42, .95, .9, -.98, 1.2, 0, { r: .06 }); p.kutu('siy', .02, .34, .4, -1.2, .98, 0); for (const s of [1, -1]) { p.kutu('dem', 3.0, .09, .07, .1, .72, s * .42); p.kutu('sar', 3.02, .03, .075, .1, .78, s * .42); } p.kutu('kir', .08, .16, 1.1, 1.62, .7, 0); for (const s of [1, -1]) cyl(p, 'pir', .1, .1, 1.7, .7, s * .4, 'x', 20); cyl(p, 'pir', .14, .22, .0, 1.84, 0, 'y', 24); p.kure('pir', .14, 0, 1.95, 0, 18); p.boru('bak', [[-.98, 1.66, .2], [-.98, 1.78, .2], [-1.25, 1.62, .55]], .04, 10); p.kutu('ahs', .55, .06, 1.1, -1.5, .74, 0); }),
    par(p => { for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { const y = -.24 + i * .12, z = -.24 + j * .12; if (y * y + z * z < .1) p.uz('bak', [-.75, 1.28 + y, z], [1.2, 1.28 + y, z], .028, .028, 10, 0); } }, { pat: [0, 1.15, 0], gls: 0 }),
    // baca
    par(p => { p.uz('dem', [1.32, .95, 0], [1.32, 2.95, 0], .17, .15, 26); p.don('dem', [[.15, 0], [.17, .04], [.27, .16], [.25, .17], [.14, .06]].map(q => [q[0], q[1] + 2.93]), 26, 1.32, 0); for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI; p.kutu('pir', .03, .1, .03, 1.32 + .25 * C(a), 3.12, .25 * S(a), -a); } p.uz('dem', [1.32, 2.4, 0], [.5, 1.7, 0], .015, .015, 6); }, { pat: [.5, .5, 0] }),
    // eğik silindirler
    ...[1, -1].map(s => par(p => { const b = bi(s)(0), ex = C(b.a), ey = S(b.a); p.uz('kir', [SX - ex * .32, SY - ey * .32, s * (zt + .16)], [SX + ex * .3, SY + ey * .3, s * (zt + .16)], .14, .14, 26); for (const k of [-.33, .31]) p.uz('pir', [SX + ex * (k - .02), SY + ey * (k - .02), s * (zt + .16)], [SX + ex * (k + .02), SY + ey * (k + .02), s * (zt + .16)], .165, .165, 26); p.kutu('dem', .3, .12, .2, SX, SY - .12, s * (zt - .02)); }, { pat: [0, .1, s * .9] })),
    kol(1), kol(-1), pis(1), pis(-1),
    par(p => { tek(R1, 12)(p); krank(p); }, { kon: [X1, R1, 0], han: (z, g, q, t) => { g.rotation.z = -t * hz; }, pat: [.35, -.0, 0] }),
    par(tek(R2, 10), { kon: [X2, R2, 0], han: (z, g, q, t) => { g.rotation.z = -t * hz * R1 / R2; }, pat: [-.2, 0, 0] }),
    // kömür vagonu
    par(p => { p.kutu('sar', 1.35, .5, 1.05, -2.5, .92, 0); p.kutu('siy', 1.2, .06, .9, -2.5, 1.18, 0); for (let i = 0; i < 26; i++) p.kure('siy', .07 + .05 * K.hs(i, 1), -3.0 + K.hs(i, 2), 1.2 + .06 * K.hs(i, 3), -.35 + .7 * K.hs(i, 4), 7); p.kutu('koy', 1.45, .08, 1.12, -2.5, .64, 0); cyl(p, 'ahs', .24, .8, -2.75, 1.42, 0, 'z', 26); for (const z of [-.3, .3]) tor(p, 'dem', .245, .014, -2.75, 1.42, z, 'z'); }, { pat: [-.6, 0, 0] }),
    ...[-2.95, -2.05].map(x => par(tek(.3, 8), { kon: [x, .3, 0], han: (z, g, q, t) => { g.rotation.z = -t * hz * R1 / .3; }, pat: [-.6, 0, 0] }))
  ], { w: 6.8, h: 4.4, cy: 1.35, az: 24, p: 78, gy: -.38, EF: [{ tip: 'buhar', p: [[1.32, 3.2, 0], [1.1, 3.3, 0]], r: .22, h: 1.0, s: .5, ad: 26, a: .45, gec: [0, 0], hep: 1 }] }); });


YAPI.ekle('i_bell', K => { const { PI, S, C, par, son, cyl, tor, tup, masa } = BLM(K), XA = -1.75, XB = 1.75, Y = 1.25, W0 = 1.1;
  const konus = t => { const k = t % 4; return K.sst(0, .3, k) * (1 - K.sst(2.2, 2.6, k)); }, tit = (t, g) => .03 * S((t - g) * 26) * konus(Math.max(0, t - g));
  const alet = (x, yon) => p => { p.pah('koy', 1.5, .14, 1.3, x, .07, 0, { r: .04 }); for (const s of [1, -1]) p.pah('koy', .16, 1.5, .16, x + yon * .02, .85, s * .56, { r: .03 }); p.pah('koy', .16, .16, 1.28, x + yon * .02, 1.62, 0, { r: .03 }); tor(p, 'koy', .5, .075, x + yon * .02, Y - .22, 0, 'x', 56); tor(p, 'pir', .44, .02, x + yon * .06, Y - .22, 0, 'x', 48);
    // mıknatıs ve bobin
    p.kutu('dem', .12, .9, .22, x - yon * .52, .55, 0); cyl(p, 'dem', .06, .44, x - yon * .34, Y - .22, 0, 'x', 14); for (let i = 0; i < 9; i++) tor(p, 'bak', .13, .02, x - yon * (.24 + i * .032), Y - .22, 0, 'x', 28); for (const s of [1, -1]) { cyl(p, 'pir', .05, .12, x - yon * .5, .2, s * .42, 'y', 14); p.kure('pir', .055, x - yon * .5, .28, s * .42, 12); } p.boru('bak', [[x - yon * .5, .2, .42], [x - yon * .52, .5, .3], [x - yon * .5, Y - .22, .12]], .012, 6); };
  const huni = (x, yon) => p => { p.don('pir', [[.05, 0], [.07, .1], [.12, .28], [.24, .5], [.38, .64], [.4, .66], [.37, .65], [.23, .51], [.11, .29], [.055, .1]], 40, 0, 0, 0); };
  const L = [par(p => { masa(p, 6.4, 2.7); alet(XA, 1)(p); alet(XB, -1)(p); }),
    par(huni(), { kon: [XA - .0, Y - .22, 0], don3: [0, 0, PI / 2], pat: [-.7, 0, 0] }), par(huni(), { kon: [XB + .0, Y - .22, 0], don3: [0, 0, -PI / 2], pat: [.7, 0, 0] })];
  const zar = (x, g0) => par(p => { cyl(p, 'aga', .43, .012, 0, 0, 0, 'x', 48); cyl(p, 'dem', .1, .02, 0, 0, 0, 'x', 20); }, { kon: [x, Y - .22, 0], han: (z, g, q, t) => { g.position.x = x + tit(t, g0); }, pat: [x < 0 ? .35 : -.35, .3, 0] });
  L.push(zar(XA + .1, 0), zar(XB - .1, W0));
  const tel = u => { const x = K.mix(XA + .5, XB - .5, u); return [x, .3 - .2 * S(u * PI) + .06 + .02 * S(u * 9), .42 + .32 * S(u * PI)]; };
  L.push(par(p => { tup(p, 'yes', tel, .022, 70); tup(p, 'kir', u => { const q = tel(u); return [q[0], q[1], -q[2]]; }, .022, 70); }));
  for (let i = 0; i < 4; i++) L.push(par(p => { p.kure('isi', .055, 0, 0, 0, 12); }, { sus: 1, han: (z, g, q, t) => { const u = (t * .9 + i / 4) % 1, v = konus(Math.max(0, t - u * W0 * .6)), k = tel(u); g.position.set(k[0], k[1], k[2]); g.scale.setScalar(Math.max(.001, v)); } }));
  // ses dalgaları
  for (const [x, s, g0] of [[XA - .75, 1, 0], [XB + .75, 1, W0]]) for (let i = 0; i < 3; i++) L.push(par(p => { tor(p, 'izg', 1, .012, 0, 0, 0, 'x', 56); }, { sus: 1, gls: 0, han: (z, g, q, t) => { const u = (t * .8 + i / 3) % 1, k = x < 0 ? 1 - u : u, v = konus(Math.max(0, t - g0)); g.position.set(x + (x < 0 ? -1 : 1) * k * .75, Y - .22, 0); g.scale.setScalar(Math.max(.001, (.14 + .34 * k) * v)); } }));
  return son(L, { w: 6.6, h: 3, cy: .85, az: -18, p: 74 }); });


YAPI.ekle('i_goddard', K => { const { PI, S, C, par, son, cyl, tor } = BLM(K), Z = 11; // kalkış, kat ayrılması ve yeniden başa dönüş
  const yk = t => { const k = t % Z; return .10 * K.sst(1, 1.8, k) * S(k * 23) * .12; }, ay = (t, a) => { const k = t % Z; return K.sst(a, a + 1.1, k) * (1 - K.sst(9.6, 10.6, k)); };
  const kat = (p, r0, r1, y0, y1, sg = 40) => p.uz('bey', [0, y0, 0], [0, y1, 0], r0, r1, sg), bant = (p, r, y, h) => { for (let i = 0; i < 4; i++) { const g = new K.T.CylinderGeometry(r + .006, r + .006, h, 10, 1, true, i * PI / 2, PI / 4); p.geo('siy', g, 0, y, 0); } };
  const nozul = (p, x, y, z, r) => p.don('dem', [[r * .35, 0], [r * .4, -.5 * r], [r * .8, -1.3 * r], [r, -2.0 * r], [r * .94, -2.0 * r], [r * .3, -.4 * r]].map(q => [q[0], q[1] + y]), 22, x, z);
  const cizgi = (p, r, y) => cyl(p, 'siy', r + .008, .035, 0, y, 0, 'y', 40);
  const G1 = t => ay(t, 3.2), G2 = t => ay(t, 5.6);
  const L = [par(p => { p.pah('tas', 2.7, .3, 2.7, 0, -.15, 0, { r: .05 }); p.pah('dem', 1.7, .12, 1.7, 0, .05, 0, { r: .03 }); for (let i = 0; i < 4; i++) { const a = i * PI / 2 + PI / 4; p.uz('dem', [.86 * C(a), .1, .86 * S(a)], [.62 * C(a), .52, .62 * S(a)], .05, .035, 8); }
      // kule
      for (const [x, z] of [[-1.02, -.16], [-1.02, .16], [-1.32, -.16], [-1.32, .16]]) p.kutu('kir', .035, 4.6, .035, x, 2.4, z); for (let i = 0; i < 15; i++) { const y = .2 + i * .32; for (const z of [-.16, .16]) { p.kutu('kir', .3, .025, .025, -1.17, y, z); p.kiris('kir', [-1.32, y, z], [-1.02, y + .32, z], .018); } for (const x of [-1.02, -1.32]) p.kutu('kir', .025, .025, .32, x, y, 0); } for (const y of [1.7, 3.0, 3.9]) p.kutu('kir', .55, .05, .12, -.78, y, 0); }),
    // birinci kat
    par(p => { kat(p, .48, .48, .62, 2.05); bant(p, .48, .95, .5); bant(p, .48, 1.86, .24); cizgi(p, .48, 1.42); cizgi(p, .48, 2.04); for (let i = 0; i < 4; i++) { const a = i * PI / 2 + PI / 4; nozul(p, .27 * C(a), .66, .27 * S(a), .15); p.yer(0, 0, 0, -a, q => q.uzat('gri', [[.46, .62], [.78, .52], [.78, .62], [.46, 1.0]], -.015, .015)); } nozul(p, 0, .66, 0, .15); }, { han: (z, g, q, t) => { const u = G1(t); g.position.set(u * .55, yk(t) - u * .15 + 0, u * .85); g.rotation.set(u * .35, 0, -u * .25); }, pat: [0, 0, 0] }),
    par(p => { kat(p, .48, .48, 2.08, 3.05); bant(p, .48, 2.3, .3); cizgi(p, .48, 3.04); cizgi(p, .48, 2.62); }, { han: (z, g, q, t) => { const u = G2(t); g.position.set(-u * .1 + .55 * u, yk(t) + .55 * ay(t, 3.2) - u * .4, u * .75); g.rotation.set(u * .3, 0, -u * .3); }, pat: [0, .45, 0] }),
    par(p => { kat(p, .48, .33, 3.08, 3.3); kat(p, .33, .33, 3.3, 3.95); bant(p, .33, 3.45, .2); cizgi(p, .33, 3.94); nozul(p, 0, 3.12, 0, .14); }, { han: (z, g, q, t) => { g.position.y = yk(t) + .55 * ay(t, 3.2) + .4 * ay(t, 5.6); }, pat: [0, .9, 0] }),
    par(p => { kat(p, .33, .2, 3.98, 4.28); kat(p, .2, .2, 4.28, 4.48); p.uz('gri', [0, 4.48, 0], [0, 4.72, 0], .2, .05, 30); p.uz('kir', [0, 4.72, 0], [0, 5.1, 0], .02, .015, 8); for (let i = 0; i < 4; i++) { const a = i * PI / 2; p.uz('kir', [.09 * C(a), 4.66, .09 * S(a)], [.02 * C(a), 4.95, .02 * S(a)], .01, .01, 6); } p.kutu('siy', .06, .07, .02, 0, 4.4, .2); }, { han: (z, g, q, t) => { g.position.y = yk(t) + .55 * ay(t, 3.2) + .75 * ay(t, 5.6); }, pat: [0, 1.3, 0] }),
    // alev
    par(p => { for (const [x, z] of [[0, 0], [.19, .19], [.19, -.19], [-.19, .19], [-.19, -.19]]) { p.don('gun', [[.001, 0], [.13, -.04], [.10, -.22], [.001, -.52]].map(q => [q[0], q[1] + .38]), 14, x, z); p.don('isi', [[.001, 0], [.07, -.03], [.05, -.14], [.001, -.3]].map(q => [q[0], q[1] + .38]), 12, x, z); } }, { sus: 1, gls: 0, han: (z, g, q, t) => { const k = t % Z, v = K.sst(.6, 1.1, k) * (1 - K.sst(2.9, 3.2, k)); g.position.y = yk(t) + .02; g.scale.set(Math.max(.001, v), Math.max(.001, v * (.7 + .3 * Math.abs(S(t * 31)))), Math.max(.001, v)); } })];
  return son(L, { w: 4.6, h: 5.6, cy: 2.45, az: -24, p: 80, gy: -.3, EF: [{ tip: 'buhar', p: [[.5, .15, .4], [-.5, .15, .5], [0, .1, .7]], r: .3, h: .5, s: .5, ad: 22, a: .35, gec: [0, 0], hep: 1 }] }); });


YAPI.ekle('i_devol', K => { const { PI, S, C, par, son, cyl, tor } = BLM(K), P = [-.55, 1.42, 0], Z = 8, e = (a, b, k) => K.sst(a, b, k);
  // döngü: preste kavra, kaldır, dön, istife bırak, geri dön
  const du = t => { const k = t % Z, y = K.mix(-.62, 1.15, e(2.2, 3.7, k) - e(5.6, 7.2, k)), u = .16 + .46 * (e(.3, 1.1, k) - e(1.7, 2.3, k)) + .52 * (e(3.7, 4.4, k) - e(5.0, 5.6, k)), b = -.10 - .10 * (e(.9, 1.2, k)) + .30 * e(1.4, 2.0, k) - .42 * e(3.9, 4.5, k) + .32 * e(5.0, 5.6, k), t0 = e(1.15, 1.4, k) - e(4.6, 4.85, k); return { y, u, b, t0, k }; };
  const uc = d => { const L = 1.75 + d.u; return [P[0] + C(d.y) * C(d.b) * L, P[1] + S(d.b) * L, P[2] - S(d.y) * C(d.b) * L]; };
  const bag = (f) => ({ kon: P, han: (z, g, q, t) => { const d = du(t); g.rotation.order = 'YXZ'; g.rotation.set(0, d.y, f ? d.b : 0); if (f === 2) { const L = d.u; g.position.set(P[0] + C(d.y) * C(d.b) * L, P[1] + S(d.b) * L, P[2] - S(d.y) * C(d.b) * L); } else g.position.set(...P); } });
  const L = [
    par(p => { p.pah('tas', 5.6, .16, 3.8, .1, -.08, 0, { r: .03 }); p.pah('gri', 1.5, .82, 1.15, P[0] - .1, .42, 0, { r: .05 }); p.kutu('siy', .5, .3, .02, P[0] - .1, .5, .585); for (let i = 0; i < 8; i++) p.kutu(i % 3 ? 'isiY' : 'kor', .035, .035, .02, P[0] - .28 + (i % 4) * .12, .56 - (i >> 2) * .12, .6); cyl(p, 'dem', .42, .12, P[0], .89, 0, 'y', 36); }),
    // pres: turuncu kalıp
    par(p => { const x = 1.05, z = 1.28; p.kutu('yes', 1.0, .5, .9, x + .3, .25, z + .1); p.kutu('yes', 1.0, .4, .9, x + .3, 2.05, z + .1); for (const a of [-.42, .42]) for (const b of [-.36, .36]) cyl(p, 'cel', .05, 1.5, x + .3 + a, 1.2, z + .1 + b, 'y', 14); p.kutu('dem', .8, .1, .7, x + .3, .55, z + .1); }, { pat: [.4, 0, .6] }),
    par(p => { p.kutu('dem', .8, .22, .7, 0, 0, 0); cyl(p, 'cel', .12, .5, 0, .34, 0, 'y', 20); }, { kon: [1.35, 1.6, 1.38], han: (z, g, q, t) => { const k = t % Z; g.position.y = 1.62 - .62 * (e(6.6, 7.2, k) - e(7.5, 8, k)); }, pat: [.4, .3, .6] }),
    // istif paleti
    par(p => { p.kutu('ahs', 1.1, .1, 1.0, .55, .18, -1.45); for (const x of [-.4, 0, .4]) p.kutu('ahs', .12, .14, 1.0, .55 + x, .07, -1.45); for (let i = 0; i < 5; i++) p.pah('gri', .34, .16, .26, .28 + (i % 2) * .5, .32 + (i >> 2) * .17, -1.7 + ((i >> 1) % 2) * .42, { r: .03 }); }, { pat: [0, 0, -.6] }),
    // dönen gövde, uzanan kol
    par(p => { cyl(p, 'tur', .36, .34, 0, -.36, 0, 'y', 36); for (const s of [1, -1]) p.pah('tur', .52, .62, .1, 0, .02, s * .25, { r: .04 }); cyl(p, 'pir', .1, .64, 0, 0, 0, 'z', 20); }, bag(0)),
    par(p => { p.pah('bey', 1.75, .36, .36, .32, 0, 0, { r: .05 }); p.pah('tur', .3, .4, .4, -.55, 0, 0, { r: .05 }); p.kutu('siy', .02, .24, .24, 1.2, 0, 0); for (const s of [1, -1]) p.uz('dem', [-.4, .24, s * .1], [1.0, .24, s * .1], .03, .03, 10); }, bag(1)),
    par(p => { for (const s of [1, -1]) p.uz('cel', [.2, 0, s * .09], [1.5, 0, s * .09], .045, .045, 14); p.pah('dem', .16, .26, .32, 1.52, 0, 0, { r: .03 }); cyl(p, 'pir', .09, .12, 1.64, 0, 0, 'x', 18); }, bag(2)),
    ...[1, -1].map(s => { const b = bag(2); return par(p => { p.kutu('dem', .26, .07, .05, 1.78, 0, 0); p.kutu('dem', .14, .1, .05, 1.94, 0, -s * .03); }, { ...b, han: (z, g, q, t) => { b.han(z, g, q, t); const d = du(t), o = s * K.mix(.19, .12, d.t0); g.position.x += S(d.y) * o; g.position.z += C(d.y) * o; } }); }),
    // kızgın parça
    par(p => { p.pah('kor', .3, .16, .2, 0, 0, 0, { r: .03 }); }, { sus: 1, han: (z, g, q, t) => { const d = du(t), k = d.k; if (k < 1.15 || k > 7.6) { const h = uc(du(1.25)); g.position.set(...h); g.rotation.set(0, du(1.25).y, 0); g.scale.setScalar(k > 7.6 ? e(7.6, 8, k) : 1); } else if (k < 4.75) { g.position.set(...uc(d)); g.rotation.set(0, d.y, 0); g.scale.setScalar(1); } else { const h = uc(du(4.75)); g.position.set(...h); g.scale.setScalar(Math.max(.001, 1 - e(6.6, 7.4, k))); } } })];
  return son(L, { w: 5.7, h: 3.6, cy: 1.05, az: 34, p: 68 }); });


YAPI.ekle('i_internet', K => { const { PI, S, C, par, son, cyl, tor, tup, masa } = BLM(K), Z = 7, RN = ['kir', 'sar', 'yes', 'mav'], A = [-2.35, .95, 0], B = [2.35, .95, 0], D = [[-.85, .62, -.95], [.75, .62, -1.05], [-.75, .62, .95], [.85, .62, .9], [0, .62, 0]];
  const YL = [[0, 1], [4], [2, 3], [0, 4, 3]], nk = i => [[A[0] + .45, .34, 0], ...YL[i].map(j => [D[j][0], .34, D[j][2]]), [B[0] - .45, .34, 0]];
  const yol = (i, u) => { const P = nk(i), n = P.length - 1, x = Math.min(n - .0001, Math.max(0, u * n)), a = Math.floor(x), f = x - a; return [0, 1, 2].map(k => K.mix(P[a][k], P[a + 1][k], f)); };
  const pc = x => p => { p.pah('fil', 1.0, .16, .8, x, .08, 0, { r: .03 }); p.pah('fil', .95, .78, .62, x, .62, -.04, { r: .07 }); p.kutu('siy', .76, .58, .02, x, .64, .28); p.pah('fil', .86, .06, .34, x, .03, .66, { r: .02 }); for (let i = 0; i < 24; i++) p.kutu('gri', .055, .025, .055, x - .33 + (i % 8) * .095, .07, .56 + (i >> 3) * .1); };
  const L = [par(p => { masa(p, 6.8, 3.6); pc(A[0])(p); pc(B[0])(p); const g = new Set(); for (let i = 0; i < 4; i++) { const P = nk(i); for (let j = 1; j < P.length; j++) { const a = P[j - 1], b = P[j], k = a.join() + b.join(); if (g.has(k)) continue; g.add(k); p.uz('siy', a, b, .028, .028, 10, 0); } } })];
  D.forEach(([x, y, z], i) => L.push(par(p => { p.pah('dem', .5, .3, .36, 0, 0, 0, { r: .04 }); p.kutu('siy', .42, .1, .01, 0, .02, .185); for (let j = 0; j < 4; j++) p.kutu(j === i % 4 ? 'kor' : 'isiY', .04, .04, .012, -.14 + j * .09, .02, .19); for (const s of [1, -1]) p.uz('siy', [s * .16, .14, -.1], [s * .2, .5, -.12], .014, .012, 8); }, { kon: [x, .34, z], pat: [0, .5, 0] })));
  // resim dört parçaya bölünür, yollardan geçer, karşıda birleşir
  const yer = (x, i) => [x + (i % 2 ? .17 : -.17), .64 + (i < 2 ? .13 : -.13), .30];
  for (let i = 0; i < 4; i++) L.push(par(p => { p.kutu(RN[i], .32, .24, .05, 0, 0, 0); p.kutu('bey', .1, .08, .056, (i % 2 ? -.1 : .1), (i < 2 ? -.07 : .07), 0); }, { sus: 1, han: (z, g, q, t) => { const k = t % Z, g0 = .8 + i * .28, a = K.sst(g0, g0 + .5, k), b = K.sst(0, 1, (k - g0 - .5) / (2.6 + .25 * i)), c = K.sst(g0 + 3.1 + .25 * i, g0 + 3.6 + .25 * i, k), s = yer(A[0], i), v = yer(B[0], i), y = yol(i, Math.min(1, Math.max(0, (k - g0 - .5) / (2.6 + .25 * i)))), w = a * (1 - c); y[1] = .46; for (let j = 0; j < 3; j++) g.position.setComponent(j, a < 1 ? K.mix(s[j], y[j], a) : K.mix(y[j], v[j], c)); void b; g.rotation.y = w * 1.2 * S(t * 2 + i); g.scale.setScalar((1 - .42 * w) * (1 - K.sst(6.5, 7, k)) * K.sst(0, .3, k) + .001); } }));
  return son(L, { w: 6.9, h: 3.4, cy: .55, az: -22, p: 60 }); });
