// The world map: a card per world, its three levels down a path. The arrows,
// the gamepad or a finger go between them.
import { SceneEntity, UiButton, UiInteraction, UiLayout, UiPanel, UiScroll, UiText } from 'omega-game-engine';
import { WORLDS } from '../levels';
import { Theme } from '../level';
import { LevelProgress } from '../progress';
import { UiActions } from './actions';
import { Kit, rectOf, sides, textOf } from './kit';
import { body, display, glow, hex, INK } from './style';
import { diamonds } from './words';

const WORLD_INK: Record<Theme, { color: string; from: string; alpha: number }> = {
  meadow: { color: '#74d24c', from: '#5fbf3c', alpha: 0.25 },
  caves: { color: '#b48cff', from: '#7850d2', alpha: 0.3 },
  clouds: { color: '#ffb88a', from: '#ff8c6e', alpha: 0.28 },
};
/** The cards are this wide together at most; under this screen width and upright they go one under the other. */
const WIDEST = 980, ONE_COLUMN = 640;
const NODE = 50;

interface Node { entity: SceneEntity; button: UiButton; panel: UiPanel; dot: UiPanel; name: UiText; big: UiText; best: UiText; title: string; color: string }

export class MapScreen {
  readonly root: SceneEntity;
  private readonly page: UiLayout;
  private readonly worlds: UiLayout;
  private readonly cards: SceneEntity[] = [];
  private readonly nodes: Node[] = [];
  private picked = 0;

  constructor(private readonly kit: Kit, private readonly actions: UiActions) {
    this.root = kit.canvas('Map', 10, true);
    const page = kit.add(this.root, 'Page', (r) => r.anchorTo('stretch'), Object.assign(new UiPanel(), {
      color: hex('#2a1d52'), endColor: hex(INK.dark), gradient: 'vertical', radius: 0,
    }), new UiScroll(), this.page = Object.assign(new UiLayout(), { align: 'stretch', gap: 12 }));
    const head = kit.add(page, 'Head', (r) => (r.size.y = 36));
    kit.text(head, 'Omega Run', display(28, INK.teal, glow(INK.teal, 0.5)), (r) => r.anchorTo('stretch'));
    const back = kit.button(head, '← Início', () => actions.act('title'), false, 12);
    rectOf(back).anchorTo('left');
    const worlds = kit.stack(page, 'Worlds', {}, (r) => { r.fitHeight = true; });
    this.worlds = worlds.getBehaviour(UiLayout)!;
    Object.assign(this.worlds, { align: 'stretch', justify: 'start', gap: 12, direction: 'row' });
    WORLDS.forEach((world, i) => this.card(worlds, world, i));
    kit.text(page, 'Escolhe um nível: setas e Enter, ou toca.', body(12, INK.muted), (r) => { r.fitHeight = true; });
  }

  first = () => this.nodes[this.picked].entity;

  /** Draws the levels as they are now. */
  set(progress: LevelProgress[], open: (level: number) => boolean, picked: number): void {
    this.picked = picked;
    this.nodes.forEach((n, i) => {
      const p = progress[i], isOpen = open(i);
      n.button.interactable = isOpen;
      n.name.text = n.title;
      n.big.text = diamonds(p.big);
      n.best.text = isOpen ? (p.best ? `${p.best} pontos` : '') : 'Fechado';
      // Without a score under them, the name and the coins are in the middle.
      for (const text of [n.name, n.big]) rectOf(text.parent).position.y = n.best.text ? 7 : 16;
      n.dot.color = hex(p.done ? n.color : INK.line);
    });
    this.mark();
  }

  resize(width: number, height: number): void {
    const upright = width <= ONE_COLUMN && height > width, side = Math.max(16, (width - WIDEST) / 2);
    this.page.padding = { left: side, right: side, top: 14, bottom: 18 };
    this.worlds.direction = upright ? 'column' : 'row';
    for (const card of this.cards) rectOf(card).grow = upright ? 0 : 1;
  }

  /** The level the focus is on becomes the picked one. */
  update(): void {
    const focused = UiInteraction.focused, i = focused ? this.nodes.findIndex((n) => n.button === focused) : -1;
    if (i < 0 || i === this.picked) return;
    this.picked = i;
    this.mark();
    this.actions.picked(i);
  }

  private mark(): void {
    this.nodes.forEach((n, i) => {
      n.panel.borderColor = hex(i === this.picked ? n.color : INK.line);
      n.panel.border = i === this.picked ? 2 : 1;
    });
  }

  private card(parent: SceneEntity, world: (typeof WORLDS)[number], at: number): void {
    const ink = WORLD_INK[world.theme], { kit } = this;
    const card = kit.stack(parent, world.name, { align: 'stretch', justify: 'start', gap: 8, padding: { left: 22, right: 10, top: 10, bottom: 12 } }, (r) => {
      r.fitHeight = true;
    }, Object.assign(new UiPanel(), {
      color: hex(ink.from, ink.alpha), endColor: hex(INK.dark, 0.8), gradient: 'vertical', radius: 16, border: 1, borderColor: hex(INK.line),
    }));
    this.cards.push(card);
    const title = kit.text(card, `${at + 1} · ${world.name}`, display(14, ink.color, { align: 'left', minSize: 10 }), (r) => (r.size.y = 18));
    rectOf(title).size.x = 0;
    // The path the levels are on.
    kit.add(card, 'Path', (r) => {
      r.ignoreLayout = true;
      r.anchorTo('stretch-left');
      r.position.x = 10;
      r.position.y = 14;
      r.size = { x: 2, y: -52 };
    }, Object.assign(new UiPanel(), { color: hex(ink.color, 0.45), radius: 1, blocksPointer: false }));
    world.levels.forEach((spec, i) => this.node(card, `${at + 1}-${i + 1}`, spec.name.split(' · ')[1] ?? spec.name, at * 3 + i, ink.color));
  }

  private node(card: SceneEntity, number: string, title: string, level: number, color: string): void {
    const { kit } = this, button = new UiButton();
    button.onClick.subscribe(() => this.actions.play(level));
    const panel = Object.assign(new UiPanel(), { color: hex(INK.dark, 0.6), radius: 12 });
    const entity = kit.add(card, number, (r) => (r.size.y = NODE), panel, button);
    const dot = Object.assign(new UiPanel(), { radius: 5, blocksPointer: false });
    kit.add(entity, 'Dot', (r) => { r.anchorTo('left', { x: -16, y: 0 }); r.size = { x: 10, y: 10 }; }, dot);
    kit.text(entity, number, display(14, color, { align: 'left' }), (r) => { r.anchorTo('stretch-left', { x: 10, y: 0 }); r.size.x = 34; });
    const line = (text: string, size: number, ink: string, top: number, right: number) => textOf(kit.text(
      entity, text, body(size, ink, { align: 'left', overflow: 'ellipsis' }), (r) => {
        r.anchorTo('stretch-top', { x: 0, y: top });
        r.size = { x: -(48 + right), y: 18 };
        r.position.x = (48 - right) / 2;
      },
    ));
    const name = line(title, 13, INK.fg, 7, 62), best = line('', 11, INK.muted, 26, 10);
    const big = textOf(kit.text(entity, '', body(13, INK.gold, { align: 'right', letterSpacing: 0.1 }), (r) => {
      r.anchorTo('top-right', { x: 10, y: 7 });
      r.size = { x: 60, y: 18 };
    }));
    this.nodes.push({ entity, button, panel, dot, name, big, best, title, color });
  }
}
