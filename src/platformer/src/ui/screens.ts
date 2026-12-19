// The screens over the game: the title, pause, the banner at the end of a try,
// and the end of the game.
import { SceneEntity, UiAppear, UiText } from 'omega-game-engine';
import { UiActions, Settings } from './actions';
import { fit, Kit, labelOf, panelOf, rectOf, textOf } from './kit';
import { body, display, glow, hex, INK, lifted } from './style';

/** A screen and the button that Enter or the gamepad's A press first. */
export interface Screen { root: SceneEntity; first: () => SceneEntity }

/** Sound and music, on or off. */
class Toggles {
  private readonly sound: UiText;
  private readonly music: UiText;

  constructor(kit: Kit, parent: SceneEntity, actions: UiActions) {
    const row = kit.stack(parent, 'Settings', { direction: 'row', gap: 10 });
    this.sound = labelOf(kit.smallButton(row, 'Som: sim', () => actions.act('sound')));
    this.music = labelOf(kit.smallButton(row, 'Música: sim', () => actions.act('music')));
  }

  show(settings: Settings): void {
    this.sound.text = `Som: ${settings.sound ? 'sim' : 'não'}`;
    this.music.text = `Música: ${settings.music ? 'sim' : 'não'}`;
  }
}

/** The title: the bot plays behind it. */
export class TitleScreen implements Screen {
  readonly root: SceneEntity;
  readonly toggles: Toggles;
  private readonly name: UiText;
  private readonly keys: SceneEntity;
  private readonly start: SceneEntity;

  constructor(kit: Kit, actions: UiActions, touch: boolean) {
    this.root = kit.canvas('Title', 10, true);
    const night = '#080612';
    const shade = (side: 'stretch-top' | 'stretch-bottom', from: number, to: number) => kit.veil(this.root, {
      color: hex(night, from), endColor: hex(night, to), gradient: 'vertical',
    }, (r) => {
      r.anchorTo(side);
      // Half the screen each, whatever its size.
      r.anchorMin.y = side === 'stretch-top' ? 0 : 0.5;
      r.anchorMax.y = side === 'stretch-top' ? 0.5 : 1;
      r.size.y = 0;
    });
    shade('stretch-top', 0.6, 0.05);
    shade('stretch-bottom', 0.05, 0.65);

    const top = kit.stack(this.root, 'Name', { gap: 8 }, (r) => { fit(r); r.anchorTo('top', { x: 0, y: 18 }); });
    this.name = textOf(kit.text(top, 'Omega Run', display(80, INK.teal, glow(INK.teal, 0.8))));
    kit.text(top, 'Leva o Bit até à bandeira em três mundos.', body(16, INK.fg, lifted));

    const bottom = kit.stack(this.root, 'Bottom', { gap: 12 }, (r) => { fit(r); r.anchorTo('bottom', { x: 0, y: 18 }); });
    this.start = kit.button(bottom, 'Jogar', () => actions.act('start'), true, 20);
    this.toggles = new Toggles(kit, bottom, actions);
    this.keys = kit.text(bottom, touch
      ? '◀ ▶ para andar · A salta · B corre · ❚❚ para pausa'
      : 'Setas para andar · Espaço para saltar · Shift para correr · Esc para pausa · também com comando',
    body(12, INK.fg, { ...lifted, wrap: true }), (r) => { r.fitHeight = true; });
  }

  first = () => this.start;

  resize(width: number): void {
    this.name.size = Math.min(92, Math.max(44, width * 0.11));
    rectOf(this.keys).size.x = Math.min(620, width - 32);
  }

  /** The button breathes. */
  update(time: number): void {
    const light = 0.5 + 0.5 * Math.sin(time * 4);
    panelOf(this.start).color = hex(INK.teal, 0.82 + 0.18 * light);
  }
}

export class PauseScreen implements Screen {
  readonly root: SceneEntity;
  readonly toggles: Toggles;
  private readonly resume: SceneEntity;

  constructor(kit: Kit, actions: UiActions) {
    this.root = kit.canvas('Pause', 10, true);
    kit.veil(this.root, { color: hex('#080612', 0.55) });
    const box = kit.box(this.root, 'Box', { align: 'stretch', gap: 8 }, (r) => { r.size.x = 280; r.fitHeight = true; });
    kit.text(box, 'Pausa', display(30, INK.gold, glow(INK.gold, 0.5)));
    this.resume = kit.button(box, 'Continuar', () => actions.act('resume'), true);
    kit.button(box, 'Recomeçar', () => actions.act('retry'));
    kit.button(box, 'Mapa', () => actions.act('map'));
    this.toggles = new Toggles(kit, box, actions);
  }

  first = () => this.resume;
}

export interface BannerText { title: string; score: number; flag?: number; big?: string; main: string; onMain: () => void; other: string; onOther: () => void }

/** The end of a try: the level finished, or no lives left. */
export class BannerScreen implements Screen {
  readonly root: SceneEntity;
  private readonly box: SceneEntity;
  private readonly title: UiText;
  private readonly score: UiText;
  private readonly flag: SceneEntity;
  private readonly bigRow: SceneEntity;
  private readonly big: UiText;
  private readonly main: SceneEntity;
  private readonly other: SceneEntity;
  private now: BannerText | null = null;

  constructor(kit: Kit) {
    this.root = kit.canvas('Banner', 10, true);
    this.box = kit.box(this.root, 'Box', {}, (r) => {
      r.anchorTo('center');
      r.size.x = 420;
      r.fitHeight = true;
    }, Object.assign(new UiAppear(), { scale: 0.5, duration: 0.4, ease: 'back', offset: { x: 0, y: 0 } }));
    this.title = textOf(kit.text(this.box, '', display(34, INK.gold, { ...glow(INK.gold), minSize: 18 }), (r) => { r.size = { x: 372, y: 40 }; }));
    this.score = textOf(kit.text(this.box, '', display(22, INK.cyan)));
    this.flag = kit.text(this.box, '', body(13, INK.muted));
    this.bigRow = kit.stack(this.box, 'Big coins', { direction: 'row', gap: 6 });
    kit.text(this.bigRow, 'Moedas grandes:', body(13, INK.muted));
    this.big = textOf(kit.text(this.bigRow, '', body(16, INK.gold, { letterSpacing: 0.15 })));
    const actions = kit.stack(this.box, 'Actions', { direction: 'row', gap: 10 });
    this.main = kit.button(actions, '', () => this.now?.onMain(), true);
    this.other = kit.button(actions, '', () => this.now?.onOther());
  }

  first = () => this.main;

  get shown(): boolean { return this.root.active; }

  set(text: BannerText): void {
    this.now = text;
    this.title.text = text.title;
    this.score.text = `${text.score} pontos`;
    this.flag.active = text.flag !== undefined;
    textOf(this.flag).text = `Bandeira: +${text.flag}`;
    this.bigRow.active = text.big !== undefined;
    this.big.text = text.big ?? '';
    labelOf(this.main).text = text.main;
    labelOf(this.other).text = text.other;
  }

  resize(width: number): void {
    const w = Math.min(420, width - 32);
    rectOf(this.box).size.x = w;
    rectOf(this.title.parent).size.x = w - 48;
  }
}

export class EndScreen implements Screen {
  readonly root: SceneEntity;
  private readonly map: SceneEntity;
  private readonly values: UiText[] = [];

  constructor(kit: Kit, actions: UiActions) {
    this.root = kit.canvas('End', 10, true);
    kit.veil(this.root, { color: hex('#080612', 0.55) });
    const box = kit.box(this.root, 'Box');
    kit.text(box, 'Fim!', display(30, INK.gold, glow(INK.gold, 0.5)));
    kit.text(box, 'O Bit venceu a Turbina e chegou ao topo da Torre do Vento.', body(15, INK.muted, { wrap: true }), (r) => { r.size.x = 290; r.fitHeight = true; });
    for (const label of ['níveis', 'moedas grandes', 'pontos (melhores de cada nível)']) {
      const row = kit.stack(box, label, { direction: 'row', gap: 6 });
      this.values.push(textOf(kit.text(row, '', display(15, INK.cyan))));
      kit.text(row, label, body(15, INK.fg));
    }
    const row = kit.stack(box, 'Actions', { direction: 'row', gap: 10 });
    this.map = kit.button(row, 'Mapa', () => actions.act('map'), true);
    kit.button(row, 'Início', () => actions.act('title'));
  }

  first = () => this.map;

  set(values: string[]): void {
    this.values.forEach((text, i) => { text.text = values[i]; });
  }
}
