// Covers the old level while the next one is built. (The first time there is no
// engine yet: that one is the page's.)
import { SceneEntity, UiProgress, UiText } from 'omega-game-engine';
import { fit, Kit, textOf } from './kit';
import { body, display, glow, hex, INK } from './style';

export class LoadingScreen {
  readonly root: SceneEntity;
  private readonly title: UiText;
  private readonly bar = Object.assign(new UiProgress(), {
    value: 0, inset: 0, radius: 3, trackColor: hex(INK.line), fillColor: hex(INK.teal),
  });
  private readonly note: UiText;

  constructor(kit: Kit) {
    this.root = kit.canvas('Loading', 100, true);
    kit.veil(this.root, { color: hex(INK.dark) });
    const box = kit.stack(this.root, 'Box', { gap: 14 }, fit);
    this.title = textOf(kit.text(box, '', display(32, INK.teal, { ...glow(INK.teal), minSize: 14 }), (r) => (r.size = { x: 340, y: 44 })));
    kit.add(box, 'Bar', (r) => (r.size = { x: 220, y: 6 }), this.bar);
    this.note = textOf(kit.text(box, '', body(13, INK.muted)));
  }

  show(title: string): void {
    this.title.text = title;
    this.progress(0, '');
    this.root.active = true;
  }

  progress(part: number, note: string): void {
    this.bar.value = part;
    this.note.text = note;
  }
}
