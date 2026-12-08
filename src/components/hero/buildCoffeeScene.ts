import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

function rand(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function canvasTexture(size: number, draw: (ctx: CanvasRenderingContext2D, size: number) => void, srgb: boolean) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D indisponível");
  draw(ctx, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function crumbTextures(base: string, light: string, dark: string, seed: number) {
  const r1 = rand(seed);
  const r2 = rand(seed);
  const map = canvasTexture(
    512,
    (ctx, s) => {
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 5200; i++) {
        const x = r1() * s;
        const y = r1() * s;
        const r = 0.6 + r1() * 2.6;
        const v = r1();
        ctx.fillStyle = v > 0.62 ? light : v < 0.22 ? dark : base;
        ctx.globalAlpha = 0.35 + r1() * 0.5;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    },
    true,
  );
  const bump = canvasTexture(
    512,
    (ctx, s) => {
      ctx.fillStyle = "#808080";
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 5200; i++) {
        const x = r2() * s;
        const y = r2() * s;
        const r = 0.6 + r2() * 2.6;
        const v = r2();
        const g = Math.round(60 + v * 180);
        ctx.fillStyle = `rgb(${g},${g},${g})`;
        ctx.globalAlpha = 0.35 + r2() * 0.5;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    },
    false,
  );
  return { map, bump };
}

function woodTexture() {
  const r = rand(91);
  return canvasTexture(
    1024,
    (ctx, s) => {
      const c = s / 2;
      const grad = ctx.createRadialGradient(c, c, 0, c, c, c);
      grad.addColorStop(0, "#9A6A42");
      grad.addColorStop(1, "#7A4E2D");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 46; i++) {
        const radius = (i / 46) * c * 1.02 + r() * 6;
        ctx.strokeStyle = i % 3 === 0 ? "rgba(70,40,20,0.35)" : "rgba(190,140,95,0.18)";
        ctx.lineWidth = 1 + r() * 3;
        ctx.beginPath();
        for (let a = 0; a <= Math.PI * 2 + 0.05; a += 0.05) {
          const wobble = Math.sin(a * 3 + i) * 2.5 + Math.sin(a * 7 + i * 0.7) * 1.4;
          const x = c + Math.cos(a) * (radius + wobble);
          const y = c + Math.sin(a) * (radius + wobble);
          if (a === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    },
    true,
  );
}

function teardropProfile(): THREE.Vector2[] {
  const pts: THREE.Vector2[] = [];
  const N = 64;
  for (let i = 0; i <= N; i++) {
    const theta = Math.PI - (i / N) * Math.PI;
    let x = Math.sin(theta) * Math.pow(Math.sin(theta / 2), 1.15);
    let y = Math.cos(theta);
    if (y < -0.86) {
      x *= (1 - (-0.86 - y) * 2.2);
      y = -0.86;
    }
    pts.push(new THREE.Vector2(Math.max(0, x) * 0.6, (y + 0.86) * 0.62));
  }
  pts[0].x = 0;
  pts[pts.length - 1].x = 0;
  return pts;
}

function heartSteamCurve(): THREE.CatmullRomCurve3 {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    pts.push(new THREE.Vector3(Math.sin(t * Math.PI * 2.2) * 0.07 * (1 - t * 0.4), t * 0.52, 0));
  }
  const s = 0.021;
  const tip = new THREE.Vector3(0, 0.52 + 17 * s, 0);
  for (let i = 1; i <= 60; i++) {
    const t = Math.PI + (i / 60) * Math.PI * 2;
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    pts.push(new THREE.Vector3(x * s, tip.y + y * s, 0));
  }
  return new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.5);
}

function wispCurve(offset: number): THREE.CatmullRomCurve3 {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    pts.push(new THREE.Vector3(Math.sin(t * Math.PI * 2 + offset) * 0.09, t * 0.9, Math.cos(t * 3 + offset) * 0.03));
  }
  return new THREE.CatmullRomCurve3(pts);
}

export interface CoffeeScene {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  rig: THREE.Group;
  spin: THREE.Group;
  steam: THREE.Group;
  steamMaterials: THREE.MeshBasicMaterial[];
  cupTop: THREE.Object3D;
  dispose: () => void;
}

export function buildCoffeeScene(renderer: THREE.WebGLRenderer): CoffeeScene {
  const scene = new THREE.Scene();
  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(o: T): T => {
    disposables.push(o);
    return o;
  };

  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const envRT = pmrem.fromScene(room, 0.04);
  scene.environment = envRT.texture;
  scene.environmentIntensity = 0.42;
  disposables.push(envRT, pmrem);
  room.traverse((o) => {
    if (o instanceof THREE.Mesh) {
      o.geometry.dispose();
      (Array.isArray(o.material) ? o.material : [o.material]).forEach((m: THREE.Material) => m.dispose());
    }
  });

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 2.7, 7.4);
  camera.lookAt(0, 0.6, 0);

  scene.add(new THREE.HemisphereLight("#FFF1DC", "#7A5C43", 0.9));
  const key = new THREE.DirectionalLight("#FFD6A3", 2.8);
  key.position.set(3.5, 6, 4.5);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.left = -4;
  key.shadow.camera.right = 4;
  key.shadow.camera.top = 4;
  key.shadow.camera.bottom = -4;
  key.shadow.camera.near = 0.5;
  key.shadow.camera.far = 20;
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.02;
  key.shadow.radius = 4;
  scene.add(key);
  const rim = new THREE.DirectionalLight("#FFAA5C", 2.2);
  rim.position.set(-5, 3.5, -4.5);
  scene.add(rim);
  const fill = new THREE.PointLight("#FFE3C2", 6, 14, 2);
  fill.position.set(-2.5, 2.2, 4);
  scene.add(fill);

  const rig = new THREE.Group();
  const spin = new THREE.Group();
  rig.add(spin);
  scene.add(rig);

  const ceramic = track(
    new THREE.MeshPhysicalMaterial({
      color: "#F4E7D5",
      roughness: 0.32,
      clearcoat: 0.7,
      clearcoatRoughness: 0.18,
      sheen: 0.2,
      sheenColor: new THREE.Color("#FFF4E6"),
    }),
  );
  const caramel = track(new THREE.MeshStandardMaterial({ color: "#C87D32", roughness: 0.38, metalness: 0.05 }));
  const coffee = track(
    new THREE.MeshStandardMaterial({ color: "#1C0A03", roughness: 0.3, metalness: 0, envMapIntensity: 0.08 }),
  );
  const crema = track(new THREE.MeshStandardMaterial({ color: "#D6A673", roughness: 0.55 }));

  const coxinhaTex = crumbTextures("#C87D32", "#E9AE62", "#8E4A17", 7);
  track(coxinhaTex.map);
  track(coxinhaTex.bump);
  const coxinhaMat = track(
    new THREE.MeshStandardMaterial({
      color: "#FFFFFF",
      map: coxinhaTex.map,
      bumpMap: coxinhaTex.bump,
      bumpScale: 2.2,
      roughness: 0.82,
    }),
  );
  const breadTex = crumbTextures("#CC8A45", "#E9B877", "#9A5A22", 19);
  track(breadTex.map);
  track(breadTex.bump);
  const breadMat = track(
    new THREE.MeshStandardMaterial({ color: "#FFFFFF", map: breadTex.map, bumpMap: breadTex.bump, bumpScale: 1.1, roughness: 0.78 }),
  );
  const breadEar = track(new THREE.MeshStandardMaterial({ color: "#EBC386", roughness: 0.7, bumpMap: breadTex.bump, bumpScale: 0.6 }));
  const wood = track(woodTexture());
  const woodTop = track(new THREE.MeshStandardMaterial({ map: wood, roughness: 0.62 }));
  const woodSide = track(new THREE.MeshStandardMaterial({ color: "#6B4126", roughness: 0.7 }));
  const bean = track(new THREE.MeshStandardMaterial({ color: "#3E2212", roughness: 0.35 }));

  const mesh = (geo: THREE.BufferGeometry, mat: THREE.Material | THREE.Material[], cast = true, receive = true) => {
    track(geo);
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = cast;
    m.receiveShadow = receive;
    return m;
  };

  const board = mesh(new THREE.CylinderGeometry(2.15, 2.15, 0.16, 128), [woodSide, woodTop, woodSide]);
  board.position.y = -0.08;
  spin.add(board);

  const saucerProfile = [
    [0, 0],
    [0.95, 0],
    [1.08, 0.025],
    [1.28, 0.09],
    [1.42, 0.16],
    [1.46, 0.19],
    [1.42, 0.205],
    [1.22, 0.14],
    [0.66, 0.1],
    [0, 0.1],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  const saucer = mesh(new THREE.LatheGeometry(saucerProfile, 128), ceramic);

  const cupProfile = [
    [0, 0.01],
    [0.4, 0.01],
    [0.45, 0.04],
    [0.5, 0.12],
    [0.6, 0.36],
    [0.69, 0.62],
    [0.75, 0.86],
    [0.775, 0.98],
    [0.77, 1.01],
    [0.745, 1.0],
    [0.725, 0.9],
    [0.665, 0.64],
    [0.56, 0.36],
    [0.43, 0.2],
    [0, 0.17],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  const cup = mesh(new THREE.LatheGeometry(cupProfile, 128), ceramic);

  const coffeeSurface = mesh(new THREE.CircleGeometry(0.7, 96), coffee, false, true);
  coffeeSurface.rotation.x = -Math.PI / 2;
  coffeeSurface.position.y = 0.84;

  const heart = new THREE.Shape();
  heart.moveTo(0, -0.18);
  heart.bezierCurveTo(-0.08, -0.1, -0.26, 0.0, -0.17, 0.12);
  heart.bezierCurveTo(-0.1, 0.2, 0, 0.14, 0, 0.08);
  heart.bezierCurveTo(0, 0.14, 0.1, 0.2, 0.17, 0.12);
  heart.bezierCurveTo(0.26, 0.0, 0.08, -0.1, 0, -0.18);
  const latte = mesh(new THREE.ShapeGeometry(heart, 24), crema, false, false);
  latte.rotation.x = -Math.PI / 2;
  latte.position.set(0, 0.842, 0.02);
  latte.scale.setScalar(1.6);

  const band = mesh(new THREE.TorusGeometry(0.705, 0.014, 12, 128), caramel, false, false);
  band.rotation.x = Math.PI / 2;
  band.position.y = 0.66;

  const handle = mesh(new THREE.TorusGeometry(0.25, 0.058, 20, 64, Math.PI * 1.3), ceramic);
  handle.rotation.z = -Math.PI * 0.65;
  handle.position.set(0.86, 0.56, 0);

  const cupGroup = new THREE.Group();
  cupGroup.add(cup, coffeeSurface, latte, band, handle);
  cupGroup.position.y = 0.1;
  cupGroup.rotation.y = -0.5;

  const cupTop = new THREE.Object3D();
  cupTop.position.set(0, 1.02, 0);
  cupGroup.add(cupTop);

  const saucerGroup = new THREE.Group();
  saucerGroup.add(saucer, cupGroup);
  saucerGroup.position.set(0.35, 0, -0.35);
  spin.add(saucerGroup);

  const coxinha = mesh(new THREE.LatheGeometry(teardropProfile(), 96), coxinhaMat);
  coxinha.scale.set(1.05, 1.15, 1.05);
  coxinha.position.set(-1.25, 0, 0.55);
  coxinha.rotation.set(0.02, 0.4, -0.05);
  spin.add(coxinha);

  const coxinhaSmall = mesh(coxinha.geometry.clone(), coxinhaMat);
  coxinhaSmall.scale.set(0.78, 0.82, 0.78);
  coxinhaSmall.position.set(-1.55, 0, -0.55);
  coxinhaSmall.rotation.set(-0.03, 1.2, 0.08);
  spin.add(coxinhaSmall);

  const bread = mesh(new THREE.SphereGeometry(0.5, 96, 48), breadMat);
  bread.scale.set(1.45, 0.62, 0.8);
  const ear = mesh(new THREE.CapsuleGeometry(0.11, 0.9, 12, 32), breadEar, false, false);
  ear.rotation.z = Math.PI / 2;
  ear.rotation.y = 0.12;
  ear.scale.set(1, 1, 0.55);
  ear.position.set(0, 0.27, 0.03);
  const breadGroup = new THREE.Group();
  breadGroup.add(bread, ear);
  breadGroup.position.set(1.05, 0.3, 1.25);
  breadGroup.rotation.y = -0.7;
  spin.add(breadGroup);

  const beanGeo = track(new THREE.SphereGeometry(0.07, 20, 12));
  const r = rand(5);
  for (let i = 0; i < 9; i++) {
    const b = new THREE.Mesh(beanGeo, bean);
    b.scale.set(1, 0.55, 0.72);
    const a = r() * Math.PI * 2;
    const d = 1.45 + r() * 0.45;
    b.position.set(Math.cos(a) * d * 0.95, 0.035, Math.sin(a) * d * 0.95);
    b.rotation.y = r() * Math.PI;
    b.castShadow = true;
    spin.add(b);
  }

  const catcher = mesh(new THREE.PlaneGeometry(14, 14), track(new THREE.ShadowMaterial({ opacity: 0.16 })), false, true);
  catcher.rotation.x = -Math.PI / 2;
  catcher.position.y = -0.17;
  scene.add(catcher);

  const steam = new THREE.Group();
  const steamMaterials: THREE.MeshBasicMaterial[] = [];
  const makeSteam = (curve: THREE.Curve<THREE.Vector3>, radius: number, opacity: number) => {
    const mat = track(
      new THREE.MeshBasicMaterial({ color: "#FFF8EE", transparent: true, opacity, depthWrite: false }),
    );
    mat.userData.base = opacity;
    steamMaterials.push(mat);
    const m = new THREE.Mesh(track(new THREE.TubeGeometry(curve, 220, radius, 10, false)), mat);
    steam.add(m);
    return m;
  };
  makeSteam(heartSteamCurve(), 0.016, 0.7);
  const w1 = makeSteam(wispCurve(0.6), 0.011, 0.35);
  w1.position.x = -0.2;
  const w2 = makeSteam(wispCurve(2.2), 0.01, 0.28);
  w2.position.x = 0.2;
  scene.add(steam);

  return {
    scene,
    camera,
    rig,
    spin,
    steam,
    steamMaterials,
    cupTop,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
      scene.clear();
    },
  };
}
