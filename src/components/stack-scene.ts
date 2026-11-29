/**
 * 소개 카드의 실시간 3D 장면: "풀스택 단면도".
 *
 * 화면(UI) → 상태(State) → API → 데이터(Data) 네 층을 유리판으로 쌓고,
 * 요청 패킷이 층 사이를 오르내립니다. 마우스를 따라 판이 기울고 가리킨 층이
 * 떠오르며, 스크롤하면 층 간격이 벌어지는 분해도(exploded view)가 됩니다.
 *
 * React와 분리된 순수 three.js 모듈이라 동적 import로만 불러옵니다.
 */
import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  AmbientLight,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  LineBasicMaterial,
  LineLoop,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  NormalBlending,
  PMREMGenerator,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  Points,
  Raycaster,
  SRGBColorSpace,
  Scene,
  ShaderMaterial,
  Shape,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type StackLayer = {
  /** 판 왼쪽 위에 새겨지는 짧은 이름 */
  name: string;
  /** 이름 아래 보조 설명 */
  caption: string;
  /** 판 위에 그릴 무늬 */
  pattern: "ui" | "state" | "api" | "data";
};

export type StackSceneOptions = {
  canvas: HTMLCanvasElement;
  /** 크기·가시성·스크롤 진행도를 재는 기준 요소 */
  container: HTMLElement;
  /** 스크롤 진행도를 잴 요소(소개 카드). 없으면 container */
  scrollTarget?: HTMLElement | null;
  layers: StackLayer[];
  /** 첫 프레임이 그려진 뒤 한 번 호출됩니다. */
  onReady?: () => void;
  /** 프레임이 너무 느리면 호출됩니다. 정적 화면으로 돌아가라는 신호입니다. */
  onSlow?: () => void;
};

const PLATE_W = 3.2;
const PLATE_D = 2.2;
const PLATE_H = 0.07;
const TEX_W = 1024;
const TEX_H = Math.round((TEX_W * PLATE_D) / PLATE_W);

/** 패킷이 지나가는 세로 기둥 위치 (판 기준 x, z) */
const COLUMNS: [number, number][] = [
  [-1.05, -0.45],
  [0.15, -0.62],
  [1.1, 0.05],
  [-0.45, 0.52],
  [0.72, 0.66],
  [-1.25, 0.4],
];
const PACKETS = 30;

type Palette = {
  dark: boolean;
  plate: Color;
  layer: Color[];
  packet: Color[];
};

function readPalette(): Palette {
  const css = getComputedStyle(document.documentElement);
  const v = (name: string, fallback: string) =>
    css.getPropertyValue(name).trim() || fallback;
  // 사용자가 고른 테마가 있으면 그것을, 없으면 기기 설정을 따릅니다.
  const chosen = document.documentElement.getAttribute("data-theme");
  const dark =
    chosen === "dark" ||
    (chosen !== "light" && matchMedia("(prefers-color-scheme: dark)").matches);
  const accent = new Color(v("--accent", "#8f86ff"));
  const aqua = new Color(v("--accent-2", "#45e0cc"));
  const ember = new Color(v("--accent-3", "#ff8f6b"));
  const fg = new Color(v("--fg", "#f2f3f7"));
  return {
    dark,
    plate: new Color(dark ? "#10121b" : "#ffffff"),
    layer: [accent, ember, aqua, fg.clone().lerp(accent, 0.25)],
    packet: [aqua, ember, accent],
  };
}

function roundedRect(w: number, d: number, r: number) {
  const s = new Shape();
  const x = -w / 2;
  const y = -d / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + d - r);
  s.quadraticCurveTo(x + w, y + d, x + w - r, y + d);
  s.lineTo(x + r, y + d);
  s.quadraticCurveTo(x, y + d, x, y + d - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

/* ── 판 위에 새기는 무늬. 흰색으로 그리고 재질 색으로 물들입니다. ── */

function drawPattern(layer: StackLayer, order: number, mono: string) {
  const canvas = document.createElement("canvas");
  canvas.width = TEX_W;
  canvas.height = TEX_H;
  const g = canvas.getContext("2d")!;
  const W = TEX_W;
  const H = TEX_H;
  const line = (a: number) => `rgba(255,255,255,${a})`;

  const rr = (x: number, y: number, w: number, h: number, r: number) => {
    g.beginPath();
    g.roundRect(x, y, w, h, r);
  };

  // 테두리 안쪽 가는 선
  g.strokeStyle = line(0.35);
  g.lineWidth = 3;
  rr(22, 22, W - 44, H - 44, 48);
  g.stroke();

  // 이름표
  g.fillStyle = line(0.95);
  g.font = `600 54px ${mono}`;
  g.fillText(`0${order}`, 70, 118);
  g.font = `700 54px ${mono}`;
  g.fillText(layer.name, 160, 118);
  g.fillStyle = line(0.55);
  g.font = `400 30px ${mono}`;
  g.fillText(layer.caption, 72, 166);

  const area = { x: 70, y: 210, w: W - 140, h: H - 280 };

  switch (layer.pattern) {
    case "ui": {
      // 창 하나: 사이드바, 지표 카드, 막대 그래프
      g.strokeStyle = line(0.6);
      g.lineWidth = 3;
      rr(area.x, area.y, area.w, area.h, 26);
      g.stroke();
      g.fillStyle = line(0.5);
      for (let i = 0; i < 3; i++) {
        g.beginPath();
        g.arc(area.x + 30 + i * 26, area.y + 28, 7, 0, Math.PI * 2);
        g.fill();
      }
      g.fillStyle = line(0.12);
      g.fillRect(area.x + 3, area.y + 56, 170, area.h - 59);
      g.fillStyle = line(0.45);
      for (let i = 0; i < 5; i++)
        g.fillRect(area.x + 28, area.y + 90 + i * 40, 90 - (i % 2) * 30, 12);
      const cx = area.x + 200;
      const cw = (area.w - 230 - 40) / 3;
      for (let i = 0; i < 3; i++) {
        g.fillStyle = line(i === 0 ? 0.32 : 0.16);
        rr(cx + i * (cw + 20), area.y + 80, cw, 90, 16);
        g.fill();
      }
      const bars = [0.35, 0.5, 0.42, 0.7, 0.55, 0.82, 0.62, 0.9, 0.74, 0.95];
      const bw = (area.w - 230) / bars.length;
      bars.forEach((b, i) => {
        const h = b * 150;
        g.fillStyle = line(0.25 + b * 0.55);
        rr(cx + i * bw, area.y + area.h - 30 - h, bw - 14, h, 6);
        g.fill();
      });
      break;
    }
    case "state": {
      // 캐시 칸: 점 격자 사이에 채워진 칸
      const cols = 22;
      const rows = 8;
      const sx = area.w / cols;
      const sy = area.h / rows;
      let seed = 7;
      const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) {
          const x = area.x + c * sx + sx / 2;
          const y = area.y + r * sy + sy / 2;
          const v = rand();
          if (v > 0.78) {
            g.fillStyle = line(0.3 + v * 0.6);
            rr(x - sx * 0.36, y - sy * 0.36, sx * 0.72, sy * 0.72, 6);
            g.fill();
          } else {
            g.fillStyle = line(0.35);
            g.beginPath();
            g.arc(x, y, 3.2, 0, Math.PI * 2);
            g.fill();
          }
        }
      break;
    }
    case "api": {
      // 라우트 그래프
      const nodes: [number, number, string][] = [
        [0.08, 0.2, "GET /orders"],
        [0.08, 0.75, "POST /sync"],
        [0.45, 0.48, "gateway"],
        [0.82, 0.18, "auth"],
        [0.82, 0.5, "orders"],
        [0.82, 0.84, "ws"],
      ];
      const edges = [
        [0, 2],
        [1, 2],
        [2, 3],
        [2, 4],
        [2, 5],
      ];
      const p = (n: number) =>
        [area.x + nodes[n][0] * area.w, area.y + nodes[n][1] * area.h] as const;
      g.strokeStyle = line(0.5);
      g.lineWidth = 4;
      for (const [a, b] of edges) {
        const [x1, y1] = p(a);
        const [x2, y2] = p(b);
        g.beginPath();
        g.moveTo(x1, y1);
        g.bezierCurveTo((x1 + x2) / 2, y1, (x1 + x2) / 2, y2, x2, y2);
        g.stroke();
      }
      g.font = `500 26px ${mono}`;
      nodes.forEach((_, i) => {
        const [x, y] = p(i);
        g.fillStyle = line(i === 2 ? 0.95 : 0.7);
        g.beginPath();
        g.arc(x, y, i === 2 ? 20 : 12, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = line(0.6);
        const label = nodes[i][2];
        const tx = i < 2 ? x + 24 : i === 2 ? x - 50 : x - g.measureText(label).width - 26;
        g.fillText(label, tx, i === 2 ? y + 54 : y - 20);
      });
      break;
    }
    case "data": {
      // 테이블 행과 원통
      const tw = area.w * 0.66;
      g.strokeStyle = line(0.45);
      g.lineWidth = 3;
      rr(area.x, area.y, tw, area.h, 18);
      g.stroke();
      g.fillStyle = line(0.22);
      g.fillRect(area.x + 2, area.y + 2, tw - 4, 52);
      for (let r = 1; r < 7; r++) {
        const y = area.y + 52 + r * ((area.h - 52) / 7);
        g.fillStyle = line(0.18);
        g.fillRect(area.x + 2, y, tw - 4, 2);
      }
      for (let c = 1; c < 4; c++) {
        g.fillRect(area.x + (tw / 4) * c, area.y + 2, 2, area.h - 4);
      }
      const cx = area.x + tw + (area.w - tw) / 2;
      const ew = (area.w - tw) * 0.34;
      for (let i = 0; i < 3; i++) {
        const cy = area.y + 60 + i * 95;
        g.strokeStyle = line(0.7 - i * 0.12);
        g.beginPath();
        g.ellipse(cx, cy, ew, 26, 0, 0, Math.PI * 2);
        g.stroke();
      }
      g.beginPath();
      g.moveTo(cx - ew, area.y + 60);
      g.lineTo(cx - ew, area.y + 250);
      g.moveTo(cx + ew, area.y + 60);
      g.lineTo(cx + ew, area.y + 250);
      g.stroke();
      break;
    }
  }

  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function shadowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, "rgba(0,0,0,1)");
  grad.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  return new CanvasTexture(c);
}

const easeOut = (t: number) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 3);
const damp = (from: number, to: number, lambda: number, dt: number) =>
  from + (to - from) * (1 - Math.exp(-lambda * dt));

export function createStackScene({
  canvas,
  container,
  scrollTarget,
  layers,
  onReady,
  onSlow,
}: StackSceneOptions) {
  const renderer = new WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const envMap = pmrem.fromScene(room, 0.04).texture;
  scene.environment = envMap;
  room.traverse((o) => {
    const m = o as Mesh;
    m.geometry?.dispose();
    const mat = m.material as MeshBasicMaterial | undefined;
    mat?.dispose?.();
  });
  pmrem.dispose();

  const camera = new PerspectiveCamera(28, 1, 0.1, 100);
  const camDir = new Vector3(0, 0.66, 1).normalize();

  scene.add(new AmbientLight(0xffffff, 0.5));
  const key = new DirectionalLight(0xffffff, 1.4);
  key.position.set(-4, 8, 5);
  scene.add(key);
  const cursorLight = new PointLight(0xffffff, 6, 9, 1.6);
  cursorLight.position.set(0, 2.5, 2);
  scene.add(cursorLight);

  const stack = new Group();
  scene.add(stack);

  const mono =
    getComputedStyle(document.body).getPropertyValue("--font-geist-mono").trim() ||
    "ui-monospace, Menlo, monospace";

  /* ── 판 만들기 ─────────────────────────────────────────── */
  const shape = roundedRect(PLATE_W, PLATE_D, 0.24);
  const slabGeo = new ExtrudeGeometry(shape, {
    depth: PLATE_H,
    bevelEnabled: true,
    bevelSize: 0.02,
    bevelThickness: 0.02,
    bevelSegments: 3,
    curveSegments: 12,
  });
  slabGeo.rotateX(-Math.PI / 2);
  const faceGeo = new PlaneGeometry(PLATE_W - 0.02, PLATE_D - 0.02);
  faceGeo.rotateX(-Math.PI / 2);
  const outlinePts = shape.getPoints(16).map((p) => new Vector3(p.x, 0, -p.y));
  const outlineGeo = new BufferGeometry().setFromPoints(outlinePts);

  type Plate = {
    group: Group;
    slab: Mesh<ExtrudeGeometry, MeshPhysicalMaterial>;
    face: Mesh<PlaneGeometry, MeshBasicMaterial>;
    outline: LineLoop<BufferGeometry, LineBasicMaterial>;
    lift: number;
    glow: number;
  };

  const plates: Plate[] = layers.map((layer, i) => {
    const group = new Group();
    const slab = new Mesh(
      slabGeo,
      new MeshPhysicalMaterial({
        transparent: true,
        roughness: 0.22,
        metalness: 0.05,
        clearcoat: 1,
        clearcoatRoughness: 0.15,
        depthWrite: false,
      }),
    );
    slab.renderOrder = i * 3;
    const face = new Mesh(
      faceGeo,
      new MeshBasicMaterial({
        map: drawPattern(layer, layers.length - i, mono),
        transparent: true,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    face.position.y = PLATE_H + 0.025;
    face.renderOrder = i * 3 + 1;
    const outline = new LineLoop(
      outlineGeo,
      new LineBasicMaterial({ transparent: true, toneMapped: false }),
    );
    outline.position.y = PLATE_H + 0.03;
    outline.renderOrder = i * 3 + 2;
    group.add(slab, face, outline);
    stack.add(group);
    return { group, slab, face, outline, lift: 0, glow: 0 };
  });
  // 위에서 내려다보므로 위층 이름이 먼저 보이도록 순서는 아래 → 위
  const top = plates.length - 1;

  const shadow = new Mesh(
    new PlaneGeometry(PLATE_W * 1.35, PLATE_D * 1.5),
    new MeshBasicMaterial({
      map: shadowTexture(),
      transparent: true,
      depthWrite: false,
      color: 0x000000,
    }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.renderOrder = -1;
  stack.add(shadow);

  /* ── 층을 잇는 기둥과 패킷 ──────────────────────────────── */
  const pillarPos = new Float32Array(COLUMNS.length * 6);
  const pillarGeo = new BufferGeometry();
  pillarGeo.setAttribute("position", new BufferAttribute(pillarPos, 3));
  const pillars = new LineSegments(
    pillarGeo,
    new LineBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false }),
  );
  pillars.renderOrder = 100;
  stack.add(pillars);

  const packetPos = new Float32Array(PACKETS * 3);
  const packetColor = new Float32Array(PACKETS * 3);
  const packetSize = new Float32Array(PACKETS);
  const packetAlpha = new Float32Array(PACKETS);
  const packetMeta = Array.from({ length: PACKETS }, (_, i) => ({
    column: i % COLUMNS.length,
    phase: (i * 0.618) % 1,
    speed: 0.09 + ((i * 37) % 11) / 110,
    up: i % 3 !== 0,
    color: i % 3,
  }));
  const packetGeo = new BufferGeometry();
  packetGeo.setAttribute("position", new BufferAttribute(packetPos, 3));
  packetGeo.setAttribute("aColor", new BufferAttribute(packetColor, 3));
  packetGeo.setAttribute("aSize", new BufferAttribute(packetSize, 1));
  packetGeo.setAttribute("aAlpha", new BufferAttribute(packetAlpha, 1));
  const packetMat = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uPixelRatio: { value: renderer.getPixelRatio() } },
    vertexShader: /* glsl */ `
      attribute vec3 aColor;
      attribute float aSize;
      attribute float aAlpha;
      uniform float uPixelRatio;
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = aSize * uPixelRatio * (10.0 / -mv.z);
        vColor = aColor;
        vAlpha = aAlpha;
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float core = smoothstep(0.18, 0.0, d);
        float halo = smoothstep(0.5, 0.0, d);
        float a = (core + halo * halo * 0.6) * vAlpha;
        if (a < 0.01) discard;
        gl_FragColor = vec4(mix(vColor, vec3(1.0), core * 0.6), a);
      }
    `,
  });
  const packets = new Points(packetGeo, packetMat);
  packets.renderOrder = 101;
  stack.add(packets);

  /* ── 색 적용 (테마가 바뀌면 다시) ────────────────────────── */
  let palette = readPalette();
  function applyPalette() {
    palette = readPalette();
    const { dark } = palette;
    plates.forEach((p, i) => {
      const c = palette.layer[i % palette.layer.length];
      p.slab.material.color.copy(palette.plate).lerp(c, dark ? 0.22 : 0.08);
      p.slab.material.envMapIntensity = dark ? 0.35 : 1.0;
      p.face.material.color.copy(c);
      p.face.material.blending = dark ? AdditiveBlending : NormalBlending;
      p.face.material.needsUpdate = true;
      p.outline.material.color.copy(c);
    });
    shadow.material.opacity = dark ? 0.55 : 0.16;
    pillars.material.color.copy(dark ? new Color(0xffffff) : new Color(0x1c1f33));
    packetMat.blending = dark ? AdditiveBlending : NormalBlending;
    packetMat.needsUpdate = true;
    packetMeta.forEach((m, i) => {
      const c = palette.packet[m.color];
      packetColor.set([c.r, c.g, c.b], i * 3);
    });
    packetGeo.attributes.aColor.needsUpdate = true;
    key.intensity = dark ? 1.4 : 2.2;
  }
  applyPalette();
  const schemeQuery = matchMedia("(prefers-color-scheme: dark)");
  schemeQuery.addEventListener("change", applyPalette);
  // 전환 버튼으로 테마가 바뀌면 장면을 다시 만들지 않고 색만 바꿉니다.
  const themeObserver = new MutationObserver(applyPalette);
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  /* ── 입력: 포인터, 스크롤, 크기 ─────────────────────────── */
  const pointer = new Vector2(0, 0); // -1..1, 캔버스 기준
  const pointerTarget = new Vector2(0.15, -0.1);
  let pointerInside = false;
  const raycaster = new Raycaster();
  let rect = container.getBoundingClientRect();

  function onPointerMove(e: PointerEvent) {
    if (e.pointerType === "touch") return;
    const r = canvas.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 2 - 1;
    const y = -(((e.clientY - r.top) / r.height) * 2 - 1);
    pointerInside = Math.abs(x) <= 1 && Math.abs(y) <= 1;
    pointerTarget.set(Math.max(-1.6, Math.min(1.6, x)), Math.max(-1.6, Math.min(1.6, y)));
  }
  window.addEventListener("pointermove", onPointerMove, { passive: true });

  function fit() {
    rect = container.getBoundingClientRect();
    const w = Math.max(1, rect.width);
    const h = Math.max(1, rect.height);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const halfV = Math.tan((camera.fov * Math.PI) / 360);
    const needH = 1.95 / halfV;
    const needW = 2.3 / (halfV * camera.aspect);
    camera.position.copy(camDir).multiplyScalar(Math.max(needH, needW));
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    packetMat.uniforms.uPixelRatio.value = renderer.getPixelRatio() * (h / 500);
  }
  const ro = new ResizeObserver(fit);
  ro.observe(container);
  fit();

  /* ── 렌더 루프: 화면 밖이거나 탭이 숨으면 멈춤 ─────────────── */
  let inView = true;
  let raf = 0;
  let last = 0;
  let elapsed = 0;
  let ready = false;
  let slowFrames = 0;
  let sampled = 0;

  const hoverTargets = plates.map((p) => p.slab);
  const layerY = new Float32Array(plates.length);

  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const dt = last ? Math.min((now - last) / 1000, 0.1) : 1 / 60;
    last = now;
    elapsed += dt;

    // 느린 기기 감지: 등장 이후 120프레임 중 절반 이상이 45ms를 넘으면 포기
    if (elapsed > 1.5 && sampled < 120) {
      sampled++;
      if (dt > 0.045) slowFrames++;
      if (sampled === 120 && slowFrames > 60) onSlow?.();
    }

    pointer.x = damp(pointer.x, pointerTarget.x, 4, dt);
    pointer.y = damp(pointer.y, pointerTarget.y, 4, dt);

    // 스크롤 진행도: 소개 카드가 화면 위로 빠져나가는 정도
    const sr = (scrollTarget ?? container).getBoundingClientRect();
    const progress = Math.min(Math.max(-sr.top / Math.max(sr.height * 0.75, 1), 0), 1);
    const explode = 0.1 + easeOut(progress) * 0.85 + Math.sin(elapsed * 0.7) * 0.03;
    const gap = 0.5 + explode * 0.6;

    // 가리킨 층 찾기
    let hovered = -1;
    if (pointerInside) {
      raycaster.setFromCamera(pointerTarget, camera);
      const hit = raycaster.intersectObjects(hoverTargets, false)[0];
      if (hit) hovered = hoverTargets.indexOf(hit.object as (typeof hoverTargets)[number]);
    }

    plates.forEach((p, i) => {
      p.lift = damp(p.lift, hovered === i ? 0.22 : 0, 8, dt);
      p.glow = damp(p.glow, hovered === i ? 1 : 0, 8, dt);
      const intro = easeOut((elapsed - 0.15 - i * 0.14) / 1.1);
      const y = (i - top / 2) * gap + p.lift + (1 - intro) * 2.2;
      layerY[i] = y;
      p.group.position.y = y + Math.sin(elapsed * 0.9 + i * 0.8) * 0.025;
      const base = palette.dark ? 0.55 : 0.62;
      p.slab.material.opacity = (base + p.glow * 0.15) * intro;
      p.face.material.opacity = (palette.dark ? 0.75 : 0.85) * intro * (0.8 + p.glow * 0.2) +
        (hovered >= 0 && hovered !== i ? -0.25 * intro : 0);
      p.outline.material.opacity = (0.55 + p.glow * 0.45) * intro;
    });
    shadow.position.y = layerY[0] - 0.45;

    // 기둥: 맨 아래 판에서 맨 위 판까지
    COLUMNS.forEach(([x, z], c) => {
      pillarPos.set([x, layerY[0] + PLATE_H, z, x, layerY[top] + PLATE_H, z], c * 6);
    });
    pillarGeo.attributes.position.needsUpdate = true;
    const introAll = easeOut((elapsed - 0.8) / 1);
    pillars.material.opacity = (palette.dark ? 0.16 : 0.18) * introAll;

    // 패킷: 기둥을 따라 오르내리고, 판을 지날 때 밝아짐
    const speedBoost = hovered >= 0 ? 1.8 : 1;
    packetMeta.forEach((m, i) => {
      m.phase = (m.phase + dt * m.speed * speedBoost) % 1;
      const t = m.up ? m.phase : 1 - m.phase;
      const y = layerY[0] + (layerY[top] - layerY[0]) * t + PLATE_H + 0.05;
      const [x, z] = COLUMNS[m.column];
      packetPos.set([x, y, z], i * 3);
      let near = 1;
      for (let l = 0; l <= top; l++) near = Math.min(near, Math.abs(y - layerY[l] - PLATE_H));
      const pulse = Math.max(0, 1 - near / 0.18);
      packetSize[i] = 6 + pulse * 8;
      const fade = Math.min(t / 0.08, (1 - t) / 0.08, 1);
      packetAlpha[i] = (0.55 + pulse * 0.45) * fade * introAll;
    });
    packetGeo.attributes.position.needsUpdate = true;
    packetGeo.attributes.aSize.needsUpdate = true;
    packetGeo.attributes.aAlpha.needsUpdate = true;

    // 전체 기울기: 포인터를 따라, 스크롤하면 더 돌아감
    stack.rotation.y = -0.62 + pointer.x * 0.32 + progress * 0.55;
    stack.rotation.x = -pointer.y * 0.1 + progress * 0.12;
    stack.rotation.z = pointer.x * -0.03;

    cursorLight.position.set(pointer.x * 3, 2.2 + pointer.y * 1.2, 2.2);
    cursorLight.color.copy(palette.layer[hovered >= 0 ? hovered : 0]);
    cursorLight.intensity = damp(cursorLight.intensity, pointerInside ? 9 : 4, 3, dt);

    renderer.render(scene, camera);
    if (!ready) {
      ready = true;
      onReady?.();
    }
  }

  function sync() {
    const run = inView && document.visibilityState === "visible";
    if (run && !raf) {
      last = 0;
      raf = requestAnimationFrame(frame);
    } else if (!run && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  }

  const io = new IntersectionObserver(
    ([entry]) => {
      inView = entry.isIntersecting;
      sync();
    },
    { rootMargin: "60px" },
  );
  io.observe(container);
  document.addEventListener("visibilitychange", sync);
  sync();

  return {
    /** 지금 렌더 루프가 돌고 있는지 (확인용) */
    get running() {
      return raf !== 0;
    },
    dispose() {
      cancelAnimationFrame(raf);
      raf = 0;
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pointermove", onPointerMove);
      schemeQuery.removeEventListener("change", applyPalette);
      themeObserver.disconnect();
      scene.traverse((o) => {
        const m = o as Mesh;
        m.geometry?.dispose();
        const mats = (Array.isArray(m.material) ? m.material : [m.material]) as (
          | MeshBasicMaterial
          | undefined
        )[];
        mats.forEach((mat) => {
          mat?.map?.dispose();
          mat?.dispose?.();
        });
      });
      envMap.dispose();
      renderer.dispose();
    },
  };
}

export type StackSceneHandle = ReturnType<typeof createStackScene>;
