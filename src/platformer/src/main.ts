// Omega Run: Bit, a small robot, runs and jumps to the flag at the end of each
// level. Side-on 3D, the hero's own physics on a tile grid, keyboard and touch.
import {
  Camera, CanvasViewport, DefaultResourceLoader, DependencyManager, Engine, RenderPipelineSettings, Resources, Scene,
  ToneMapping,
} from 'omega-game-engine';
import type { Background } from 'omega-game-engine';
import { vec3 } from 'gl-matrix';
import { Bot, botInput, makeBot } from './bot';
import { CameraState, followHero, makeCamera, VIEW } from './camera';
import { Controls } from './input';
import { LEVELS } from './levels';
import { LevelSpec } from './level';
import { THEMES } from './themes';
import { Sound, Sfx } from './sound';
import { Music, TuneName } from './music';
import { dressEffects, Effects } from './effects';
import { clipFor } from './bit';
import { dressGoal, dressHero, dressLevel, dressWorld, FLAG_BOTTOM, FLAG_TOP, GoalLook, HeroLook, LevelLook } from './look';
import { STEP } from './physics';
import { dressThings, ThingsLook } from './things';
import { makeWorld, nextTry, stepWorld, World } from './world';
import { loadProgress, recordClear, saveProgress, totals, unlocked } from './progress';
import { Act, diamonds, GameUi, loadDisplayFont, ScreenName } from './ui';

/** The page has the canvas and the first loading bar, before there is an engine to draw one. */
const $ = (id: string) => document.getElementById(id)!;
const canvas = $('view') as HTMLCanvasElement;
const params = new URLSearchParams(location.search);
const debug = params.has('debug');

/** map: choosing a level; play; dead: the hero pops up and falls, then the next try; over: no lives left; clear: the flag. */
type State = 'loading' | 'map' | 'play' | 'dead' | 'over' | 'clear' | 'pause' | 'end';
let state: State = 'loading';
let stateTime = 0;

const gl = canvas.getContext('webgl2', { antialias: true })!;
if (!gl) { $('load-text').textContent = 'Este browser não tem WebGL 2.'; throw new Error('No WebGL 2'); }
new DependencyManager().registerDependencies();
Resources.setLoader(new DefaultResourceLoader(async (uri) => uri));
Resources.for(gl);
/** What shows where nothing is drawn: the level's colour. */
let background: Background = [0.6, 0.82, 1, 1];

/** The camera: this far in front of the play plane, looking slightly down. */
const VIEW_DISTANCE = 15;
const VIEW_RISE = 1.6;
const camera = new Camera();
camera.name = 'Side camera';
camera.fieldOfView = 40;
camera.nearPlane = 0.1;
camera.farPlane = 200;
camera.initialize();
Camera.setMainCamera(camera);

/** With touch buttons on screen, the view sits lower so they never cover the hero (m). */
let touchShift = 0;
/** Half the width and height (m) the camera sees on the play plane. */
let halfWidth = 8;
const halfHeight = Math.tan((camera.fieldOfView * Math.PI) / 360) * VIEW_DISTANCE;
/** How high (m) above the look point the hero's head may go, below the HUD. */
let topRoom = Infinity;
/** The interface, of the scene being shown. */
let ui: GameUi | undefined;
function measureTop(): void {
  const hudM = ((ui?.hud.bottom ?? 46) / Math.max(1, canvas.clientHeight)) * 2 * halfHeight;
  topRoom = halfHeight - touchShift - hudM - 0.3;
}
/**
 * The share of the screen's pixel density drawn at: it steps down when the
 * frame rate stays low (slower phones) and never goes back up in a session.
 */
let renderScale = 1;
function resize(): void {
  const dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 2) * renderScale);
  const w = Math.max(1, Math.round(canvas.clientWidth * dpr)), h = Math.max(1, Math.round(canvas.clientHeight * dpr));
  if (canvas.width === w && canvas.height === h) return;
  canvas.width = w; canvas.height = h;
  gl.viewport(0, 0, w, h);
  CanvasViewport.rendererWidth = w;
  CanvasViewport.rendererHeight = h;
  camera.aspectRatio = w / h;
  camera.updateProjectionMatrix();
  halfWidth = halfHeight * camera.aspectRatio;
  ui?.resize(canvas.clientWidth, canvas.clientHeight);
  measureTop();
}
window.addEventListener('resize', resize);
resize();

const controls = new Controls();
let world: World;
let cam: CameraState;
let levelLook: LevelLook;
let thingsLook: ThingsLook;
let heroLook: HeroLook;
let goalLook: GoalLook;
let effects: Effects;
/** Camera shake (m), easing away. */
let shake = 0;
/** Bit's drawn size (1 small, BIG_SCALE big); while growing or shrinking it flickers between the two. */
const BIG_SCALE = 1.6;
let sizeFrom = 1, sizeTo = 1, sizeTime = 1;
/** At the flag: how far down the pole Bit has slid (m), and the flag's fall. */
const SLIDE_SPEED = 7;
let slide = { from: 0, done: false, hop: -1, x0: 0, y0: 0 };
/** The hop off the base after sliding down (s). */
const HOP_TIME = 0.45;
let clock = 0;
/** The hero's fall after dying: height and speed above where it died. */
let deathFall = { y: 0, vy: 0 };
/** The hero's look: turn (degrees) and squash (1 = none). */
let yaw = 60, squash = 1;
let accumulator = 0;
/** The bot plays instead of the controls (tests, and the title screen later). */
let autoplay: Bot | null = params.has('auto') ? makeBot() : null;
/** For measuring: when the last jump was pressed and when the hero left the ground (ms). */
const timing = { pressed: 0, jumped: 0 };

/** What has been done on each level, kept in the browser. `?unlock` opens every level. */
const store = (() => { try { return window.localStorage; } catch { return null; } })();
const progress = loadProgress(store, LEVELS.length);
const allOpen = params.has('unlock');
const isOpen = (i: number) => allOpen || unlocked(progress, i);
/** The title screen: the bot plays the first level behind it. */
let demo = false;

/** Sound and music, and whether each is on (kept in the browser). */
const SETTINGS_KEY = 'omega-run-settings';
const settings = (() => {
  try { return { sound: true, music: true, ...JSON.parse(store?.getItem(SETTINGS_KEY) ?? '{}') }; } catch { return { sound: true, music: true }; }
})();
const sound = new Sound();
const music = new Music(() => sound.context());
sound.setMuted(!settings.sound);
music.muted = !settings.music;
const sfx = (s: Sfx) => { if (!demo) sound.play(s); };
/** A short buzz on phones that have it (hurt, a boss hit). */
const buzz = (ms: number) => { if (touchOn && !demo) try { navigator.vibrate?.(ms); } catch { /* not allowed */ } };

/** The tune for where the player is: the boss's in a fight, the world's otherwise; on the map, the picked world's. */
function tuneNow(): TuneName {
  if (state === 'map' || state === 'end') return LEVELS[picked].theme ?? 'meadow';
  const b = world?.boss;
  if (b && b.state !== 'idle' && b.state !== 'down' && b.state !== 'gone' && !demo) return 'boss';
  return world?.level.theme ?? 'meadow';
}
function updateMusic(): void {
  if (!sound.context()) return;
  if (state === 'over' || (state === 'clear' && !demo)) { music.stop(); return; }
  music.play(tuneNow());
  music.duck(state === 'pause');
}
function saveSettings(): void {
  try { store?.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch { /* keep playing */ }
  ui?.settings(settings);
}
/** The boss arena (columns): from the gate that closes behind Bit to past the gate ahead. */
let arena: { left: number; right: number } | null = null;
/** The level being played (index into LEVELS), and the one picked on the map. */
let current = -1;
let picked = 0;

function setState(s: State): void {
  state = s;
  stateTime = 0;
  const playing = s === 'play' || s === 'dead' || s === 'clear' || s === 'over';
  const own: Partial<Record<State, ScreenName>> = { map: 'map', pause: 'pause', end: 'end', over: 'banner' };
  if (s === 'over') {
    ui?.banner.set({
      title: 'Fim do jogo', score: world.score,
      main: 'Tentar outra vez', onMain: () => act('retry'), other: 'Mapa', onOther: () => act('map'),
    });
  }
  ui?.show(demo && playing ? 'title' : own[s] ?? null, { hud: !demo && (playing || s === 'pause'), touch: !demo && playing });
  updateMusic();
  if (s === 'over' && !demo) sfx('gameOver');
}

function showClearBanner(): void {
  if (demo) { restart(); return; }
  const last = current === LEVELS.length - 1, big = world.bigCoins.map((c) => c.taken);
  ui!.banner.set({
    title: 'Nível completo!', score: world.score, flag: world.flag?.points, big: diamonds(big),
    main: 'Continuar', onMain: () => act(last ? 'end' : 'next'), other: 'Repetir', onOther: () => act('retry'),
  });
  ui!.show('banner', { hud: true, touch: false });
  recordClear(progress, current, world.score, big);
  saveProgress(store, progress);
}

/** After the last level: the totals, and the way back. */
function showEnd(): void {
  const t = totals(progress);
  ui!.end.set([`${t.done}/${LEVELS.length}`, `${t.big}/${t.bigOf}`, String(t.score)]);
  setState('end');
}

function pause(): void {
  if (state !== 'play' || demo) return;
  controls.clear();
  setState('pause');
}

function resume(): void {
  if (state !== 'pause') return;
  controls.clear();
  state = 'play';
  setState('play');
}

/** Starts a try: a fresh world (or the next try after a death), the camera on the hero. */
function begin(w: World): void {
  world = w;
  cam = makeCamera(w.hero.body.x, w.hero.body.y, halfWidth);
  accumulator = 0;
  controls.clear();
  if (autoplay) autoplay = makeBot();
  sizeFrom = sizeTo = 1; sizeTime = 1;
  deathFall = { y: 0, vy: 0 };
  goalLook.setFlag(1);
  thingsLook.hide();
  effects.hide();
  shake = 0;
  const gates: number[] = [];
  for (let x = 0; x < w.level.width; x++) for (let y = 0; y < w.level.height; y++) if (w.level.tiles[x][y] === 'gate') gates.push(x);
  arena = w.backGates.length && gates.length ? { left: w.backGates[0].x, right: Math.max(...gates) + 1 } : null;
  setState('play');
}

/** The level from its start: three lives, no checkpoint. */
function restart(): void {
  begin(makeWorld(LEVELS[current]));
}

/**
 * Builds the scene for a level and starts it. The old one stays, behind its
 * loading screen, until the new one is ready.
 */
async function loadLevel(index: number): Promise<void> {
  setState('loading');
  const spec: LevelSpec = LEVELS[index];
  ui?.loading.show(spec.name);
  await loaded(0.1, 'A montar o nível…');
  const w = makeWorld(spec);
  const theme = THEMES[w.level.theme];
  if (current === index && world) { begin(w); ui!.loading.root.active = false; return; }
  const next = new Scene();
  next.name = spec.name;
  levelLook = await dressLevel(gl, next, w.level);
  thingsLook = await dressThings(gl, next, w);
  await loaded(0.5, 'A pintar o céu…');
  await dressWorld(gl, next, w.level.width, w.level.theme);
  goalLook = await dressGoal(gl, next, w.level.goal.x, w.level.goal.y);
  await loaded(0.75, 'A acordar o Bit…');
  heroLook = await dressHero(gl, next);
  const earth = theme.earth[1];
  effects = await dressEffects(gl, next, [1, 3, 5].map((i) => 0.35 + 0.65 * parseInt(earth.slice(i, i + 2), 16) / 255));
  ui = new GameUi(gl, next, { levelName: spec.name, touch: touchOn, debug, settings, actions: { act, pause, play, picked: focusLevel }, controls });
  next.setGlRenderingContext(gl);
  engine.loadScene(next);
  scene.destroy();
  scene = next;
  const pipeline = next.renderPipeline.settings;
  pipeline.toneMapping = ToneMapping.ACES;
  pipeline.applyQuality(quality);
  next.isRunning = true;
  background = [...theme.clear, 1];
  document.body.style.background = theme.page;
  current = index;
  ui.resize(canvas.clientWidth, canvas.clientHeight);
  measureTop();
  begin(w);
  $('loading').classList.add('done');
}

/** The world map: three worlds of three levels; the picked one glows. */
function showMap(): void {
  ui!.map.set(progress, isOpen, picked);
  setState('map');
}

/** The map's focus moved: the music goes with it. */
function focusLevel(i: number): void {
  picked = i;
  updateMusic();
}

function pick(i: number): void {
  picked = Math.max(0, Math.min(LEVELS.length - 1, i));
  showMap();
  updateMusic();
}

function play(i: number): void {
  if (!isOpen(i)) return;
  picked = i;
  if (demo) leaveDemo();
  loadLevel(i).catch((err) => { ui?.loading.progress(0, `Erro: ${err?.message ?? err}`); console.error(err); });
}

function step(): void {
  const input = autoplay ? botInput(autoplay, world, STEP) : controls.read();
  if (input.jumpPressed) timing.pressed = performance.now();
  stepWorld(world, input, cam.x + halfWidth);
  const hero = world.hero, b = hero.body;
  const fallSpeed = -b.vy;
  for (const e of world.events) {
    if (e.type === 'jump') {
      timing.jumped = performance.now(); squash = 1.25; sfx('jump');
      effects.burst('dust', b.x, b.y, { n: 4, speed: 2.5, up: 0.2, life: 0.35, size: 0.12, gravity: 4 });
    } else if (e.type === 'land') {
      squash = 0.75; sfx('land');
      effects.burst('dust', b.x, b.y, { n: 5, speed: 3, up: 0.1, life: 0.4, size: 0.14, gravity: 3 });
    } else if (e.type === 'stomp' || e.type === 'kick') {
      squash = 1.2; sfx(e.type);
      effects.burst('star', e.x, e.y, { n: 6, speed: 5, up: 0.6, life: 0.45, size: 0.12 });
    } else if (e.type === 'knock') sfx('kick');
    else if (e.type === 'bump') { thingsLook.bump(e.x, e.y, e.tile === 'bonus'); if (e.tile !== 'bonus') sfx('bump'); }
    else if (e.type === 'break') { thingsLook.breakAt(e.x, e.y); sfx('break'); shake = Math.max(shake, 0.12); }
    else if (e.type === 'coin') { sfx('coin'); effects.burst('gold', e.x, e.y, { n: 4, speed: 3, up: 0.8, life: 0.4, size: 0.1, gravity: 6 }); }
    else if (e.type === 'big') { sfx('big'); effects.burst('gold', e.x, e.y, { n: 16, speed: 6, up: 0.5, life: 0.8, size: 0.14, gravity: 8 }); }
    else if (e.type === 'item') sfx('item');
    else if (e.type === 'power') { sfx('power'); effects.burst('gold', e.x, e.y + 0.4, { n: 10, speed: 5, up: 0.7, life: 0.6, size: 0.12 }); }
    else if (e.type === 'shoot') sfx('shoot');
    else if (e.type === 'fizzle') { sfx('fizzle'); effects.burst('gold', e.x, e.y, { n: 4, speed: 3, life: 0.25, size: 0.08 }); }
    else if (e.type === 'oneUp') sfx('oneUp');
    else if (e.type === 'checkpoint') { sfx('checkpoint'); effects.burst('teal', e.x, e.y + 2, { n: 12, speed: 5, up: 0.8, life: 0.9, size: 0.12, gravity: 8 }); }
    else if (e.type === 'crumble') sfx('shake');
    else if (e.type === 'die') { sfx('die'); shake = Math.max(shake, 0.25); buzz(80); }
    else if (e.type === 'clear') { sfx('clear'); effects.burst('teal', e.x, e.y + 1, { n: 16, speed: 7, up: 0.9, life: 1.2, size: 0.13, gravity: 9 }); }
    else if (e.type === 'bossWake') { sfx('gate'); shake = Math.max(shake, 0.2); }
    else if (e.type === 'bossHit') {
      sfx('bossHit'); shake = Math.max(shake, 0.3); buzz(50);
      effects.burst('pink', e.x, e.y, { n: 12, speed: 7, up: 0.7, life: 0.6, size: 0.15 });
      effects.burst('star', e.x, e.y, { n: 6, speed: 5, up: 0.8, life: 0.5, size: 0.12 });
    } else if (e.type === 'bossDown') {
      sfx('bossDown'); shake = Math.max(shake, 0.6); buzz(150);
      effects.burst('pink', e.x, e.y - 0.8, { n: 20, speed: 10, up: 0.5, life: 1, size: 0.2 });
      effects.burst('gold', e.x, e.y - 0.8, { n: 16, speed: 8, up: 0.7, life: 1.2, size: 0.14 });
    } else if (e.type === 'boss') {
      if (e.what === 'thud') {
        sfx('thud'); shake = Math.max(shake, 0.3);
        effects.burst('dust', e.x, e.y, { n: 10, speed: 5, up: 0.15, life: 0.6, size: 0.22, gravity: 3 });
      } else if (e.what === 'shoot') sfx('bossShot');
      else if (e.what === 'drop') sfx('drop');
    } else if (e.type === 'grow' || e.type === 'shrink') {
      sizeFrom = e.type === 'grow' ? 1 : BIG_SCALE; sizeTo = e.type === 'grow' ? BIG_SCALE : 1; sizeTime = 0;
      if (e.type === 'shrink') { sfx('shrink'); buzz(40); }
    }
    if (e.type === 'bossWake' || e.type === 'bossDown') updateMusic();
  }
  if (world.events.some((e) => e.type === 'land') && fallSpeed > 18) shake = Math.max(shake, 0.08);
  if (world.dead) {
    deathFall = { y: 0, vy: b.y < -1 ? 0 : 13 };
    setState('dead');
    return;
  }
  // The camera never goes back, so neither can the hero.
  const left = cam.x - halfWidth + b.w / 2;
  if (b.x < left) { b.x = left; if (b.vx < 0) b.vx = 0; }
  const ridden = hero.riding >= 0 ? world.platforms[hero.riding] : null;
  const boss = world.boss;
  const fight = !!arena && !!boss && boss.state !== 'idle' && boss.state !== 'down' && boss.state !== 'gone';
  followHero(cam, b, halfWidth, world.level.width, STEP, world.level.start.y + VIEW.above, topRoom, b.h, fight || (!!ridden && ridden.dx < 0));
  if (fight) {
    // In the boss's arena the camera may go back and forth, but keeps to the arena.
    const lo = arena!.left + halfWidth, hi = Math.max(lo, arena!.right + 0.5 - halfWidth);
    cam.x = Math.min(hi, Math.max(lo, cam.x));
    cam.minX = Math.min(cam.minX, cam.x);
  }
  if (world.cleared) {
    // Hold on to the pole (or, touching it below the top of its base, stand beside the base).
    const base = world.level.goal.y + 1;
    b.x = world.level.goal.x - (b.y >= base ? 0.06 : 0.52) - b.w / 2;
    slide = { from: b.y, done: false, hop: -1, x0: 0, y0: 0 };
    setState('clear');
  }
}

function update(dt: number): void {
  stateTime += dt;
  if (!world || state === 'map' || state === 'loading' || state === 'end') return;
  if (state === 'play') {
    accumulator += dt;
    let n = 0;
    while (accumulator >= STEP && n++ < 24 && state === 'play') { step(); accumulator -= STEP; }
  } else if (state === 'clear') {
    // Slide down the pole with the flag to the top of its base, hop off to the far side, celebrate, then the banner.
    const b = world.hero.body, foot = world.level.goal.y, base = foot + 1;
    if (slide.hop < 0) {
      b.y = Math.max(Math.min(base, slide.from), b.y - SLIDE_SPEED * dt);
      // The flag comes down with Bit (it is a little below Bit's feet at the top).
      goalLook.setFlag(Math.min(1, Math.max(0, (b.y - foot - FLAG_BOTTOM) / (FLAG_TOP - FLAG_BOTTOM))));
      if (b.y <= Math.min(base, slide.from) + 1e-9) { slide.hop = 0; slide.x0 = b.x; slide.y0 = b.y; goalLook.setFlag(0); }
    } else if (!slide.done) {
      slide.hop += dt;
      const k = Math.min(1, slide.hop / HOP_TIME);
      b.x = slide.x0 + (world.level.goal.x + 0.6 + b.w / 2 - slide.x0) * k;
      b.y = slide.y0 + (foot - slide.y0) * k + 1.6 * Math.sin(Math.PI * k);
      if (k >= 1) { slide.done = true; stateTime = 0; b.onGround = true; b.vx = 0; squash = 0.75; }
    } else if (stateTime > 1.2 && !ui!.banner.shown) showClearBanner();
    followHero(cam, b, halfWidth, world.level.width, dt, world.level.start.y + VIEW.above, topRoom, b.h);
  } else if (state === 'dead') {
    // A hop up, then down out of the picture; then the next try, or the end.
    if (stateTime > 0.35) { deathFall.vy -= 40 * dt; deathFall.y += deathFall.vy * dt; }
    if (stateTime > 2) {
      const next = nextTry(world);
      if (next) begin(next); else if (demo) restart(); else setState('over');
    }
  }
  const hero = world.hero;
  clock += dt;
  // The hero's look eases towards where it faces, and springs back from a squash.
  const sliding = state === 'clear' && !slide.done;
  const faceYaw = state === 'dead' ? 0 : sliding ? (slide.hop < 0 ? 90 : 60) : state === 'clear' ? 20 : hero.facing * 60;
  yaw += (faceYaw - yaw) * (1 - Math.exp(-dt * 14));
  squash += (1 - squash) * (1 - Math.exp(-dt * 10));
  // Growing or shrinking: flicker between the sizes for 0.6 s.
  sizeTime += state === 'play' ? dt : 0;
  const size = sizeTime >= 0.6 ? sizeTo : Math.floor(sizeTime / 0.1) % 2 ? sizeTo : sizeFrom;
  heroLook.place(hero.body.x, hero.body.y + (state === 'dead' ? deathFall.y : 0), yaw, squash, size);
  const b = hero.body;
  const pose = sliding
    ? { clip: 'Jump' as const, speed: 1 }
    : clipFor({ onGround: b.onGround, vx: b.vx, vy: b.vy, dead: state === 'dead', won: state === 'clear' });
  heroLook.animate(pose.clip, pose.speed);
  heroLook.tint(world.power, world.star, clock);
  // Blinking while hurt.
  const blink = state === 'play' && world.hurt > 0 && Math.floor(world.hurt / 0.07) % 2 === 0;
  heroLook.setVisible(state !== 'over' && hero.body.y + deathFall.y > -4 && !blink);
  levelLook.showAround(cam.x, halfWidth);
  thingsLook.sync(world, state === 'play' ? dt : 0, { left: cam.x - halfWidth, right: cam.x + halfWidth });
  effects.update(state === 'pause' ? 0 : dt);
  // Shake: a quick wobble that eases away.
  shake *= Math.exp(-dt * 7);
  const sx = shake * Math.sin(clock * 61), sy = shake * Math.sin(clock * 47 + 1.3) * 0.7;
  const lookY = cam.y - touchShift;
  camera.transform.setLocalPosition(cam.x + sx, lookY + VIEW_RISE + sy, VIEW_DISTANCE);
  camera.transform.lookAt(vec3.fromValues(cam.x + sx, lookY + sy, 0));
}

let scene: Scene, engine: Engine;
let last = 0, fpsTime = 0, fpsFrames = 0, slow = 0;
function frame(now: number): void {
  const dt = last ? Math.min((now - last) / 1000, 0.1) : 0;
  last = now;
  resize();
  update(dt);
  // Before the interface reads it: a press that closes a menu is not a jump too.
  pollPad();
  ui?.update(dt, world);
  engine.update(state === 'pause' ? 0 : dt);
  engine.render(background);
  fpsFrames++; fpsTime += dt;
  if (fpsTime >= 0.5) {
    const fps = fpsFrames / fpsTime;
    if (debug) ui?.stats.show( `${Math.round(fps)} fps · ${renderScale.toFixed(2)}×`);
    // Two seconds in a row under 45 fps while playing: draw fewer pixels.
    slow = state === 'play' && fps < 45 ? slow + 1 : 0;
    if (slow >= 4 && renderScale > 0.55) { renderScale = Math.max(0.5, renderScale - 0.15); slow = 0; resize(); }
    fpsFrames = 0; fpsTime = 0;
  }
  requestAnimationFrame(frame);
}

function loaded(fraction: number, text: string): Promise<void> {
  $('load-bar').style.width = `${Math.round(fraction * 100)}%`;
  $('load-text').textContent = text;
  ui?.loading.progress(fraction, text);
  return new Promise((r) => requestAnimationFrame(() => r()));
}

/** What the interface's buttons do. */
function act(what: Act): void {
  sfx('click');
  if (what === 'sound') { settings.sound = !settings.sound; sound.setMuted(!settings.sound); saveSettings(); sfx('click'); }
  else if (what === 'music') { settings.music = !settings.music; music.setMuted(!settings.music); saveSettings(); updateMusic(); }
  else if (what === 'next') pick(Math.min(LEVELS.length - 1, current + 1));
  else if (what === 'retry') restart();
  else if (what === 'map') pick(Math.max(0, current));
  else if (what === 'end') showEnd();
  else if (what === 'resume') resume();
  else if (what === 'title') enterDemo();
  else if (what === 'start') { leaveDemo(); pick(firstOpen()); }
}

/** The gamepad: moves go through the controls. The engine's interface reads its cross and A for the menus. */
function pollPad(): void {
  const p = controls.pollPad();
  if (!Object.keys(p).length) return;
  sound.unlock();
  if (p.start) {
    if (state === 'play' && !demo) pause();
    else if (state === 'pause') resume();
    else if (demo && state !== 'loading') act('start');
  } else if (state === 'map' && p.run) act('title');
}

/** The first level not yet finished (that can be played), for the map to open on. */
function firstOpen(): number {
  const i = progress.findIndex((p, k) => !p.done && isOpen(k));
  return i < 0 ? 0 : i;
}

/** The title screen: the bot plays the first level behind it. */
async function enterDemo(): Promise<void> {
  demo = true;
  autoplay = makeBot();
  if (current !== 0 || !world) await loadLevel(0);
  else restart();
  setState('play');
}

function leaveDemo(): void {
  demo = false;
  autoplay = params.has('auto') ? makeBot() : null;
}

let quality = 1;
/** Touch buttons are on (a touch screen, or ?touch). */
let touchOn = false;

async function start(): Promise<void> {
  await loaded(0.3, 'A preparar…');
  scene = new Scene();
  scene.setGlRenderingContext(gl);
  engine = new Engine();
  engine.initialize(canvas);
  engine.loadScene(scene);
  const q = params.get('quality');
  const named: Record<string, number> = { low: 0, medium: 1, high: 2 };
  quality = q && q in named ? named[q] : RenderPipelineSettings.suggestedQuality(gl);

  await loadDisplayFont();
  touchOn = params.has('touch') || matchMedia('(pointer: coarse)').matches;
  if (touchOn) touchShift = 1.4;
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
  // Browsers only start audio from a gesture: the first tap or key does it.
  const wake = () => { const first = !sound.context(); sound.unlock(); if (first) updateMusic(); };
  window.addEventListener('pointerdown', wake, true);
  window.addEventListener('keydown', wake, true);
  window.addEventListener('keydown', (e) => {
    if (state === 'play' && (e.code === 'Escape' || e.code === 'KeyP')) pause();
    else if (state === 'pause' && (e.code === 'Escape' || e.code === 'KeyP')) resume();
    else if (e.code === 'Escape' && (state === 'clear' || state === 'over' || state === 'end')) act('map');
  });
  // The engine hears the keys of the canvas.
  canvas.focus();

  (window as any).platformer = {
    get state() { return state; }, get world() { return world; }, get hero() { return world.hero; }, get level() { return world.level; }, get cam() { return cam; },
    get halfWidth() { return halfWidth; }, controls, restart, timing, play, pick, progress, pause, resume, showEnd, get demo() { return demo; }, get ui() { return ui; }, sound, music, get renderScale() { return renderScale; },
    get autoplay() { return !!autoplay; }, set autoplay(on: boolean) { autoplay = on ? makeBot() : null; },
  };
  requestAnimationFrame(frame);
  const start = params.get('level');
  if (start !== null) await loadLevel(Math.max(0, Math.min(LEVELS.length - 1, Number(start) || 0)));
  else await enterDemo();
}

start().catch((err) => {
  $('load-text').textContent = `Erro: ${err?.message ?? err}`;
  console.error(err);
});
