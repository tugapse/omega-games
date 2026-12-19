// Short ways of making interface entities, over the engine's factory.
import {
  Scene, SceneEntity, UiBehaviour, UiButton, UiCanvas, UiFactory, UiLayout, UiPanel, UiRect, UiText,
} from 'omega-game-engine';
import { body, display, hex, INK, PANEL_ALPHA } from './style';

export const rectOf = (e: SceneEntity): UiRect => e.getBehaviour(UiRect)!;
export const textOf = (e: SceneEntity): UiText => e.getBehaviour(UiText)!;
export const panelOf = (e: SceneEntity): UiPanel => e.getBehaviour(UiPanel)!;

type RectEdit = (rect: UiRect) => void;
/** As big as what is in it. */
export const fit: RectEdit = (r) => { r.fitWidth = r.fitHeight = true; };

export const sides = (x: number, y = x) => ({ left: x, top: y, right: x, bottom: y });

export class Kit {
  constructor(private readonly gl: WebGL2RenderingContext, private readonly scene: Scene) {}

  /** A screen of the interface, hidden. A unit is a CSS pixel: phones keep readable texts. */
  canvas(name: string, order: number, modal = false): SceneEntity {
    const entity = UiFactory.canvas(this.gl, name), canvas = entity.getBehaviour(UiCanvas)!;
    Object.assign(canvas, { order, modal, scaling: 'constant' });
    entity.active = false;
    this.scene.addEntity(entity);
    return entity;
  }

  add(parent: SceneEntity, name: string, edit: RectEdit | null, ...behaviours: UiBehaviour[]): SceneEntity {
    const entity = UiFactory.entity(name, [0, 0], ...behaviours);
    edit?.(rectOf(entity));
    return UiFactory.addTo(this.scene, [entity], parent);
  }

  text(parent: SceneEntity, text: string, look: Partial<UiText>, edit: RectEdit = fit): SceneEntity {
    return this.add(parent, 'Text', edit, Object.assign(new UiText(), look, { text }));
  }

  /** Children one after the other. */
  stack(parent: SceneEntity, name: string, look: Partial<UiLayout>, edit: RectEdit = fit, ...behaviours: UiBehaviour[]): SceneEntity {
    const layout = Object.assign(new UiLayout(), { padding: sides(0), align: 'center', justify: 'center' }, look);
    return this.add(parent, name, edit, ...behaviours, layout);
  }

  /** A veil over the game. */
  veil(parent: SceneEntity, look: Partial<UiPanel>, edit: RectEdit = (r) => r.anchorTo('stretch')): SceneEntity {
    return this.add(parent, 'Veil', edit, Object.assign(new UiPanel(), { radius: 0 }, look));
  }

  /** The dark box of a menu, its content in a column. */
  box(parent: SceneEntity, name: string, look: Partial<UiLayout> = {}, edit: RectEdit = fit, ...more: UiBehaviour[]): SceneEntity {
    const panel = Object.assign(new UiPanel(), { color: hex(INK.dark, 0.86), radius: 20, border: 1, borderColor: hex(INK.teal) });
    return this.stack(parent, name, { gap: 10, padding: sides(24, 20), ...look }, edit, panel, ...more);
  }

  /** A big button; the main one of a screen is filled. */
  button(parent: SceneEntity, label: string, onClick: () => void, main = false, size = 15): SceneEntity {
    const panel = Object.assign(new UiPanel(), {
      color: hex(INK.teal, main ? 1 : 0.15), radius: 12, border: 1, borderColor: hex(INK.teal),
    });
    return this.clickable(parent, label, onClick, panel, display(size, main ? INK.dark : INK.fg), size + 1, 9);
  }

  /** A small one, for settings. */
  smallButton(parent: SceneEntity, label: string, onClick: () => void): SceneEntity {
    const panel = Object.assign(new UiPanel(), { color: hex(INK.dark, PANEL_ALPHA), radius: 12, border: 1, borderColor: hex(INK.line) });
    return this.clickable(parent, label, onClick, panel, body(12, INK.fg), 12, 8);
  }

  private clickable(
    parent: SceneEntity, label: string, onClick: () => void, panel: UiPanel, look: Partial<UiText>, across: number, down: number,
  ): SceneEntity {
    const button = new UiButton();
    button.onClick.subscribe(onClick);
    const entity = this.stack(parent, label, { direction: 'row', padding: sides(across, down) }, fit, panel, button);
    this.text(entity, label, look);
    return entity;
  }
}

/** The text of a button or a chip made by the kit. */
export function labelOf(entity: SceneEntity): UiText {
  for (const t of entity.transform.children) {
    const text = t.parentEntity?.getBehaviour(UiText);
    if (text) return text;
  }
  throw new Error(`${entity.name} has no text`);
}
