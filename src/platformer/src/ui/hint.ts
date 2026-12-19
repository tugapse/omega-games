// Phones held upright: the level is wide, so it asks for landscape, for a while.
import { SceneEntity, UiPanel } from 'omega-game-engine';
import { fit, Kit, rectOf, sides } from './kit';
import { body, hex, INK, PANEL_ALPHA } from './style';

const SHOWN = 4, FADES = 0.6;

export class Hint {
  private static left = SHOWN + FADES;
  private readonly root: SceneEntity;
  private readonly box: SceneEntity;
  private wanted = false;

  constructor(kit: Kit) {
    this.root = kit.canvas('Hint', 50);
    this.box = kit.stack(this.root, 'Turn', { padding: sides(12, 8) }, (r) => { fit(r); r.anchorTo('top', { x: 0, y: 86 }); }, Object.assign(new UiPanel(), {
      color: hex(INK.dark, PANEL_ALPHA), radius: 14, border: 1, borderColor: hex(INK.gold), blocksPointer: false,
    }));
    kit.text(this.box, '↻ Vira o telemóvel para veres mais do nível', body(14, INK.gold));
  }

  resize(upright: boolean): void {
    this.wanted = upright;
  }

  update(dt: number, playing: boolean): void {
    this.root.active = playing && this.wanted && Hint.left > 0;
    if (!this.root.active) return;
    Hint.left -= dt;
    rectOf(this.box).opacity = Math.min(1, Math.max(0, Hint.left / FADES));
  }
}
