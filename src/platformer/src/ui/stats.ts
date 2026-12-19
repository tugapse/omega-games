// Frames per second, with ?debug.
import { UiText } from 'omega-game-engine';
import { Kit, textOf } from './kit';
import { body, INK, lifted } from './style';

export class Stats {
  private readonly text: UiText;

  constructor(kit: Kit, shown: boolean) {
    const root = kit.canvas('Stats', 90);
    root.active = shown;
    this.text = textOf(kit.text(root, '', body(12, INK.muted, lifted), (r) => { r.anchorTo('bottom', { x: 0, y: 8 }); r.size = { x: 200, y: 16 }; }));
  }

  show(text: string): void {
    this.text.text = text;
  }
}
