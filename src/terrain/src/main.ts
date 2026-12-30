// Omega Terreno: a demo of the engine's terrain. A 3 × 3 terrain of chunks,
// painted by its height and slope rules; sculpt and paint it with a finger or
// the mouse, undo, bake the rules into the painting, generate a new relief.
import RAPIER from '@dimforge/rapier3d-compat';
import { mat4, vec2, vec3, vec4 } from 'gl-matrix';
import {
  BrushSettings, Camera, CanvasViewport, CaveDraft, CaveDrafts, CaveDraftSpace, ColliderBehaviour, Color,
  DefaultResourceLoader, DependencyManager, DirectionalLight, Engine, GrassKind, GrassTiles, Heightmap,
  Heightmaps, Light, LitMaterial, LitShader, Mesh, MeshData, MeshRendererBehaviour, PhysicsWorld, PointLight,
  RapierBackend, RenderLayer, RenderPipelineSettings, RenderQuality, Resources, RigidBodyBehaviour, Scene,
  SceneEntity, SculptTool, SpherePrimitive, StampShape, TerrainBehaviour, TerrainCave, TerrainGrassBehaviour,
  TerrainMaterial, TerrainRelief, TerrainVegetationBehaviour, ToneMapping,
} from 'omega-game-engine';
import type { Background } from 'omega-game-engine';
import { Area, GenSettings, GEN_DEFAULT, preview, PRESETS, SLIDERS } from './generator';
import { GRASSES } from './grass-presets';
import { fromBase64, packWorld, SavedWorld, toBase64, unpackWorld } from './save';

const $ = (id: string) => document.getElementById(id)!;

// ---- Diagnostics: errors on screen (phones have no console), with the GPU's name ----
const problems: string[] = [];
function report(text: string): void {
  problems.push(text);
  const el = document.getElementById('diag');
  if (!el) return;
  el.style.display = 'block';
  el.textContent = problems.slice(-12).join('\n\n');
}
for (const level of ['error', 'warn'] as const) {
  const orig = console[level].bind(console);
  console[level] = (...args: unknown[]) => {
    orig(...args);
    const text = args.map((a) => (a instanceof Error ? a.message : typeof a === 'string' ? a : (() => { try { return JSON.stringify(a); } catch { return String(a); } })())).join(' ');
    if (level === 'error' || /shader|webgl|program/i.test(text)) report(`[${level}] ${text.slice(0, 1200)}`);
  };
}
window.addEventListener('error', (e) => report(`[erro] ${e.message}`));
window.addEventListener('unhandledrejection', (e) => report(`[erro] ${String((e as PromiseRejectionEvent).reason)}`));
const canvas = $('view') as HTMLCanvasElement;
const params = new URLSearchParams(location.search);

const gl = canvas.getContext('webgl2', { antialias: true, alpha: false })!;
new DependencyManager().registerDependencies();
Resources.setLoader(new DefaultResourceLoader(async (uri) => uri));
Resources.for(gl);
const SKY = [0.6, 0.75, 0.9];
/** What shows where nothing is drawn. */
const BACKGROUND: Background = [SKY[0], SKY[1], SKY[2], 1];

const camera = new Camera();
camera.fieldOfView = 55;
camera.nearPlane = 0.3;
camera.farPlane = 2500;
camera.initialize();
Camera.setMainCamera(camera);

function resize(): void {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(1, Math.round(canvas.clientWidth * dpr)), h = Math.max(1, Math.round(canvas.clientHeight * dpr));
  if (canvas.width === w && canvas.height === h) return;
  canvas.width = w; canvas.height = h;
  gl.viewport(0, 0, w, h);
  CanvasViewport.rendererWidth = w;
  CanvasViewport.rendererHeight = h;
  camera.aspectRatio = w / h;
  camera.updateProjectionMatrix();
}

// ---- Orbit camera ----
const HOME = { yaw: 0.8, pitch: 0.42, distance: 340 };
const orbit = { ...HOME, target: vec3.fromValues(0, 0, 0) };
const MIN_DISTANCE = 10, MAX_DISTANCE = 900;
/** Where the terrain entity sits: the 3 × 3 chunks centred on the origin. */
const TERRAIN_ORIGIN = [-192, -192];
/** Where the camera glides to (Centrar, a double tap); any hand on the camera stops it. */
let glide: { x: number; z: number; yaw?: number; pitch?: number; distance?: number } | null = null;
const eye = vec3.create();
const view = mat4.create();
function placeCamera(): void {
  if (walking) { placeWalker(); return; }
  const { yaw, pitch, distance, target } = orbit;
  vec3.set(eye,
    target[0] + Math.cos(pitch) * Math.sin(yaw) * distance,
    target[1] + Math.sin(pitch) * distance,
    target[2] + Math.cos(pitch) * Math.cos(yaw) * distance);
  // Keep the eye above the ground (where it would be over a cave's mouth).
  const ground = terrain?.heightAt(eye[0], eye[2], true);
  if (ground !== undefined && eye[1] < ground + 3) eye[1] = ground + 3;
  camera.transform.setLocalPosition(eye[0], eye[1], eye[2]);
  camera.transform.lookAt(target);
  mat4.lookAt(view, eye, target, [0, 1, 0]);
}

/** The world ray under a canvas point (CSS pixels). */
function rayAt(px: number, py: number): { origin: vec3; dir: vec3 } {
  const r = canvas.getBoundingClientRect();
  const x = ((px - r.left) / r.width) * 2 - 1, y = 1 - ((py - r.top) / r.height) * 2;
  const inv = mat4.invert(mat4.create(), mat4.multiply(mat4.create(), camera.projectionMatrix, view))!;
  const far = vec4.transformMat4(vec4.create(), [x, y, 1, 1], inv);
  const to = vec3.fromValues(far[0] / far[3], far[1] / far[3], far[2] / far[3]);
  return { origin: vec3.clone(eye), dir: vec3.normalize(vec3.create(), vec3.sub(vec3.create(), to, eye)) };
}

/** Where the ray under a canvas point meets the level plane at height y (none towards the horizon). */
function planeAt(px: number, py: number, y: number): vec3 | undefined {
  const { origin, dir } = rayAt(px, py);
  if (dir[1] > -0.02) return undefined;
  const t = (y - origin[1]) / dir[1];
  return t > 0 ? vec3.scaleAndAdd(vec3.create(), origin, dir, t) : undefined;
}

/** Moves the camera so the ground that was under one canvas point is under another (grab and drag). */
function panBy(fromX: number, fromY: number, toX: number, toY: number): void {
  const y = orbit.target[1];
  const a = planeAt(fromX, fromY, y), b = planeAt(toX, toY, y);
  if (!a || !b) return;
  const dx = a[0] - b[0], dz = a[2] - b[2];
  // Near the horizon a pixel is a long way: no more than the distance in one step.
  const len = Math.hypot(dx, dz), k = len > orbit.distance ? orbit.distance / len : 1;
  orbit.target[0] += dx * k;
  orbit.target[2] += dz * k;
  keepInside();
  placeCamera();
}

/** Comes closer (factor < 1) or goes away, keeping the ground under a canvas point where it is. */
function zoomAt(px: number, py: number, factor: number): void {
  const next = clamp(orbit.distance * factor, MIN_DISTANCE, MAX_DISTANCE);
  const f = next / orbit.distance;
  const p = brushAt(px, py) ?? planeAt(px, py, orbit.target[1]);
  if (p) {
    orbit.target[0] += (p[0] - orbit.target[0]) * (1 - f);
    orbit.target[2] += (p[2] - orbit.target[2]) * (1 - f);
  }
  orbit.distance = next;
  keepInside();
  placeCamera();
}

/** Keeps the camera's target over the terrain. */
function keepInside(): void {
  const size = terrain.grid.settings.size;
  let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
  for (const c of terrain.grid.all()) {
    x0 = Math.min(x0, c.originX); x1 = Math.max(x1, c.originX + size);
    z0 = Math.min(z0, c.originZ); z1 = Math.max(z1, c.originZ + size);
  }
  if (x0 > x1) return;
  orbit.target[0] = clamp(orbit.target[0], x0 + TERRAIN_ORIGIN[0], x1 + TERRAIN_ORIGIN[0]);
  orbit.target[2] = clamp(orbit.target[2], z0 + TERRAIN_ORIGIN[1], z1 + TERRAIN_ORIGIN[1]);
}

/** The camera on its way to `glide`. */
function glideOn(dt: number): void {
  if (!glide) return;
  const k = Math.min(1, dt * 5);
  const t = orbit.target;
  t[0] += (glide.x - t[0]) * k;
  t[2] += (glide.z - t[2]) * k;
  let done = Math.hypot(glide.x - t[0], glide.z - t[2]) < 0.05;
  if (glide.distance !== undefined) { orbit.distance += (glide.distance - orbit.distance) * k; done &&= Math.abs(glide.distance - orbit.distance) < 0.05; }
  if (glide.pitch !== undefined) { orbit.pitch += (glide.pitch - orbit.pitch) * k; done &&= Math.abs(glide.pitch - orbit.pitch) < 0.001; }
  if (glide.yaw !== undefined) {
    const d = Math.atan2(Math.sin(glide.yaw - orbit.yaw), Math.cos(glide.yaw - orbit.yaw));
    orbit.yaw += d * k;
    done &&= Math.abs(d) < 0.001;
  }
  if (done) glide = null;
}

/** Glides to the ground under a canvas point. */
function focusAt(px: number, py: number): void {
  const p = brushAt(px, py);
  if (p) glide = { x: p[0], z: p[2] };
}

// ---- Keys: WASD or the arrows move, Q and E turn ----
const keys = new Set<string>();
const MOVE_KEYS = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyQ', 'KeyE', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];
function moveByKeys(dt: number): void {
  const on = (...codes: string[]) => (codes.some((c) => keys.has(c)) ? 1 : 0);
  const f = on('KeyW', 'ArrowUp') - on('KeyS', 'ArrowDown');
  const r = on('KeyD', 'ArrowRight') - on('KeyA', 'ArrowLeft');
  const turn = on('KeyQ') - on('KeyE');
  if (!f && !r && !turn) return;
  glide = null;
  const s = Math.sin(orbit.yaw), c = Math.cos(orbit.yaw);
  const speed = (walking ? (running ? RUN : WALK) : orbit.distance * 0.9) * dt;
  orbit.target[0] += (-s * f + c * r) * speed;
  orbit.target[2] += (-c * f - s * r) * speed;
  orbit.yaw += turn * 1.4 * dt;
  keepInside();
}

let scene: Scene, engine: Engine, terrain: TerrainBehaviour, world: PhysicsWorld;
/** The relief the terrain was generated from (new chunks carry it on), the box it was made for, and its image if it came from one. */
let gen: GenSettings = { ...GEN_DEFAULT, seed: Number(params.get('seed') ?? GEN_DEFAULT.seed) };
let genArea: Area = { x0: 0, z0: 0, x1: 384, z1: 384 };
let genImage: Heightmap | null = null;

function makeRelief(): void {
  genArea = Heightmaps.areaOf(terrain.grid);
  TerrainRelief.generateFrom(terrain.grid, reliefAt());
  terrain.history.clear();
}

/** The relief's height at a terrain-space point: what a new chunk starts from. */
function reliefAt(): (x: number, z: number) => number {
  return TerrainRelief.heightField(gen, genArea, genImage);
}

async function start(): Promise<void> {
  scene = new Scene();
  scene.name = 'Terreno';
  scene.sceneFog.enabled = true;
  scene.sceneFog.fogType = 1;
  scene.sceneFog.density = 0.00035;
  scene.sceneFog.color = new Color(SKY[0], SKY[1], SKY[2], 1);
  scene.setGlRenderingContext(gl);

  const ambient = new Light('Ambient');
  ambient.color = new Color(0.4, 0.46, 0.56, 1);
  scene.addEntity(ambient);
  const sun = new DirectionalLight('Sun');
  sun.color = new Color(1, 0.94, 0.84, 1.25);
  sun.transform.rotate(42, -35, 0);
  sun.castShadows = true;
  scene.addEntity(sun);
  // The lantern you carry on foot, lit in caves.
  lantern = new PointLight('Lantern');
  lantern.color = new Color(1, 0.82, 0.55, 0);
  lantern.range = 24;
  lantern.attenuation.constant = 1;
  lantern.attenuation.linear = 0.07;
  lantern.attenuation.quadratic = 0.015;
  scene.addEntity(lantern);

  const q = params.get('quality');
  const named: Record<string, RenderQuality> = { low: RenderQuality.Low, medium: RenderQuality.Medium, high: RenderQuality.High };
  const quality = q && q in named ? named[q] : RenderPipelineSettings.suggestedQuality(gl);

  const entity = new SceneEntity('Terrain');
  entity.transform.setLocalPosition(TERRAIN_ORIGIN[0], 0, TERRAIN_ORIGIN[1]);
  terrain = new TerrainBehaviour(gl);
  const m = terrain.material;
  m.layers[1].slope = [22, 90];
  m.layers[2].slope = [33, 90];
  m.layers[3].height = [38, 1000];
  if (quality === RenderQuality.Low) {
    m.triplanar = false;
    m.textureSize = 256;
    terrain.lodBias = 0.6;
  }
  m.changed(true);
  for (let z = 0; z < 3; z++) for (let x = 0; x < 3; x++) terrain.grid.add(x, z);
  makeRelief();
  entity.addBehaviour(terrain);
  vegetation = new TerrainVegetationBehaviour(gl);
  entity.addBehaviour(vegetation);
  grass = new TerrainGrassBehaviour(gl);
  // Phones and slow GPUs: less grass, nearer.
  if (quality === RenderQuality.Low) { grass.radius = 40; GRASS_FULL = 3; }
  entity.addBehaviour(grass);
  scene.addEntity(entity);

  world = new PhysicsWorld(await RapierBackend.load(RAPIER), { fixedTimeStep: 1 / 60, maxSubSteps: 4 });
  scene.addBehaviour(world);
  terrain.refreshColliders(true);

  engine = new Engine();
  engine.initialize(canvas);
  engine.loadScene(scene);
  const settings = scene.renderPipeline.settings;
  settings.toneMapping = ToneMapping.ACES;
  settings.applyQuality(quality);
  scene.isRunning = true;
  makeWater();
  buildLayers();
  buildStamps();
  if (!params.has('seed')) await loadLocal();
  saved = signature();
  (window as any).terrainDemo = { scene, terrain, orbit, camera, brushAt, dropBalls, balls, brush, get vegetation() { return vegetation; }, setTool, setWalking, setWater, growAt, worldNow, loadWorld, water, openGen, closeGen, openHeightImage, get gen() { return gen; }, get walking() { return walking; }, get walker() { return { feet, inCave, underground, lantern: lantern.color.a }; }, get tunneling() { return tunneling; }, get caveDraft() { return caveDraft; }, toScreen: (p: number[]) => toScreen(p), get waterEntity() { return waterEntity; } };
  requestAnimationFrame(frame);
  setTimeout(checkTerrain, 4000);
}

/** After a few seconds: is every chunk's shader compiled and drawn? If not, say why on screen. */
function checkTerrain(): void {
  const dbg = gl.getExtension('WEBGL_debug_renderer_info');
  const gpu = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
  const renderers = terrain.grid.all().map((c) => terrain.rendererOf(c.cx, c.cz));
  const ready = renderers.filter((r) => r?.shader?.initialized && r.shader.shaderProgram).length;
  const glError = gl.getError();
  const linked = renderers[0]?.shader?.shaderProgram ? gl.getProgramParameter(renderers[0].shader.shaderProgram, gl.LINK_STATUS) : false;
  const line = `GPU: ${gpu}\nblocos: ${renderers.length}, shaders prontos: ${ready}, ligado: ${linked}, gl.getError: ${glError}`;
  (window as any).terrainDemo.diagnostics = line;
  // gl.getError alone does not open the panel: the engine's lit meshes (the
  // balls, the water) leave an INVALID_OPERATION on some drivers, drift too.
  if (ready < renderers.length || !linked || params.has('debug')) report(line);
}

// ---- Balls: Rapier bodies rolling on the chunks' heightfields ----
const balls: SceneEntity[] = [];
const ballColors = [[1, 0.35, 0.2], [0.2, 0.75, 1], [1, 0.82, 0.2], [0.85, 0.35, 1], [0.4, 1, 0.45]];
const ballMesh = new SpherePrimitive(0.5, 24, 16);

function dropBalls(): void {
  for (let k = 0; k < 5; k++) {
    if (balls.length >= 30) scene.removeEntity(balls.shift()!);
    const e = new SceneEntity('Ball');
    const x = orbit.target[0] + (Math.random() - 0.5) * 30, z = orbit.target[2] + (Math.random() - 0.5) * 30;
    const h = terrain.heightAt(x, z, true) ?? orbit.target[1];
    e.transform.setLocalPosition(x, h + 25 + k * 4, z);
    e.transform.setLocalScale(2, 2, 2);
    const m = new LitMaterial();
    const c = ballColors[k % ballColors.length];
    m.color = new Color(c[0], c[1], c[2], 1);
    m.specularStrength = 0.6;
    m.roughness = 0.3;
    const r = new MeshRendererBehaviour(gl);
    r.mesh = new Mesh();
    r.mesh.meshData = ballMesh;
    r.shader = new LitShader(gl, m);
    e.addBehaviour(r);
    const body = new RigidBodyBehaviour();
    body.ccd = true;
    e.addBehaviour(body);
    const col = new ColliderBehaviour({ type: 'sphere', radius: 0.5 });
    col.restitution = 0.3;
    col.friction = 0.6;
    col.density = 2;
    e.addBehaviour(col);
    scene.addEntity(e);
    balls.push(e);
  }
}

// ---- Tools ----
type Tool = 'view' | SculptTool | 'ramp' | 'terrace' | 'stamp' | 'erode' | 'pit' | 'grow' | 'paint' | 'erase';
let tool: Tool = 'view';
let layer = 0;
let stampShape: StampShape = 'hill';
/** What the cave tool does: a level tunnel into a slope, a pit straight down, or fill the cave tapped. */
let caveMode: 'create' | 'edit' | 'tunnel' | 'pit' | 'fill' = 'create';
/** The cave being drawn in the editor (Criar, Editar), dug on Aplicar. */
let caveDraft: CaveDraft = CaveDrafts.empty(0.7);
/** The draft node being dragged, if any. */
let nodeDrag: number | null = null;
/** How deep a pit goes (m). */
let pitDepth = 12;
/** How far a tunnel goes down from its mouth to its end (m; negative goes up). */
let tunnelDrop = 4;
/** How rough cave walls are (0 to 1). */
let caveRough = 0.7;
/** The tunnel being drawn: from its mouth (or the end it carries on) to the finger. */
let tunneling: { from: vec3; to: vec3; extend?: { cave: TerrainCave; node: number } } | null = null;
/** The widest pit (m): wider ones would take long to make. */
const MAX_PIT = 20;
/** The terrace brush's step (m). */
let step = 6;
/** The most chunks the terrain grows to. */
const MAX_CHUNKS = 25;
const STAMPS: { shape: StampShape; name: string }[] = [
  { shape: 'hill', name: 'Monte' }, { shape: 'crater', name: 'Cratera' }, { shape: 'plateau', name: 'Planalto' }, { shape: 'volcano', name: 'Vulcão' },
];
const HINTS: Record<Tool, string> = {
  view: 'Arrasta para rodar · Shift+arrastar ou dois dedos movem · toque duplo centra',
  raise: 'Arrasta no terreno · dois dedos movem a câmara',
  lower: 'Arrasta no terreno · dois dedos movem a câmara',
  smooth: 'Arrasta no terreno · dois dedos movem a câmara',
  flatten: 'Aplana à altura onde começas · dois dedos movem a câmara',
  noise: 'Arrasta no terreno · dois dedos movem a câmara',
  ramp: 'Arrasta de um ponto a outro: uma rampa reta entre as duas alturas · Tamanho é a largura',
  terrace: 'Arrasta para fazer socalcos · Degrau é a altura de cada um',
  stamp: 'Escolhe a forma e toca no terreno · Tamanho é a largura, Força a altura',
  erode: 'Arrasta: a chuva escava ravinas e enche as covas',
  pit: 'Criar: toca onde fica a entrada e depois onde segue, ajusta no painel e Aplica · Editar: toca numa gruta · Túnel: arrasta · Poço: toca',
  grow: 'Toca num + para juntar um bloco ao terreno (não se anula)',
  paint: 'Escolhe a camada e pinta · dois dedos movem a câmara',
  erase: 'Arrasta para voltar às regras · dois dedos movem a câmara',
};
const brush: BrushSettings = { radius: 14, strength: 0.5, hardness: 0.35 };

function setTool(t: Tool): void {
  tool = t;
  document.querySelectorAll<HTMLButtonElement>('#tools button').forEach((b) => b.classList.toggle('on', b.dataset.tool === t));
  $('layers').style.display = t === 'paint' ? 'flex' : 'none';
  $('stamps').style.display = t === 'stamp' ? 'flex' : 'none';
  $('holeModes').style.display = t === 'pit' ? 'flex' : 'none';
  showCaveOptions();
  $('stepBox').style.display = t === 'terrace' ? 'flex' : 'none';
  hint(HINTS[t]);
  settleGen();
  if (t === 'view' || t === 'grow') terrain?.showBrush(null);
  cancelRamp();
}

let hintTimer = 0;
function hint(text: string): void {
  const el = $('hint');
  el.textContent = text;
  el.style.opacity = '1';
  clearTimeout(hintTimer);
  hintTimer = window.setTimeout(() => (el.style.opacity = '0'), 3500);
}

function buildLayers(): void {
  const box = $('layers');
  box.innerHTML = '';
  terrain.material.layers.forEach((l, i) => {
    const b = document.createElement('button');
    b.className = 'layer' + (i === layer ? ' on' : '');
    b.title = l.name;
    const t = TerrainMaterial.groundTexture(l.ground, 64);
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    c.getContext('2d')!.putImageData(new ImageData(new Uint8ClampedArray(t.albedo.map((v, k) => (k % 4 === 3 ? 255 : v))), 64, 64), 0, 0);
    b.style.backgroundImage = `url(${c.toDataURL()})`;
    b.onclick = () => { layer = i; buildLayers(); hint(`A pintar: ${l.name}`); };
    box.appendChild(b);
  });
}

function buildStamps(): void {
  const box = $('stamps');
  box.innerHTML = '';
  for (const { shape, name } of STAMPS) {
    const b = document.createElement('button');
    b.textContent = name;
    b.className = shape === stampShape ? 'on' : '';
    b.onclick = () => { stampShape = shape; buildStamps(); };
    box.appendChild(b);
  }
}

document.querySelectorAll<HTMLButtonElement>('#tools button').forEach((b) => (b.onclick = () => setTool(b.dataset.tool as Tool)));
function showCaveOptions(): void {
  $('depthBox').style.display = tool === 'pit' && caveMode === 'pit' ? 'flex' : 'none';
  $('dropBox').style.display = tool === 'pit' && caveMode === 'tunnel' ? 'flex' : 'none';
  $('roughBox').style.display = tool === 'pit' && (caveMode === 'tunnel' || caveMode === 'pit') ? 'flex' : 'none';
  // The brush's sliders only where they do something: Tamanho for Túnel and Poço, Força and Dureza not for caves.
  $('radius').parentElement!.style.display = tool === 'pit' && caveMode !== 'tunnel' && caveMode !== 'pit' ? 'none' : '';
  for (const id of ['strength', 'hardness']) $(id).parentElement!.style.display = tool === 'pit' ? 'none' : '';
  $('caveEd').classList.toggle('open', caveEditing() && (caveMode === 'create' || !!caveDraft.editing));
  refreshCavePanel();
}

// ---- The cave editor ----
/** The draft's space: the ground (through holes), and world ↔ terrain. */
const caveSpace: CaveDraftSpace = {
  ground: (x, z) => terrain.heightAt(x, z, true) ?? 0,
  toLocal: (x, y, z) => { const l = terrain.toLocal(vec3.fromValues(x, y, z)); return [l[0], l[1], l[2]]; },
  toWorld: (x, y, z) => { const w = vec3.transformMat4(vec3.create(), vec3.fromValues(x, y, z), terrain.transform.modelMatrix); return [w[0], w[1], w[2]]; },
};
const KIND_COLORS: Record<string, string> = { entrance: '#3ee08f', tunnel: '#ffaa3c', chamber: '#c77dff' };

function caveEditing(): boolean {
  return tool === 'pit' && (caveMode === 'create' || caveMode === 'edit');
}

function refreshCavePanel(): void {
  const n = caveDraft.nodes[caveDraft.selected];
  $('ceTitle').textContent = `${caveDraft.editing ? 'a editar' : 'nova'} · ${caveDraft.nodes.length} nó${caveDraft.nodes.length === 1 ? '' : 's'}`;
  $('ceHelp').textContent = !caveDraft.nodes.length
    ? 'Toca no chão onde fica a entrada.'
    : 'Toca no chão para juntar um nó ao escolhido · arrasta um nó para o mover · toca num nó cinzento de outra gruta para as ligar.';
  $('ceNode').style.display = n ? 'flex' : 'none';
  ($('ceApply') as HTMLButtonElement).disabled = !caveDraft.nodes.length;
  const rough = $('ceRough') as HTMLInputElement;
  rough.value = String(Math.round(caveDraft.rough * 100));
  $('ceRoughOut').textContent = `${rough.value}%`;
  if (!n) return;
  $('ceWhich').textContent = `Nó ${caveDraft.selected + 1}`;
  document.querySelectorAll<HTMLButtonElement>('#ceKinds button').forEach((b) => b.classList.toggle('main', b.dataset.kind === n.kind));
  const radius = $('ceRadius') as HTMLInputElement, depth = $('ceDepth') as HTMLInputElement;
  radius.value = String(n.r);
  $('ceRadiusOut').textContent = `${n.r} m`;
  depth.value = String(n.depth);
  depth.disabled = n.kind === 'entrance';
  $('ceDepthOut').textContent = n.kind === 'entrance' ? 'à superfície' : `${n.depth} m`;
  $('ceDepthOut').title = CaveDrafts.roofOpens(n) ? 'O teto abre à superfície' : '';
  ($('ceDepthOut') as HTMLElement).style.color = CaveDrafts.roofOpens(n) ? '#ffaa3c' : '';
  const links = caveDraft.links.filter((l) => l.to === caveDraft.selected).length;
  $('ceLinks').textContent = links ? `ligado a ${links} gruta${links > 1 ? 's' : ''}` : '';
}

/** A fresh draft (the roughness kept, a new seed). */
function resetCaveDraft(): void {
  caveDraft = CaveDrafts.empty(caveDraft.rough, Math.floor(Math.random() * 1e6));
  nodeDrag = null;
  showCaveOptions();
}

function applyCaveDraft(): void {
  if (!caveDraft.nodes.length) return;
  const { cave, replaces } = CaveDrafts.toCave(caveDraft, caveSpace);
  terrain.applyCave(cave, replaces);
  hint(replaces.length > (caveDraft.editing ? 1 : 0) ? 'Grutas ligadas numa só' : caveDraft.editing ? 'Gruta alterada' : 'Gruta escavada');
  resetCaveDraft();
}

/** The draft node under a canvas point (its handle), or -1. */
function draftNodeAt(px: number, py: number): number {
  let best = -1, bestD = 16;
  caveDraft.nodes.forEach((n, i) => {
    const s = toScreen(CaveDrafts.nodeWorld(n, caveSpace));
    const d = s ? Math.hypot(s[0] - px, s[1] - py) : Infinity;
    if (d < bestD) { best = i; bestD = d; }
  });
  return best;
}

/** A node of another cave under a canvas point (to link to), if any. */
function otherNodeAt(px: number, py: number): { cave: TerrainCave; node: number } | undefined {
  let best: { cave: TerrainCave; node: number } | undefined, bestD = 16;
  for (const cave of terrain.caves) {
    if (cave === caveDraft.editing) continue;
    cave.nodes.forEach((n, k) => {
      if (n.kind === 'path') return;
      const s = toScreen(caveSpace.toWorld(n.x, n.y, n.z));
      const d = s ? Math.hypot(s[0] - px, s[1] - py) : Infinity;
      if (d < bestD) { best = { cave, node: k }; bestD = d; }
    });
  }
  return best;
}

function caveEditDown(px: number, py: number): void {
  const hit = draftNodeAt(px, py);
  if (hit >= 0) { caveDraft.selected = hit; nodeDrag = hit; refreshCavePanel(); return; }
  if (caveDraft.nodes.length) {
    const other = otherNodeAt(px, py);
    if (other) {
      if (CaveDrafts.link(caveDraft, other.cave, other.node)) hint('Ligado a outra gruta: Aplicar junta-as numa só');
      refreshCavePanel();
      return;
    }
  }
  const p = brushAt(px, py);
  if (!p) return;
  if (caveMode === 'edit' && !caveDraft.editing) {
    const cave = terrain.caveAt(p[0], p[2]);
    if (cave) { caveDraft = CaveDrafts.fromCave(cave, caveSpace); showCaveOptions(); hint('A editar: muda os nós e Aplica'); } else hint('Toca numa gruta para a editar');
    return;
  }
  CaveDrafts.addNode(caveDraft, p[0], p[2]);
  showCaveOptions();
}

/** The draft over the canvas: its tunnels, nodes (by kind, the chosen one marked), links, and the other caves' nodes. */
function drawDraft(): void {
  const right = [view[0], view[4], view[8]];
  const screenOf = (p: [number, number, number], r: number) => {
    const c = toScreen(p), e = toScreen([p[0] + right[0] * r, p[1] + right[1] * r, p[2] + right[2] * r]);
    return c ? { c, r: e ? Math.hypot(e[0] - c[0], e[1] - c[1]) : 0 } : undefined;
  };
  // Other caves' nodes: where a link can go.
  if (caveDraft.nodes.length || caveMode === 'edit') {
    for (const cave of terrain.caves) {
      if (cave === caveDraft.editing) continue;
      for (const n of cave.nodes) {
        if (n.kind === 'path') continue;
        const s = screenOf(caveSpace.toWorld(n.x, n.y, n.z), n.r);
        if (!s) continue;
        octx.fillStyle = 'rgba(200, 200, 210, 0.75)';
        octx.beginPath(); octx.arc(s.c[0], s.c[1], 5, 0, Math.PI * 2); octx.fill();
      }
    }
  }
  const pts = caveDraft.nodes.map((n) => screenOf(CaveDrafts.nodeWorld(n, caveSpace), n.r));
  octx.lineWidth = 2;
  octx.strokeStyle = 'rgba(255, 170, 60, 0.9)';
  for (const [a, b] of caveDraft.edges) {
    const pa = pts[a], pb = pts[b];
    if (!pa || !pb) continue;
    octx.beginPath(); octx.moveTo(pa.c[0], pa.c[1]); octx.lineTo(pb.c[0], pb.c[1]); octx.stroke();
  }
  octx.setLineDash([6, 5]);
  octx.strokeStyle = 'rgba(45, 226, 255, 0.95)';
  for (const l of caveDraft.links) {
    const pa = pts[l.to], n = l.cave.nodes[l.node];
    const pb = n && toScreen(caveSpace.toWorld(n.x, n.y, n.z));
    if (!pa || !pb) continue;
    octx.beginPath(); octx.moveTo(pa.c[0], pa.c[1]); octx.lineTo(pb[0], pb[1]); octx.stroke();
  }
  octx.setLineDash([]);
  caveDraft.nodes.forEach((n, i) => {
    const s = pts[i];
    if (!s) return;
    const color = KIND_COLORS[n.kind];
    octx.strokeStyle = color;
    octx.fillStyle = color + '26';
    octx.lineWidth = i === caveDraft.selected ? 2.5 : 1.5;
    octx.beginPath(); octx.arc(s.c[0], s.c[1], Math.max(s.r, 6), 0, Math.PI * 2); octx.fill(); octx.stroke();
    octx.fillStyle = i === caveDraft.selected ? '#ffd23f' : color;
    octx.beginPath(); octx.arc(s.c[0], s.c[1], i === caveDraft.selected ? 7 : 5, 0, Math.PI * 2); octx.fill();
  });
  overlayDrawn = true;
}

document.querySelectorAll<HTMLButtonElement>('#ceKinds button').forEach((b) => (b.onclick = () => {
  CaveDrafts.setNodeKind(caveDraft, caveDraft.selected, b.dataset.kind as CaveDraft['nodes'][number]['kind']);
  refreshCavePanel();
}));
$('ceRadius').oninput = (e) => { const n = caveDraft.nodes[caveDraft.selected]; if (n) n.r = Number((e.target as HTMLInputElement).value); refreshCavePanel(); };
$('ceDepth').oninput = (e) => { const n = caveDraft.nodes[caveDraft.selected]; if (n) n.depth = Number((e.target as HTMLInputElement).value); refreshCavePanel(); };
$('ceRough').oninput = (e) => { caveDraft.rough = Number((e.target as HTMLInputElement).value) / 100; refreshCavePanel(); };
$('ceDelete').onclick = () => { CaveDrafts.removeNode(caveDraft, caveDraft.selected); showCaveOptions(); };
$('ceApply').onclick = applyCaveDraft;
$('ceCancel').onclick = () => { resetCaveDraft(); hint('Rascunho deitado fora'); };
$('ceClose').onclick = () => { resetCaveDraft(); hint('Rascunho deitado fora'); };
document.querySelectorAll<HTMLButtonElement>('#holeModes button').forEach((b) => (b.onclick = () => {
  caveMode = b.dataset.mode as typeof caveMode;
  caveDraft = CaveDrafts.empty(caveDraft.rough, Math.floor(Math.random() * 1e6));
  document.querySelectorAll<HTMLButtonElement>('#holeModes button').forEach((o) => o.classList.toggle('on', o === b));
  showCaveOptions();
}));
$('pitDepth').oninput = (e) => (pitDepth = Number((e.target as HTMLInputElement).value));
$('tunnelDrop').oninput = (e) => (tunnelDrop = Number((e.target as HTMLInputElement).value));
$('caveRough').oninput = (e) => (caveRough = Number((e.target as HTMLInputElement).value) / 100);
$('radius').oninput = (e) => (brush.radius = Number((e.target as HTMLInputElement).value));
$('strength').oninput = (e) => (brush.strength = Number((e.target as HTMLInputElement).value) / 100);
$('hardness').oninput = (e) => (brush.hardness = Number((e.target as HTMLInputElement).value) / 100);
$('home').onclick = () => (glide = { x: 0, z: 0, ...HOME });
$('undo').onclick = () => { settleGen(); terrain.undo(); };
$('redo').onclick = () => { settleGen(); terrain.redo(); };
$('step').oninput = (e) => (step = Number((e.target as HTMLInputElement).value));
$('bake').onclick = () => { terrain.bakeRules(); hint('As regras estão agora na pintura: retoca-as à mão'); closeMenu(); };
$('clear').onclick = () => { terrain.clearPainting(); hint('Sem pintura: só as regras'); closeMenu(); };
$('genOpen').onclick = () => openGen();
$('grassEdOpen').onclick = () => openGrassEd();
$('grassEdBtn').onclick = (e) => { e.preventDefault(); if (grassEdOpen) closeGrassEd(); else openGrassEd(); };
// Asks twice, on the button itself (no browser dialog): nothing of this can be undone.
let resetArmed = 0;
$('reset').onclick = () => {
  const b = $('reset');
  if (!resetArmed) {
    b.textContent = '⚠ Toca outra vez: apaga tudo';
    b.classList.add('armed');
    resetArmed = window.setTimeout(() => { resetArmed = 0; b.textContent = '⟲ Recomeçar do zero'; b.classList.remove('armed'); }, 3000);
    return;
  }
  clearTimeout(resetArmed);
  resetArmed = 0;
  b.textContent = '⟲ Recomeçar do zero';
  b.classList.remove('armed');
  closeMenu();
  resetAll();
};
$('balls').onclick = () => dropBalls();
$('more').onclick = () => $('menu').classList.toggle('open');
$('walk').onclick = () => setWalking(!walking);
$('water').onclick = () => setWater(!water.on, water.level);
$('treesBtn').onclick = () => setTrees(!trees.on, trees.density);
$('grassBtn').onclick = () => setGrass(!grassState.on, grassState.density);
$('grassDensity').onchange = (e) => setGrass(true, Number((e.target as HTMLInputElement).value) / 100);
// Like the generator: the trees follow once the slider is let go.
$('density').onchange = (e) => setTrees(true, Number((e.target as HTMLInputElement).value) / 100);
$('level').oninput = (e) => setWater(true, Number((e.target as HTMLInputElement).value));
$('save').onclick = () => { void saveLocal(true); closeMenu(); };
$('export').onclick = () => { void exportFile(); closeMenu(); };
$('import').onclick = () => ($('file') as HTMLInputElement).click();
$('file').onchange = (e) => {
  const input = e.target as HTMLInputElement;
  const f = input.files?.[0];
  input.value = '';
  closeMenu();
  if (f) void importFile(f);
};
function closeMenu(): void { $('menu').classList.remove('open'); }
window.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); settleGen(); if (e.shiftKey) terrain.redo(); else terrain.undo(); return; }
  if (e.ctrlKey || e.metaKey || e.altKey || document.activeElement instanceof HTMLInputElement) return;
  running = e.shiftKey;
  if (MOVE_KEYS.includes(e.code)) { e.preventDefault(); keys.add(e.code); }
  if (e.code === 'Escape') { if (walking) setWalking(false); closeMenu(); closeGen(); closeGrassEd(); if (caveEditing() && caveDraft.nodes.length) resetCaveDraft(); }
  if ((e.code === 'Delete' || e.code === 'Backspace') && caveEditing() && caveDraft.selected >= 0) { CaveDrafts.removeNode(caveDraft, caveDraft.selected); showCaveOptions(); }
  if (e.code === 'KeyR' && !walking) { if (grassEdOpen) closeGrassEd(); else openGrassEd(); }
  if (e.code === 'KeyG' && !walking) { if (genOpen) closeGen(); else openGen(); }
});
window.addEventListener('keyup', (e) => { keys.delete(e.code); running = e.shiftKey; });
window.addEventListener('blur', () => keys.clear());

// ---- Pointer ----
// One finger (left button) works the tool, or turns the camera in Ver. Two
// fingers pinch, twist and move it. With the mouse: the right button turns,
// the middle one (or Shift) moves, the wheel comes closer to the cursor.
const pointers = new Map<number, { x: number; y: number }>();
let stroke: { x: number; y: number; target?: number } | null = null;
let pinch: { d: number; a: number; mid: [number, number] } | null = null;
let drag: { mode: 'turn' | 'move'; x: number; y: number } | null = null;
let ramping: { from: vec3; to: vec3 } | null = null;
let lastTap = { time: 0, x: 0, y: 0 };

/** The ground point under a canvas point, if any. */
function brushAt(x: number, y: number): vec3 | undefined {
  const { origin, dir } = rayAt(x, y);
  // The pit tool aims at the ground a hole would have, to fill a pit there.
  return terrain.raycast(origin, dir, 3000, tool === 'pit');
}

function pinchOf(): { d: number; a: number; mid: [number, number] } {
  const [a, b] = [...pointers.values()];
  return { d: Math.max(Math.hypot(a.x - b.x, a.y - b.y), 1), a: Math.atan2(b.y - a.y, b.x - a.x), mid: [(a.x + b.x) / 2, (a.y + b.y) / 2] };
}

canvas.addEventListener('pointerdown', (e) => {
  canvas.setPointerCapture(e.pointerId);
  (document.activeElement as HTMLElement | null)?.blur?.();
  closeMenu();
  settleGen();
  if (walking) { walkDown(e); return; }
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  glide = null;
  if (pointers.size === 2) {
    endStroke();
    cancelRamp();
    drag = null;
    pinch = pinchOf();
    return;
  }
  if (pointers.size > 2) return;
  if (e.button === 1 || e.shiftKey) { drag = { mode: 'move', x: e.clientX, y: e.clientY }; return; }
  if (e.button === 2) { drag = { mode: 'turn', x: e.clientX, y: e.clientY }; return; }
  if (tool === 'view') {
    const now = performance.now();
    if (now - lastTap.time < 320 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 30) { focusAt(e.clientX, e.clientY); lastTap.time = 0; }
    else lastTap = { time: now, x: e.clientX, y: e.clientY };
    drag = { mode: 'turn', x: e.clientX, y: e.clientY };
    return;
  }
  if (tool === 'ramp') {
    const p = brushAt(e.clientX, e.clientY);
    if (p) ramping = { from: p, to: vec3.clone(p) };
    return;
  }
  if (tool === 'stamp') { stampAt(e.clientX, e.clientY); return; }
  if (caveEditing()) { caveEditDown(e.clientX, e.clientY); return; }
  if (tool === 'pit' && caveMode === 'tunnel') { startTunnel(e.clientX, e.clientY); return; }
  if (tool === 'pit') { pitAt(e.clientX, e.clientY); return; }
  if (tool === 'grow') { growAt(e.clientX, e.clientY); return; }
  const p = brushAt(e.clientX, e.clientY);
  stroke = { x: e.clientX, y: e.clientY, target: p?.[1] };
  terrain.beginStroke(tool === 'paint' || tool === 'erase' ? 'splat' : 'heights');
});

canvas.addEventListener('pointermove', (e) => {
  if (walking) { walkMove(e); return; }
  const p = pointers.get(e.pointerId);
  if (p) { p.x = e.clientX; p.y = e.clientY; }
  if (pinch && pointers.size >= 2) {
    const now = pinchOf();
    orbit.yaw -= now.a - pinch.a;
    placeCamera();
    zoomAt(now.mid[0], now.mid[1], pinch.d / now.d);
    panBy(pinch.mid[0], pinch.mid[1], now.mid[0], now.mid[1]);
    pinch = now;
    return;
  }
  if (drag) {
    if (drag.mode === 'turn') {
      orbit.yaw -= (e.clientX - drag.x) * 0.006;
      orbit.pitch = clamp(orbit.pitch + (e.clientY - drag.y) * 0.005, 0.08, 1.45);
    } else panBy(drag.x, drag.y, e.clientX, e.clientY);
    drag.x = e.clientX;
    drag.y = e.clientY;
    return;
  }
  if (ramping) {
    const g = brushAt(e.clientX, e.clientY);
    if (g) ramping.to = g;
    terrain.showBrush(ramping.to, brush.radius);
    const len = Math.hypot(ramping.to[0] - ramping.from[0], ramping.to[2] - ramping.from[2]);
    const deg = Math.atan2(Math.abs(ramping.to[1] - ramping.from[1]), len) * 180 / Math.PI;
    hint(`Rampa: ${Math.round(len)} m · ${Math.round(deg)}°`);
    return;
  }
  if (tunneling) { moveTunnel(e.clientX, e.clientY); return; }
  if (nodeDrag !== null) {
    const g = brushAt(e.clientX, e.clientY);
    const n = caveDraft.nodes[nodeDrag];
    if (g && n) { n.x = g[0]; n.z = g[2]; }
    return;
  }
  if (stroke) { stroke.x = e.clientX; stroke.y = e.clientY; }
  else if (caveEditing()) terrain.showBrush(null);
  else if (tool !== 'view' && tool !== 'grow' && e.pointerType === 'mouse') {
    const g = brushAt(e.clientX, e.clientY);
    terrain.showBrush(g ?? null, brush.radius);
  }
});

function endStroke(): void {
  if (stroke) terrain.endStroke();
  stroke = null;
}

/** Lays the ramp being drawn, if it is long enough. */
function finishRamp(): void {
  if (!ramping) return;
  const { from, to } = ramping;
  ramping = null;
  if (Math.hypot(to[0] - from[0], to[2] - from[2]) < 1) return;
  terrain.rampAt(from, to, brush.radius, brush.hardness);
}

function cancelRamp(): void {
  ramping = null;
  tunneling = null;
}

const up = (e: PointerEvent) => {
  if (walking) { walkUp(e); return; }
  pointers.delete(e.pointerId);
  if (pointers.size < 2) pinch = null;
  if (pointers.size === 0) {
    drag = null;
    nodeDrag = null;
    endStroke();
    if (e.type === 'pointercancel') cancelRamp(); else { finishRamp(); finishTunnel(); }
    if (e.pointerType !== 'mouse') terrain.showBrush(null);
  }
};
canvas.addEventListener('pointerup', up);
canvas.addEventListener('pointercancel', up);
canvas.addEventListener('contextmenu', (e) => e.preventDefault());
canvas.addEventListener('wheel', (e) => { e.preventDefault(); if (walking) return; glide = null; zoomAt(e.clientX, e.clientY, Math.exp(e.deltaY * 0.001)); }, { passive: false });

// ---- The ramp being drawn, over the canvas ----
const overlay = $('overlay') as HTMLCanvasElement;
const octx = overlay.getContext('2d')!;
let overlayDrawn = false;
const viewProj = mat4.create();

/** A world point on the canvas (CSS pixels), or undefined behind the camera. */
function toScreen(p: ArrayLike<number>): [number, number] | undefined {
  const c = vec4.transformMat4(vec4.create(), [p[0], p[1], p[2], 1], viewProj);
  if (c[3] <= 0.01) return undefined;
  return [(c[0] / c[3] * 0.5 + 0.5) * overlay.clientWidth, (0.5 - c[1] / c[3] * 0.5) * overlay.clientHeight];
}

function drawOverlay(): void {
  if (!ramping && !tunneling && !overlayDrawn && tool !== 'grow' && !stick && !caveEditing()) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.round(overlay.clientWidth * dpr), h = Math.round(overlay.clientHeight * dpr);
  if (overlay.width !== w || overlay.height !== h) { overlay.width = w; overlay.height = h; }
  octx.setTransform(dpr, 0, 0, dpr, 0, 0);
  octx.clearRect(0, 0, overlay.clientWidth, overlay.clientHeight);
  overlayDrawn = false;
  mat4.multiply(viewProj, camera.projectionMatrix, view);
  if (stick) drawStick();
  else if (tool === 'grow' && !walking) drawGrowMarkers();
  if (caveEditing() && !walking) drawDraft();
  if (tunneling) drawBand(tunneling.from, tunneling.to, Math.min(brush.radius, MAX_PIT), [255, 170, 60]);
  if (ramping) drawBand(ramping.from, ramping.to, brush.radius, [45, 226, 255]);
}

/** A band `half` wide either side of a line between two world points, with its ends marked. */
function drawBand(a: vec3, b: vec3, half: number, rgb: [number, number, number]): void {
  const dx = b[0] - a[0], dz = b[2] - a[2], len = Math.hypot(dx, dz);
  if (len < 1) return;
  const px = -dz / len * half, pz = dx / len * half;
  const corners = [
    [a[0] + px, a[1], a[2] + pz], [b[0] + px, b[1], b[2] + pz],
    [b[0] - px, b[1], b[2] - pz], [a[0] - px, a[1], a[2] - pz],
  ].map(toScreen);
  const ends = [toScreen(a), toScreen(b)];
  if (corners.some((c) => !c) || ends.some((c) => !c)) return;
  octx.beginPath();
  corners.forEach((c, k) => (k ? octx.lineTo(c![0], c![1]) : octx.moveTo(c![0], c![1])));
  octx.closePath();
  octx.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.18)`;
  octx.fill();
  octx.strokeStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.9)`;
  octx.lineWidth = 1.5;
  octx.stroke();
  octx.setLineDash([6, 5]);
  octx.beginPath();
  octx.moveTo(ends[0]![0], ends[0]![1]);
  octx.lineTo(ends[1]![0], ends[1]![1]);
  octx.stroke();
  octx.setLineDash([]);
  octx.fillStyle = '#ffd23f';
  for (const e of ends) { octx.beginPath(); octx.arc(e![0], e![1], 4, 0, Math.PI * 2); octx.fill(); }
  overlayDrawn = true;
}

const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), hi);

/** The tool at work while a finger is down. */
function applyTool(dt: number): void {
  if (!stroke) return;
  const p = brushAt(stroke.x, stroke.y);
  terrain.showBrush(p ?? null, brush.radius);
  if (!p) return;
  if (tool === 'paint') terrain.paintAt(layer, p, brush, dt);
  else if (tool === 'erase') terrain.paintAt(0, p, brush, dt, true);
  else if (tool === 'terrace') terrain.terraceAt(p, brush, dt, step);
  else if (tool === 'erode') terrain.erodeAt(p, brush, dt); else if (tool === 'raise' || tool === 'lower' || tool === 'smooth' || tool === 'flatten' || tool === 'noise') {
    terrain.sculptAt(tool, p, brush, dt, stroke.target);
  }
}

// The orbit's target follows the ground under it.
function followGround(dt: number): void {
  // Over a cave's mouth: the ground around it, so the camera does not jump.
  const h = terrain.heightAt(orbit.target[0], orbit.target[2], true) ?? 0;
  orbit.target[1] += (h - orbit.target[1]) * Math.min(1, dt * 3);
}

// ---- Stamps and growing: one tap ----

/** A stamp under a canvas point (one undo step). */
/** Where the canvas point meets the ground: a pit, or the cave there filled. */
function pitAt(px: number, py: number): void {
  const p = brushAt(px, py);
  if (!p) return;
  if (caveMode === 'fill') {
    const cave = terrain.caveAt(p[0], p[2]);
    if (cave) terrain.removeCave(cave); else hint('Aqui não há gruta para tapar');
    return;
  }
  terrain.addPit(p, Math.min(brush.radius, MAX_PIT), pitDepth, caveRough, Math.floor(Math.random() * 1e6));
  if (brush.radius > MAX_PIT) hint(`Grutas até ${MAX_PIT} m de largura`);
}

/** Starts drawing a tunnel: from the end of one under the finger (to carry it on), or a new mouth there. */
function startTunnel(px: number, py: number): void {
  const p = brushAt(px, py);
  if (!p) return;
  const end = terrain.caveEndAt(p[0], p[2]);
  tunneling = end ? { from: end.point, to: vec3.clone(p), extend: { cave: end.cave, node: end.node } } : { from: p, to: vec3.clone(p) };
  if (end) hint('A continuar o túnel: arrasta até onde segue');
}

/** Where the tunnel being drawn ends: under the finger, its drop below where it starts. */
function moveTunnel(px: number, py: number): void {
  if (!tunneling) return;
  const g = brushAt(px, py);
  if (g) vec3.set(tunneling.to, g[0], tunneling.from[1] - tunnelDrop, g[2]);
  terrain.showBrush(g ?? null, Math.min(brush.radius, MAX_PIT));
  const len = Math.hypot(tunneling.to[0] - tunneling.from[0], tunneling.to[2] - tunneling.from[2]);
  hint(`Túnel: ${Math.round(len)} m · ${tunnelDrop >= 0 ? 'desce' : 'sobe'} ${Math.abs(tunnelDrop)} m`);
}

/** Digs the tunnel drawn, if it is long enough. */
function finishTunnel(): void {
  if (!tunneling) return;
  const { from, to, extend } = tunneling;
  tunneling = null;
  if (Math.hypot(to[0] - from[0], to[2] - from[2]) < 2) { hint('Arrasta da boca até onde o túnel acaba'); return; }
  const r = Math.min(brush.radius, MAX_PIT);
  if (extend) terrain.extendCave(extend.cave, extend.node, to, r);
  else terrain.addTunnel(from, to, r, caveRough, Math.floor(Math.random() * 1e6));
  if (brush.radius > MAX_PIT) hint(`Grutas até ${MAX_PIT} m de largura`);
}

function stampAt(px: number, py: number): void {
  const p = brushAt(px, py);
  if (!p) return;
  terrain.stampAt(stampShape, p, brush.radius, brush.strength * 40);
}

/** The free cells a chunk can be added at, each with where to draw its +. */
function growSpots(): { cx: number; cz: number; corners: vec3[]; mid: vec3 }[] {
  if (terrain.grid.count >= MAX_CHUNKS) return [];
  const size = terrain.grid.settings.size;
  return terrain.grid.freeNeighbours().map(([cx, cz]) => {
    // The height at the middle of the border it would share with a neighbour.
    let y = 0;
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      if (!terrain.grid.get(cx + dx, cz + dz)) continue;
      y = terrain.grid.heightAt((cx + 0.5 + dx * 0.5) * size + dx, (cz + 0.5 + dz * 0.5) * size + dz) ?? 0;
      break;
    }
    const x0 = cx * size + TERRAIN_ORIGIN[0], z0 = cz * size + TERRAIN_ORIGIN[1];
    return {
      cx, cz,
      corners: [[0, 0], [size, 0], [size, size], [0, size]].map(([u, v]) => vec3.fromValues(x0 + u, y, z0 + v)),
      mid: vec3.fromValues(x0 + size / 2, y, z0 + size / 2),
    };
  });
}

function drawGrowMarkers(): void {
  for (const spot of growSpots()) {
    const quad = spot.corners.map(toScreen), mid = toScreen(spot.mid);
    if (quad.some((q) => !q) || !mid) continue;
    octx.beginPath();
    quad.forEach((q, k) => (k ? octx.lineTo(q![0], q![1]) : octx.moveTo(q![0], q![1])));
    octx.closePath();
    octx.fillStyle = 'rgba(157, 255, 63, 0.10)';
    octx.fill();
    octx.setLineDash([6, 6]);
    octx.strokeStyle = 'rgba(157, 255, 63, 0.75)';
    octx.lineWidth = 1.5;
    octx.stroke();
    octx.setLineDash([]);
    octx.beginPath();
    octx.arc(mid[0], mid[1], 17, 0, Math.PI * 2);
    octx.fillStyle = 'rgba(12, 9, 24, 0.8)';
    octx.fill();
    octx.strokeStyle = '#9dff3f';
    octx.stroke();
    octx.fillStyle = '#9dff3f';
    octx.font = 'bold 22px system-ui';
    octx.textAlign = 'center';
    octx.textBaseline = 'middle';
    octx.fillText('+', mid[0], mid[1] + 1);
  }
  overlayDrawn = true;
}

/** Whether a canvas point is inside a polygon on the canvas. */
function inside(pt: [number, number], poly: [number, number][]): boolean {
  let yes = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > pt[1]) !== (yj > pt[1]) && pt[0] < ((xj - xi) * (pt[1] - yi)) / (yj - yi) + xi) yes = !yes;
  }
  return yes;
}

/** Adds the chunk whose + (or square) is under a canvas point. */
function growAt(px: number, py: number): void {
  if (terrain.grid.count >= MAX_CHUNKS) { hint(`O terreno já tem ${MAX_CHUNKS} blocos`); return; }
  const r = canvas.getBoundingClientRect();
  const pt: [number, number] = [px - r.left, py - r.top];
  mat4.multiply(viewProj, camera.projectionMatrix, view);
  let best: { cx: number; cz: number } | undefined, bestD = 40;
  for (const spot of growSpots()) {
    const mid = toScreen(spot.mid), quad = spot.corners.map(toScreen);
    const d = mid ? Math.hypot(mid[0] - pt[0], mid[1] - pt[1]) : Infinity;
    const hit = !quad.some((q) => !q) && inside(pt, quad as [number, number][]);
    if (d < bestD || (hit && !best)) { best = spot; bestD = Math.min(d, bestD); }
  }
  if (!best) return;
  terrain.growChunk(best.cx, best.cz, reliefAt());
  hint(`Bloco novo: ${terrain.grid.count} de ${MAX_CHUNKS}`);
}

// ---- Water: a see-through plane at a level ----
const water = { on: false, level: 0 };
const WATER_ALPHA = Number(params.get('wateralpha') ?? 0.7);
let waterEntity: SceneEntity;

/** A level grid `size` metres across in `n` × `n` squares, facing up both ways round. */
function waterMesh(size: number, n: number): MeshData {
  const v: vec3[] = [], uv: vec2[] = [], idx: number[] = [];
  for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) {
    v.push(vec3.fromValues((i / n - 0.5) * size, 0, (j / n - 0.5) * size));
    uv.push(vec2.fromValues(i / n, j / n));
    if (i && j) {
      const k = j * (n + 1) + i;
      idx.push(k - n - 2, k - 1, k, k - n - 2, k, k - n - 1);
      idx.push(k - n - 2, k, k - 1, k - n - 2, k - n - 1, k);
    }
  }
  const m = new MeshData(v, v.map(() => vec3.fromValues(0, 1, 0)), uv, idx);
  m.providedNormals = true;
  return m;
}

function makeWater(): void {
  waterEntity = new SceneEntity('Water');
  const m = new LitMaterial();
  m.color = new Color(0.12, 0.36, 0.55, WATER_ALPHA);
  m.specularStrength = 0.6;
  m.roughness = 0.2;
  const r = new MeshRendererBehaviour(gl);
  r.mesh = new Mesh();
  r.mesh.meshData = waterMesh(6000, 24);
  r.shader = new LitShader(gl, m);
  if (WATER_ALPHA < 1) {
    r.renderLayer = RenderLayer.TRANSPARENT;
    r.writeToDepthBuffer = false;
  }
  r.castShadows = false;
  waterEntity.addBehaviour(r);
}

function setWater(on: boolean, level: number): void {
  if (on !== water.on) { if (on) scene.addEntity(waterEntity); else scene.removeEntity(waterEntity); }
  water.on = on;
  water.level = level;
  waterEntity.transform.setLocalPosition(0, level, 0);
  $('water').classList.toggle('on', on);
  $('waterBox').style.display = on ? 'flex' : 'none';
  ($('level') as HTMLInputElement).value = String(level);
}

// ---- Saving: in the browser after every change, and to a file ----
const STORE = 'omega-terreno';
let saved = '', saveAt = 0;

/** Changes whenever the ground, the painting or the water does. */
function signature(): string {
  let v = 0;
  for (const c of terrain.grid.all()) v += c.heightVersion * 3 + c.splatVersion * 7 + c.cx * 101 + c.cz * 13;
  return `${terrain.grid.count}:${v}:${JSON.stringify(terrain.caves)}:${gen.seed}:${water.on}:${water.level}:${trees.on}:${trees.density}:${grassState.on}:${grassState.density}:${JSON.stringify(grassApplied)}`;
}

function worldNow(): SavedWorld {
  return { v: 1, seed: gen.seed, gen: { ...gen, area: genArea }, water: { ...water }, trees: { on: trees.on, density: trees.density }, grass: { ...grassState }, chunks: terrain.saveChunks(), caves: terrain.caves.length ? terrain.saveCaves() : undefined };
}

/** Saves 1.5 s after the last change (not during a stroke). */
function autosave(now: number): void {
  if (terrain.history.isOpen) return;
  const sig = signature();
  if (sig !== saved) { saved = sig; saveAt = now + 1500; }
  if (saveAt && now >= saveAt) { saveAt = 0; void saveLocal(false); }
}

async function saveLocal(say: boolean): Promise<void> {
  try {
    localStorage.setItem(STORE, toBase64(await packWorld(worldNow())));
    $('saved').textContent = `Guardado às ${new Date().toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' })}`;
    if (say) hint('Guardado neste browser');
  } catch {
    $('saved').textContent = 'Não coube no browser: exporta para um ficheiro';
    if (say) hint('Não coube no browser: exporta para um ficheiro');
  }
}

async function loadLocal(): Promise<void> {
  let text: string | null = null;
  try { text = localStorage.getItem(STORE); } catch { /* no storage */ }
  if (!text) return;
  try {
    loadWorld(await unpackWorld(fromBase64(text)));
    hint('Continuas onde ficaste · o Gerador de relevo (no ☰, ou G) faz outro');
  } catch (err) {
    report(`[aviso] o terreno guardado não abriu: ${String(err)}`);
  }
}

function loadWorld(w: SavedWorld): void {
  settleGen();
  endStroke();
  cancelRamp();
  terrain.loadChunks(w.chunks);
  terrain.loadCaves(w.caves);
  terrain.sync();
  terrain.history.clear();
  const { area, ...settings } = w.gen ?? { ...GEN_DEFAULT, seed: w.seed, area: { x0: 0, z0: 0, x1: 384, z1: 384 } };
  gen = { ...GEN_DEFAULT, ...settings };
  genArea = area;
  genImage = null;
  if (genOpen) { draft = { ...gen }; draftImage = null; syncGenInputs(); queuePreview(); }
  setTrees(w.trees?.on ?? true, w.trees?.density ?? TREE_DENSITY);
  setGrass(w.grass?.on ?? true, w.grass?.density ?? 0.7);
  setGrassKinds(w.grass?.kinds?.length ? w.grass.kinds : [structuredClone(GRASSES[0])], w.grass?.patches ?? 0.7);
  setWater(w.water.on, w.water.level);
  keepInside();
  saved = signature();
}

/** Back to how the demo starts: 3 × 3 chunks of the original relief, no painting, water or balls, the camera home. */
function resetAll(): void {
  settleGen();
  endStroke();
  cancelRamp();
  for (const c of terrain.grid.all()) terrain.removeChunk(c.cx, c.cz);
  for (let z = 0; z < 3; z++) for (let x = 0; x < 3; x++) terrain.addChunk(x, z);
  gen = { ...GEN_DEFAULT };
  genImage = null;
  makeRelief();
  terrain.clearPainting();
  terrain.loadCaves([]);
  terrain.history.clear();
  terrain.sync();
  setWater(false, 0);
  setTrees(true, TREE_DENSITY);
  setGrass(true, 0.7);
  setGrassKinds([structuredClone(GRASSES[0])], 0.7);
  while (balls.length) scene.removeEntity(balls.pop()!);
  if (walking) setWalking(false);
  orbit.target[0] = orbit.target[2] = 0;
  glide = { x: 0, z: 0, ...HOME };
  if (genOpen) { draft = { ...gen }; draftImage = null; syncGenInputs(); queuePreview(); }
  hint('Tudo de novo: o relevo original, 3 × 3 blocos');
}

async function exportFile(): Promise<void> {
  const bytes = await packWorld(worldNow());
  download(new Blob([bytes as BlobPart], { type: 'application/gzip' }), `terreno-${new Date().toISOString().slice(0, 10)}.terreno`);
}

async function importFile(f: File): Promise<void> {
  try {
    loadWorld(await unpackWorld(new Uint8Array(await f.arrayBuffer())));
    hint(`Aberto: ${f.name}`);
  } catch {
    hint('Esse ficheiro não é um terreno guardado');
  }
}

// ---- Andar: on foot, at eye height ----
let walking = false, running = false, walkPitch = 0;
const EYE = 1.7, WALK = 5, RUN = 16;
/**
 * In caves the walker follows the colliders (the ground with its holes and
 * the caves' meshes) instead of the ground's height: `feet` is where they
 * stand (NaN until placed), falling at `fall` m/s when the floor drops away.
 */
let feet = NaN, fall = 0, walkTime = 0;
const walkFrom: [number, number] = [0, 0];
/** How high a step up can be (m), the walker's radius against cave walls (m), and how fast they fall. */
const STEP = 0.7, BODY = 0.6, GRAVITY = 20;
/** Whether the walker is in a cave (over a mouth or under the ground), and deep enough for the lantern. */
let inCave = false, underground = false;
let lantern: PointLight;
/** The touch stick (left part of the screen) and the finger looking around. */
let stick: { id: number; x0: number; y0: number; x: number; y: number } | null = null;
let looking: { id: number; x: number; y: number } | null = null;

function setWalking(on: boolean): void {
  walking = on;
  document.body.classList.toggle('walking', on);
  $('walk').innerHTML = on ? '✕ <span class="lbl">Sair</span>' : '🚶 <span class="lbl">Andar</span>';
  stick = looking = null;
  pointers.clear();
  pinch = drag = null;
  endStroke();
  cancelRamp();
  terrain.showBrush(null);
  glide = null;
  feet = NaN;
  fall = 0;
  inCave = underground = false;
  if (on) {
    walkPitch = -0.08;
    hint('Arrasta para olhar · WASD (Shift corre) ou o lado esquerdo do ecrã para andar · Esc sai');
  } else {
    orbit.distance = 70;
    orbit.pitch = 0.35;
    lantern.color.a = 0;
    if (waterEntity) waterEntity.show = true;
    hint(HINTS[tool]);
  }
}

/** The first collider straight below a point (balls aside), or undefined. */
function floorBelow(x: number, y: number, z: number): number | undefined {
  let from = y;
  for (let k = 0; k < 4; k++) {
    const hit = world?.raycast(vec3.fromValues(x, from, z), vec3.fromValues(0, -1, 0), 400);
    if (!hit) return undefined;
    if (hit.entity.name !== 'Ball') return hit.point[1];
    from = hit.point[1] - 0.05;
  }
  return undefined;
}

/** Keeps a move from (walkFrom) to the target out of cave walls: it slides along them. */
function slideOnCaveWalls(t: vec3): void {
  for (let pass = 0; pass < 2; pass++) {
    const dx = t[0] - walkFrom[0], dz = t[2] - walkFrom[1], len = Math.hypot(dx, dz);
    if (len < 1e-5) return;
    const dir = vec3.fromValues(dx / len, 0, dz / len);
    let blocked = false;
    for (const h of [0.5, 1.5]) {
      const hit = world?.raycast(vec3.fromValues(walkFrom[0], feet + h, walkFrom[1]), dir, len + BODY);
      if (!hit || hit.entity.name !== 'Cave') continue;
      const n = vec3.clone(hit.normal);
      if (vec3.dot(n, dir) > 0) vec3.negate(n, n);
      if (Math.abs(n[1]) > 0.7) continue; // a floor or roof, not a wall
      const nl = Math.hypot(n[0], n[2]) || 1, ux = n[0] / nl, uz = n[2] / nl;
      // Only as far as the wall, less the body, then along it.
      const into = dx * ux + dz * uz;
      t[0] = walkFrom[0] + dx - into * ux + ux * 0.01;
      t[2] = walkFrom[1] + dz - into * uz + uz * 0.01;
      blocked = true;
      break;
    }
    if (!blocked) return;
  }
}

function placeWalker(): void {
  const t = orbit.target;
  const now = performance.now();
  const dt = walkTime ? Math.min((now - walkTime) / 1000, 0.1) : 0;
  walkTime = now;
  if (trees.on && !inCave) vegetation?.pushOut(t, 0.35);
  const surface = terrain?.heightAt(t[0], t[2]);
  const below = terrain?.heightAt(t[0], t[2], true) ?? t[1];
  if (!Number.isFinite(feet)) feet = surface ?? below;
  // Over a mouth, or below the ground: the colliders hold the walker.
  inCave = surface === undefined || feet < below - 1;
  let ground: number;
  if (inCave) {
    slideOnCaveWalls(t);
    const floor = floorBelow(t[0], feet + STEP, t[2]);
    if (floor === undefined) ground = feet;
    else if (floor >= feet - 0.05) { ground = floor; fall = 0; }
    else { fall += GRAVITY * dt; ground = Math.max(floor, feet - fall * dt); }
  } else {
    ground = surface ?? below;
    fall = 0;
  }
  // In the water you swim, the eyes above the surface (not in a cave, which keeps it out).
  if (water.on && !inCave) ground = Math.max(ground, water.level - 1.2);
  feet = ground;
  walkFrom[0] = t[0]; walkFrom[1] = t[2];
  underground = inCave && feet < (terrain?.heightAt(t[0], t[2], true) ?? feet) - 1.5;
  if (waterEntity) waterEntity.show = !underground;
  lantern.color.a += ((underground ? 1.3 : 0) - lantern.color.a) * Math.min(1, dt * 4);
  vec3.set(eye, t[0], ground + EYE, t[2]);
  // A little above and behind the eyes, so a wall right beside them is not glaring.
  lantern.transform.setLocalPosition(eye[0] + Math.sin(orbit.yaw) * 0.6, eye[1] + 0.3, eye[2] + Math.cos(orbit.yaw) * 0.6);
  const cp = Math.cos(walkPitch);
  const at = vec3.fromValues(eye[0] - Math.sin(orbit.yaw) * cp, eye[1] + Math.sin(walkPitch), eye[2] - Math.cos(orbit.yaw) * cp);
  camera.transform.setLocalPosition(eye[0], eye[1], eye[2]);
  camera.transform.lookAt(at);
  mat4.lookAt(view, eye, at, [0, 1, 0]);
}

function walkDown(e: PointerEvent): void {
  if (e.pointerType !== 'mouse' && !stick && e.clientX < window.innerWidth * 0.4) {
    stick = { id: e.pointerId, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY };
  } else if (!looking) looking = { id: e.pointerId, x: e.clientX, y: e.clientY };
}

function walkMove(e: PointerEvent): void {
  if (stick?.id === e.pointerId) { stick.x = e.clientX; stick.y = e.clientY; }
  if (looking?.id === e.pointerId) {
    orbit.yaw -= (e.clientX - looking.x) * 0.005;
    walkPitch = clamp(walkPitch - (e.clientY - looking.y) * 0.004, -1.3, 1.3);
    looking.x = e.clientX;
    looking.y = e.clientY;
  }
}

function walkUp(e: PointerEvent): void {
  if (stick?.id === e.pointerId) stick = null;
  if (looking?.id === e.pointerId) looking = null;
}

/** Walking with the touch stick: 70 px out is full speed (running past it). */
function moveByStick(dt: number): void {
  if (!walking || !stick) return;
  const dx = stick.x - stick.x0, dy = stick.y - stick.y0, len = Math.hypot(dx, dy);
  if (len < 6) return;
  const k = Math.min(len / 70, 1.4) / len;
  const f = -dy * k, r = dx * k;
  const speed = (Math.hypot(f, r) > 1.15 ? RUN : WALK) * dt;
  const s = Math.sin(orbit.yaw), c = Math.cos(orbit.yaw);
  orbit.target[0] += (-s * f + c * r) * speed;
  orbit.target[2] += (-c * f - s * r) * speed;
  keepInside();
}

function drawStick(): void {
  if (!stick) return;
  const r = canvas.getBoundingClientRect();
  const x0 = stick.x0 - r.left, y0 = stick.y0 - r.top;
  const dx = stick.x - stick.x0, dy = stick.y - stick.y0, len = Math.hypot(dx, dy), k = len > 70 ? 70 / len : 1;
  octx.beginPath();
  octx.arc(x0, y0, 70, 0, Math.PI * 2);
  octx.fillStyle = 'rgba(12, 9, 24, 0.35)';
  octx.fill();
  octx.strokeStyle = 'rgba(246, 241, 255, 0.5)';
  octx.lineWidth = 2;
  octx.stroke();
  octx.beginPath();
  octx.arc(x0 + dx * k, y0 + dy * k, 26, 0, Math.PI * 2);
  octx.fillStyle = 'rgba(45, 226, 255, 0.7)';
  octx.fill();
  overlayDrawn = true;
}

let last = 0, fpsTime = 0, fpsFrames = 0;
function frame(now: number): void {
  const dt = last ? Math.min((now - last) / 1000, 0.1) : 0;
  last = now;
  resize();
  applyTool(dt);
  moveByKeys(dt);
  moveByStick(dt);
  glideOn(dt);
  followGround(dt);
  placeCamera();
  drawOverlay();
  // A live relief from the generator keeps a stroke open: the trees follow it all the same.
  if (vegetation) vegetation.holdDuringStrokes = !genStroke;
  if (grass) grass.holdDuringStrokes = !genStroke;
  syncVegetation();
  if (genOpen) drawGenView();
  if (grassEdOpen) drawGrassPreview(now / 1000);
  ($('undo') as HTMLButtonElement).disabled = !terrain.history.canUndo;
  ($('redo') as HTMLButtonElement).disabled = !terrain.history.canRedo;
  engine.update(dt);
  engine.render(BACKGROUND);
  autosave(now);
  fpsFrames++; fpsTime += dt;
  if (fpsTime >= 0.5) { $('stats').innerHTML = `${Math.round(fpsFrames / fpsTime)} fps<span class="cnt">${trees.on ? ` · ${vegetation?.count ?? 0} 🌲` : ''}${grassState.on ? ` · ${Math.round((grass?.drawn ?? 0) / 1000)}k 🌱` : ''}</span>`; fpsFrames = 0; fpsTime = 0; }
  requestAnimationFrame(frame);
}


// ---- The relief generator: numbers, a preview, and the terrain following live ----

const PREVIEW = 160;
/** What the panel shows; it becomes `gen` when it reaches the terrain. */
let draft: GenSettings = { ...gen };
let draftImage: Heightmap | null = null;
let genOpen = false;
let genPixels: ImageData | null = null;
let previewQueued = false;
/** A live generation is one undo step: it stays open while the numbers move, and closes on the next other action. */
let genStroke: { gen: GenSettings; image: Heightmap | null; area: Area; cleared: boolean } | null = null;
let genDirty = false, liveTimer = 0, previewTimer = 0;
/** How long after a number is let go the terrain follows, and how long the preview waits while one moves. */
const LIVE_DELAY = 350, PREVIEW_IDLE = 160;
const genView = $('genView') as HTMLCanvasElement;
const genCtx = genView.getContext('2d')!;
const genLive = $('genLive') as HTMLInputElement;
const genGrey = $('genGrey') as HTMLInputElement;
const genSeed = $('genSeed') as HTMLInputElement;
/** Only the noise has these: an image does not. */
const NOISE_ONLY: (keyof GenSettings)[] = ['octaves', 'persistence', 'ridges', 'sharpness'];

function openGen(): void {
  closeMenu();
  closeGrassEd();
  if (walking) setWalking(false);
  draft = { ...gen };
  draftImage = genImage;
  genOpen = true;
  $('gen').classList.add('open');
  document.body.classList.add('gen');
  syncGenInputs();
  queuePreview();
}

function closeGen(): void {
  if (!genOpen) return;
  settleGen();
  genOpen = false;
  $('gen').classList.remove('open');
  document.body.classList.remove('gen');
}

/** Writes the draft into every chunk (opening the undo step the first time). */
function applyDraft(): void {
  if (!genStroke) {
    endStroke();
    cancelRamp();
    // Painting made for the old relief would lie on the new one: cleared (its
    // own undo step), so the rules paint the new ground by height and slope.
    const cleared = isPainted();
    if (cleared) { terrain.clearPainting(); hint('Pintura limpa: as regras pintam o relevo novo · ↶ Anular duas vezes repõe-na'); }
    genStroke = { gen, image: genImage, area: genArea, cleared };
    terrain.beginStroke('heights');
    for (const c of terrain.grid.all()) terrain.history.save(c);
  }
  gen = { ...draft };
  genImage = draftImage;
  genArea = Heightmaps.areaOf(terrain.grid);
  TerrainRelief.generateFrom(terrain.grid, reliefAt());
  genDirty = false;
}

function isPainted(): boolean {
  for (const c of terrain.grid.all()) if (c.splat[0].some((v) => v) || c.splat[1].some((v) => v)) return true;
  return false;
}

/** Finishes a live generation: what is on the terrain becomes one undo step. */
function settleGen(): void {
  if (liveTimer) { clearTimeout(liveTimer); liveTimer = 0; }
  if (genDirty && genLive.checked) applyDraft();
  genDirty = false;
  if (genStroke) { genStroke = null; terrain.endStroke(); }
}

/** The numbers changed: the preview at once, the terrain as often as it can keep up. */
/**
 * The numbers changed. While a slider moves nothing heavy runs: the preview
 * waits for the finger to rest, the terrain for it to let go (`released`).
 */
function draftChanged(released = true): void {
  clearTimeout(previewTimer);
  previewTimer = window.setTimeout(queuePreview, released ? 0 : PREVIEW_IDLE);
  if (!genLive.checked) return;
  genDirty = true;
  clearTimeout(liveTimer);
  liveTimer = released ? window.setTimeout(() => { liveTimer = 0; if (genDirty) applyDraft(); }, LIVE_DELAY) : 0;
}

function queuePreview(): void {
  if (previewQueued) return;
  previewQueued = true;
  requestAnimationFrame(() => {
    previewQueued = false;
    const area = Heightmaps.areaOf(terrain.grid);
    const t = performance.now();
    const p = preview(TerrainRelief.heightField(draft, area, draftImage), area, PREVIEW, genGrey.checked, water.on ? water.level : null);
    genPixels = new ImageData(p.rgba as unknown as Uint8ClampedArray<ArrayBuffer>, PREVIEW, PREVIEW);
    $('genInfo').textContent = `${Math.round(p.min)} a ${Math.round(p.max)} m · ${Math.round(area.x1 - area.x0)} × ${Math.round(area.z1 - area.z0)} m${draftImage ? ' · da imagem' : ''} · ${Math.round(performance.now() - t)} ms`;
  });
}

/** The preview, with the camera's place and the way it looks. */
function drawGenView(): void {
  if (!genPixels) return;
  genCtx.putImageData(genPixels, 0, 0);
  const a = Heightmaps.areaOf(terrain.grid);
  const k = PREVIEW / (a.x1 - a.x0);
  const x = (orbit.target[0] - TERRAIN_ORIGIN[0] - a.x0) * k, y = (orbit.target[2] - TERRAIN_ORIGIN[1] - a.z0) * ((PREVIEW) / (a.z1 - a.z0));
  genCtx.strokeStyle = 'rgba(255,255,255,.35)';
  genCtx.lineWidth = 1;
  const size = terrain.grid.settings.size * k;
  for (let gx = size; gx < PREVIEW - 1; gx += size) { genCtx.beginPath(); genCtx.moveTo(gx, 0); genCtx.lineTo(gx, PREVIEW); genCtx.stroke(); }
  for (let gy = size; gy < PREVIEW - 1; gy += size) { genCtx.beginPath(); genCtx.moveTo(0, gy); genCtx.lineTo(PREVIEW, gy); genCtx.stroke(); }
  genCtx.strokeStyle = '#2de2ff';
  genCtx.lineWidth = 2;
  genCtx.beginPath();
  genCtx.moveTo(x, y);
  genCtx.lineTo(x - Math.sin(orbit.yaw) * 14, y - Math.cos(orbit.yaw) * 14);
  genCtx.stroke();
  genCtx.fillStyle = '#2de2ff';
  genCtx.beginPath();
  genCtx.arc(x, y, 3.5, 0, Math.PI * 2);
  genCtx.fill();
}

function syncGenInputs(): void {
  genSeed.value = String(draft.seed);
  for (const [key] of SLIDERS) {
    const input = $(`gen-${key}`) as HTMLInputElement;
    input.value = String(draft[key]);
    input.disabled = !!draftImage && NOISE_ONLY.includes(key);
    showValue(key);
  }
  $('genNoImg').hidden = !draftImage;
}

function showValue(key: keyof GenSettings): void {
  const v = draft[key];
  const unit = key === 'scale' || key === 'amplitude' || key === 'base' ? ' m' : '';
  $(`gen-${key}-v`).textContent = (Number.isInteger(v) ? String(v) : v.toFixed(2)) + unit;
}

function buildGenPanel(): void {
  const box = $('genSliders');
  for (const [key, label, min, max, stepBy] of SLIDERS) {
    const row = document.createElement('label');
    row.innerHTML = `<span>${label}</span><input id="gen-${key}" type="range" min="${min}" max="${max}" step="${stepBy}"><output id="gen-${key}-v"></output>`;
    box.appendChild(row);
    const input = row.querySelector('input')!;
    input.oninput = () => { draft = { ...draft, [key]: Number(input.value) }; showValue(key); draftChanged(false); };
    input.onchange = () => draftChanged(true);
  }
  const presets = $('genPresets');
  for (const p of PRESETS) {
    const b = document.createElement('button');
    b.className = 'gbtn';
    b.textContent = p.name;
    b.onclick = () => {
      draft = { ...draft, ...p.settings, seed: draft.seed };
      draftImage = null;
      if (p.water && !water.on) setWater(true, 0);
      syncGenInputs();
      draftChanged();
    };
    presets.appendChild(b);
  }
  genSeed.oninput = () => { draft = { ...draft, seed: Math.max(0, Math.floor(Number(genSeed.value) || 0)) }; draftChanged(false); };
  genSeed.onchange = () => draftChanged(true);
  $('genDice').onclick = () => { draft = { ...draft, seed: Math.floor(Math.random() * 100000) }; syncGenInputs(); draftChanged(); };
  genGrey.onchange = () => queuePreview();
  genLive.onchange = () => { $('genApply').textContent = genLive.checked ? '✓ Feito' : '✓ Aplicar'; if (genLive.checked) draftChanged(); };
  $('genApply').onclick = () => {
    if (!genLive.checked || genDirty || !genStroke) applyDraft();
    settleGen();
    hint('Relevo no terreno · ↶ Anular volta ao de antes');
  };
  $('genReset').onclick = () => {
    if (liveTimer) { clearTimeout(liveTimer); liveTimer = 0; }
    genDirty = false;
    if (genStroke) {
      const before = genStroke;
      genStroke = null;
      terrain.endStroke();
      terrain.undo();
      if (before.cleared) terrain.undo();
      gen = before.gen; genImage = before.image; genArea = before.area;
    }
    draft = { ...gen };
    draftImage = genImage;
    syncGenInputs();
    queuePreview();
  };
  $('genClose').onclick = () => closeGen();
  // A tap on the preview takes the camera there.
  genView.onclick = (e) => {
    const r = genView.getBoundingClientRect(), a = Heightmaps.areaOf(terrain.grid);
    glide = {
      x: TERRAIN_ORIGIN[0] + a.x0 + ((e.clientX - r.left) / r.width) * (a.x1 - a.x0),
      z: TERRAIN_ORIGIN[1] + a.z0 + ((e.clientY - r.top) / r.height) * (a.z1 - a.z0),
    };
  };
  $('genPng').onclick = () => { void exportHeightImage(); };
  $('genRaw').onclick = () => {
    const map = Heightmaps.fromTerrain(terrain.grid);
    if (map) download(new Blob([Heightmaps.toRaw(map) as BlobPart]), `relevo-${map.width}x${map.height}.r16`);
  };
  $('genOpenImg').onclick = () => ($('genFile') as HTMLInputElement).click();
  $('genFile').onchange = (e) => {
    const input = e.target as HTMLInputElement;
    const f = input.files?.[0];
    input.value = '';
    if (f) void openHeightImage(f);
  };
  $('genNoImg').onclick = () => { draftImage = null; draft = { ...draft, amplitude: GEN_DEFAULT.amplitude, base: GEN_DEFAULT.base }; syncGenInputs(); draftChanged(); };
}

function download(blob: Blob, name: string): void {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}

/** The terrain as it is (sculpting included) as a grey PNG: black −64 m, white 192 m, a pixel per vertex. */
async function exportHeightImage(): Promise<void> {
  const map = Heightmaps.fromTerrain(terrain.grid);
  if (!map) return;
  const c = document.createElement('canvas');
  c.width = map.width; c.height = map.height;
  c.getContext('2d')!.putImageData(new ImageData(Heightmaps.toRgba(map) as unknown as Uint8ClampedArray<ArrayBuffer>, map.width, map.height), 0, 0);
  const blob = await new Promise<Blob | null>((ok) => c.toBlob(ok, 'image/png'));
  if (blob) download(blob, `relevo-${map.width}x${map.height}.png`);
}

/** A grey image (or a square .r16) as the relief's source, with the numbers set so the demo's own PNG comes back as it was. */
async function openHeightImage(f: File): Promise<void> {
  try {
    let map: Heightmap;
    if (/\.(r16|raw)$/i.test(f.name)) {
      map = Heightmaps.fromRaw(new Uint8Array(await f.arrayBuffer()));
    } else {
      const bitmap = await createImageBitmap(f);
      const c = document.createElement('canvas');
      c.width = bitmap.width; c.height = bitmap.height;
      const ctx = c.getContext('2d', { willReadFrequently: true })!;
      ctx.drawImage(bitmap, 0, 0);
      map = Heightmaps.smooth(Heightmaps.fromRgba(ctx.getImageData(0, 0, c.width, c.height).data, c.width, c.height));
    }
    const [lo, hi] = terrain.grid.settings.heightRange;
    draftImage = map;
    draft = { ...draft, amplitude: hi - lo, base: (hi + lo) / 2, warp: 0, island: 0 };
    syncGenInputs();
    draftChanged();
    hint(`${f.name}: preto ${lo} m, branco ${hi} m · Altura e Base mudam isso`);
  } catch (err) {
    hint(`Não abriu ${f.name}`);
    report(`[aviso] imagem: ${String(err)}`);
  }
}

// ---- Trees: the engine's vegetation, pines and broadleaves where the grass layer is ----

const TREE_DENSITY = 0.5;
const trees = { on: true, density: TREE_DENSITY };
let vegetation: TerrainVegetationBehaviour | undefined;

function setTrees(on: boolean, density: number): void {
  trees.on = on;
  trees.density = density;
  $('treesBtn').classList.toggle('on', on);
  $('treeBox').style.display = on ? 'flex' : 'none';
  ($('density') as HTMLInputElement).value = String(Math.round(density * 100));
  syncVegetation();
}

/** The vegetation follows the seed, the trees' numbers and the water. */
function syncVegetation(): void {
  if (!vegetation) return;
  vegetation.seed = gen.seed;
  vegetation.density = trees.on ? trees.density : 0;
  vegetation.water = water.on ? water.level : null;
  if (grass) {
    grass.seed = gen.seed;
    grass.density = grassState.on ? grassState.density * GRASS_FULL : 0;
    grass.water = vegetation.water;
    grass.kinds = grassApplied.kinds;
    grass.patches = grassApplied.patches;
  }
}

// ---- Grass: the engine's, near the camera ----

/** Tufts a square metre at full density (less on slow devices). */
let GRASS_FULL = 8;
const grassState: { on: boolean; density: number; kinds: GrassKind[]; patches: number } = { on: true, density: 0.7, kinds: [structuredClone(GRASSES[0])], patches: 0.7 };
let grass: TerrainGrassBehaviour | undefined;
/** What the grass shows: the editor's kinds, copied a moment after a control is let go. */
let grassApplied = { kinds: structuredClone(grassState.kinds), patches: grassState.patches };

function setGrass(on: boolean, density: number): void {
  grassState.on = on;
  grassState.density = density;
  $('grassBtn').classList.toggle('on', on);
  $('grassBox').style.display = on ? 'flex' : 'none';
  ($('grassDensity') as HTMLInputElement).value = String(Math.round(density * 100));
  syncVegetation();
}

// ---- The grass editor: kinds of grass, their shape and colours ----

let grassEdOpen = false;
/** The kind being edited (index into grassState.kinds, which the panel edits; the grass gets a copy once a control is let go). */
let geKind = 0;
let geApplyTimer = 0;
const geView = $('geView') as HTMLCanvasElement;
const geCtx = geView.getContext('2d')!;
const GE_SLIDERS: [string, string, number, number, number, string][] = [
  ['tuft.blades', 'Folhas', 1, 20, 1, ''],
  ['tuft.segments', 'Segmentos', 2, 6, 1, ''],
  ['height', 'Altura', 0.05, 1.5, 0.01, ' m'],
  ['width', 'Largura', 0.1, 0.9, 0.01, ' m'],
  ['tuft.spread', 'Espalhar', 0, 1, 0.01, ''],
  ['tuft.lean', 'Curvar', 0, 1.5, 0.01, ''],
  ['tuft.droop', 'Cair', 0, 1, 0.01, ''],
  ['blade', 'Espessura', 0.005, 0.08, 0.001, ' m'],
  ['tuft.heightVariation', 'Variação', 0, 0.8, 0.01, ''],
  ['tipShade', 'Base escura', 0, 0.9, 0.01, ''],
  ['tipAmount', 'Tom pontas', 0, 1, 0.01, ''],
  ['weight', 'Proporção', 0, 5, 0.1, ''],
];

const getPath = (o: any, path: string) => path.split('.').reduce((a, k) => a?.[k], o);
function setPath(o: any, path: string, v: number): void {
  const keys = path.split('.');
  const last = keys.pop()!;
  keys.reduce((a, k) => a[k], o)[last] = v;
}
const toHex = (c: number[]) => '#' + c.map((v) => Math.round(Math.min(Math.max(v, 0), 1) * 255).toString(16).padStart(2, '0')).join('');
const fromHex = (h: string): [number, number, number] => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as [number, number, number];

function setGrassKinds(kinds: GrassKind[], patches: number): void {
  grassState.kinds = structuredClone(kinds);
  grassState.patches = patches;
  grassApplied = { kinds: structuredClone(kinds), patches };
  geKind = Math.min(geKind, grassState.kinds.length - 1);
  if (grassEdOpen) syncGrassEditor();
}

function openGrassEd(): void {
  closeMenu();
  closeGen();
  if (walking) setWalking(false);
  grassEdOpen = true;
  $('grassEd').classList.add('open');
  document.body.classList.add('gen');
  syncGrassEditor();
  hint('Aproxima a câmara para ver a relva no terreno');
}

function closeGrassEd(): void {
  if (!grassEdOpen) return;
  grassEdOpen = false;
  $('grassEd').classList.remove('open');
  document.body.classList.remove('gen');
}

/** The grass gets the kinds a moment after a control is let go (it makes the tiles again). */
function grassKindsChanged(released: boolean): void {
  clearTimeout(geApplyTimer);
  if (released) geApplyTimer = window.setTimeout(() => { grassApplied = { kinds: structuredClone(grassState.kinds), patches: grassState.patches }; }, 350);
}

function buildGrassEditor(): void {
  const box = $('geSliders');
  for (const [path, label, min, max, stepBy] of GE_SLIDERS) {
    const row = document.createElement('label');
    row.innerHTML = `<span>${label}</span><input data-path="${path}" type="range" min="${min}" max="${max}" step="${stepBy}"><output></output>`;
    box.appendChild(row);
    const input = row.querySelector('input')!;
    input.oninput = () => { setPath(grassState.kinds[geKind], path, Number(input.value)); showGeValue(row); syncKindChips(); };
    input.onchange = () => grassKindsChanged(true);
  }
  const mix = document.createElement('label');
  mix.innerHTML = '<span>Manchas</span><input id="gePatches" type="range" min="0" max="1" step="0.01"><output></output>';
  $('geMix').appendChild(mix);
  const patches = mix.querySelector('input')!;
  patches.oninput = () => { grassState.patches = Number(patches.value); mix.querySelector('output')!.textContent = patches.value; };
  patches.onchange = () => grassKindsChanged(true);
  $('geMix').style.cssText = 'display:grid;gap:3px';
  mix.style.cssText = 'display:grid;grid-template-columns:80px 1fr 50px;align-items:center;gap:6px';
  for (const p of GRASSES) {
    const b = document.createElement('button');
    b.className = 'gbtn';
    b.textContent = p.name;
    b.title = `A forma e as cores de ${p.name}`;
    b.onclick = () => {
      const k = grassState.kinds[geKind];
      grassState.kinds[geKind] = { ...structuredClone(p), name: k.name, weight: k.weight };
      syncGrassEditor();
      grassKindsChanged(true);
    };
    $('gePresets').appendChild(b);
  }
  const add = $('geAdd') as HTMLSelectElement;
  add.innerHTML = '<option value="">+ Juntar tipo…</option>' + GRASSES.map((p, i) => `<option value="${i}">${p.name}</option>`).join('');
  add.onchange = () => {
    const p = GRASSES[Number(add.value)];
    add.value = '';
    if (!p || grassState.kinds.length >= 6) return;
    const names = new Set(grassState.kinds.map((k) => k.name));
    let name = p.name, n = 2;
    while (names.has(name)) name = `${p.name} ${n++}`;
    grassState.kinds.push({ ...structuredClone(p), name });
    geKind = grassState.kinds.length - 1;
    syncGrassEditor();
    grassKindsChanged(true);
  };
  $('geRemove').onclick = () => {
    if (grassState.kinds.length < 2) return;
    grassState.kinds.splice(geKind, 1);
    geKind = Math.max(0, geKind - 1);
    syncGrassEditor();
    grassKindsChanged(true);
  };
  const name = $('geName') as HTMLInputElement;
  name.oninput = () => { grassState.kinds[geKind].name = name.value || 'Relva'; syncKindChips(); };
  name.onchange = () => grassKindsChanged(true);
  const color = $('geColor') as HTMLInputElement, tip = $('geTip') as HTMLInputElement;
  color.oninput = () => { grassState.kinds[geKind].color = fromHex(color.value); syncKindChips(); };
  tip.oninput = () => { grassState.kinds[geKind].tipColor = fromHex(tip.value); };
  color.onchange = tip.onchange = () => grassKindsChanged(true);
  $('geClose').onclick = () => closeGrassEd();
}

function showGeValue(row: HTMLElement): void {
  const input = row.querySelector('input')!, spec = GE_SLIDERS.find((g) => g[0] === input.dataset.path)!;
  const v = Number(input.value);
  row.querySelector('output')!.textContent = (Number.isInteger(v) ? String(v) : v.toFixed(2)) + spec[5];
}

function syncKindChips(): void {
  const box = $('geKinds');
  box.innerHTML = '';
  grassState.kinds.forEach((k, i) => {
    const b = document.createElement('button');
    b.className = 'gbtn' + (i === geKind ? ' on' : '');
    b.innerHTML = `<span class="sw" style="background:${toHex(k.color)}"></span>${k.name.replace(/[<&]/g, '')}`;
    b.onclick = () => { geKind = i; syncGrassEditor(); };
    box.appendChild(b);
  });
  ($('geRemove') as HTMLButtonElement).disabled = grassState.kinds.length < 2;
}

function syncGrassEditor(): void {
  const k = grassState.kinds[geKind];
  syncKindChips();
  ($('geName') as HTMLInputElement).value = k.name;
  ($('geColor') as HTMLInputElement).value = toHex(k.color);
  ($('geTip') as HTMLInputElement).value = toHex(k.tipColor);
  document.querySelectorAll<HTMLInputElement>('#geSliders input').forEach((input) => {
    input.value = String(getPath(k, input.dataset.path!) ?? 0);
    showGeValue(input.parentElement!);
  });
  const patches = $('gePatches') as HTMLInputElement;
  patches.value = String(grassState.patches);
  patches.parentElement!.querySelector('output')!.textContent = patches.value;
}

let geMesh: { key: string; mesh: ReturnType<typeof GrassTiles.tuft> } | null = null;

/** The kind from the side: three tufts swaying, coloured as on the terrain. */
function drawGrassPreview(time: number): void {
  const k = grassState.kinds[geKind];
  if (!k) return;
  const tuft = k.blade ? { ...k.tuft, bladeWidth: k.blade / 2 / k.width } : k.tuft, key = JSON.stringify(tuft);
  if (geMesh?.key !== key) geMesh = { key, mesh: GrassTiles.tuft(tuft) };
  const m = geMesh.mesh, W = geView.width, H = geView.height;
  const sky = geCtx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#9cc4e4'); sky.addColorStop(1, '#d9e8f0');
  geCtx.fillStyle = sky;
  geCtx.fillRect(0, 0, W, H);
  // The scale follows the kind's height, so short grass is not lost.
  const ground = H - 18, ppm = (H - 30) / Math.max(0.35, k.height * 1.15);
  geCtx.fillStyle = '#5a4a32';
  geCtx.fillRect(0, ground, W, H - ground);
  const tris: { pts: number[]; z: number; v: number }[] = [];
  [-1, 0, 1].forEach((t, n) => {
    const cx = W / 2 + t * W * 0.3, turn = n * 2.1 + 0.4, cs = Math.cos(turn), sn = Math.sin(turn);
    for (let i = 0; i < m.indices.length; i += 3) {
      const pts: number[] = [];
      let z = 0, v = 0;
      for (let j = 0; j < 3; j++) {
        const q = m.vertices[m.indices[i + j]], uv = m.uvs[m.indices[i + j]][1];
        const x = (q[0] * cs - q[2] * sn) * k.width, zz = (q[0] * sn + q[2] * cs) * k.width;
        const sway = (Math.sin(time * 1.6 + n * 1.7) * 0.7 + Math.sin(time * 3.7 + n) * 0.3) * 0.08 * uv * uv;
        pts.push(cx + (x + sway) * ppm, ground - q[1] * k.height * ppm);
        z += zz; v += uv;
      }
      tris.push({ pts, z: z / 3, v: v / 3 });
    }
  });
  tris.sort((a, b) => b.z - a.z);
  for (const t of tris) {
    const shade = (1 - k.tipShade) + k.tipShade * t.v, mixTip = t.v * t.v * k.tipAmount, depth = 0.85 + 0.15 * Math.max(-1, Math.min(1, -t.z * 3));
    const c = k.color.map((c0, i) => (c0 * shade * (1 - mixTip) + k.tipColor[i] * mixTip) * depth);
    geCtx.fillStyle = toHex(c);
    geCtx.beginPath();
    geCtx.moveTo(t.pts[0], t.pts[1]); geCtx.lineTo(t.pts[2], t.pts[3]); geCtx.lineTo(t.pts[4], t.pts[5]);
    geCtx.closePath();
    geCtx.fill();
  }
  geCtx.fillStyle = 'rgba(0,0,0,.45)';
  geCtx.font = '11px system-ui';
  geCtx.fillText(`${k.height.toFixed(2)} m`, 6, 14);
}

buildGenPanel();
buildGrassEditor();
setTrees(trees.on, trees.density);
setGrass(grassState.on, grassState.density);
setTool('view');
void start();
