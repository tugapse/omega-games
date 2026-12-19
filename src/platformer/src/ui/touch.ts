// The buttons on a touch screen: a pad on the left (its left and right halves),
// A and B on the right.
import { Affine, SceneEntity, UiCanvas, UiControl, UiNode, UiPanel, UiPoint, UiText } from 'omega-game-engine';
import { Action, Controls } from '../input';
import { Kit, panelOf, textOf } from './kit';
import { body, display, hex, INK, PANEL_ALPHA } from './style';

const PAD = { width: 168, height: 84 };
/** Room around A and B (px), so a thumb that rolls finds the next one. */
const SLACK = 10;

/** An element that tells where the finger on it is, also once it slid off it. */
class TouchZone extends UiControl {
  protected override _className = 'TouchZone';
  /** The finger, in the element's space and in the canvas's; null: lifted. */
  onTouch: (own: UiPoint | null, onCanvas: UiPoint | null) => void = () => {};

  override get savedFields(): readonly string[] {
    return UiControl.CONTROL_FIELDS;
  }

  constructor() {
    super();
    this.pressedShade = this.hoverShade = hex('#ffffff', 0);
  }

  override pointerDown(node: UiNode, x: number, y: number): void { this.pointerMove(node, x, y); }
  override pointerMove(node: UiNode, x: number, y: number): void {
    const [cx, cy] = Affine.apply(node.matrix, x, y);
    this.onTouch({ x, y }, { x: cx, y: cy });
  }
  override pointerUp(): void { this.onTouch(null, null); }
}

interface Round { entity: SceneEntity; panel: UiPanel; action: Action }

export class TouchButtons {
  readonly root: SceneEntity;
  private readonly halves: { action: Action; panel: UiPanel; text: UiText }[] = [];
  private readonly rounds: Round[] = [];

  constructor(private readonly kit: Kit, private readonly controls: Controls) {
    this.root = kit.canvas('Touch', 1);
    this.pad();
    this.round('B', 'run', INK.pink, 64, { x: 110, y: 22 });
    this.round('A', 'jump', INK.teal, 78, { x: 20, y: 46 });
  }

  /** Lights what some finger is on. */
  update(): void {
    for (const h of this.halves) {
      const on = this.controls.held(h.action);
      h.panel.color = hex(INK.cyan, on ? 0.25 : 0);
      h.text.color = hex(on ? INK.cyan : INK.muted);
    }
    for (const r of this.rounds) r.panel.color = this.controls.held(r.action) ? hex('#ffffff', 0.22) : hex(INK.dark, PANEL_ALPHA);
  }

  private pad(): void {
    const zone = new TouchZone();
    zone.onTouch = (own) => this.controls.hold('pad', own ? [own.x < PAD.width / 2 ? 'left' : 'right'] : []);
    const look = Object.assign(new UiPanel(), { color: hex(INK.dark, PANEL_ALPHA), radius: PAD.height / 2, border: 2, borderColor: hex(INK.line) });
    const pad = this.kit.add(this.root, 'Pad', (r) => {
      r.anchorTo('bottom-left', { x: 18, y: 22 });
      r.size = { x: PAD.width, y: PAD.height };
    }, look, zone);
    for (const action of ['left', 'right'] as const) {
      const half = this.kit.add(pad, action, (r) => {
        r.anchorTo(`stretch-${action}`);
        r.size.x = PAD.width / 2;
      }, Object.assign(new UiPanel(), { radius: PAD.height / 2, blocksPointer: false }));
      const text = this.kit.text(half, action === 'left' ? '◀' : '▶', body(26, INK.muted), (r) => r.anchorTo('stretch'));
      this.halves.push({ action, panel: panelOf(half), text: textOf(text) });
    }
  }

  /**
   * A round button. A and B work as one area: a thumb that rolls from B onto A
   * jumps at once without being lifted, and keeps running until it is.
   */
  private round(name: string, action: Action, color: string, size: number, margin: UiPoint): void {
    const zone = new TouchZone(), look = Object.assign(new UiPanel(), { radius: size / 2, border: 2, borderColor: hex(color) });
    const entity = this.kit.add(this.root, name, (r) => {
      r.anchorTo('bottom-right', margin);
      r.size = { x: size, y: size };
    }, look, zone);
    this.kit.text(entity, name, display(size * 0.31, color), (r) => r.anchorTo('stretch'));
    zone.onTouch = (_own, at) => {
      if (!at) return this.controls.hold(name, []);
      const over = this.actionAt(at), now = new Set<Action>(action === 'run' ? ['run'] : []);
      if (over) now.add(over);
      this.controls.hold(name, [...now]);
    };
    this.rounds.push({ entity, panel: look, action });
  }

  /** What is under a point of the canvas. */
  private actionAt(at: UiPoint): Action | null {
    const canvas = this.root.getBehaviour(UiCanvas)!;
    const hit = this.rounds.find(({ entity }) => {
      const node = canvas.nodeOf(entity);
      if (!node) return false;
      const [x, y] = Affine.apply(node.matrix, node.width / 2, node.height / 2);
      return Math.hypot(at.x - x, at.y - y) <= node.width / 2 + SLACK;
    });
    return hit?.action ?? null;
  }
}
