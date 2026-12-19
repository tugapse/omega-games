// What is shown over a level: lives, coins, score, time, and the boss's hearts.
import { SafeArea, SceneEntity, UiButton, UiPanel, UiText } from 'omega-game-engine';
import { World } from '../world';
import { BOSS_NAME } from '../boss';
import { fit, Kit, panelOf, rectOf, sides, textOf } from './kit';
import { body, display, hex, INK, PANEL_ALPHA } from './style';
import { diamonds, formatTime } from './words';

const MARGIN_X = 16, MARGIN_Y = 10, CHIP = 30, GAP = 6;
/** Narrower than this, the right group goes under the left one. */
const ONE_ROW = 620;

export class Hud {
  readonly root: SceneEntity;
  private readonly right: SceneEntity;
  private readonly level: UiText;
  private readonly lives: UiText;
  private readonly coins: UiText;
  private readonly big: UiText;
  private readonly boss: SceneEntity;
  private readonly bossName: UiText;
  private readonly hearts: UiText;
  private readonly score: UiText;
  private readonly timeChip: SceneEntity;
  private readonly time: UiText;
  private rows = 1;

  constructor(private readonly kit: Kit, levelName: string, onPause: () => void) {
    this.root = kit.canvas('HUD', 0);
    const group = (name: string, corner: 'top-left' | 'top-right') => kit.stack(this.root, name, { direction: 'row', gap: GAP }, (r) => {
      fit(r);
      r.anchorTo(corner, { x: MARGIN_X, y: MARGIN_Y });
    });
    const left = group('Left', 'top-left');
    this.right = group('Right', 'top-right');

    const pause = this.chip(left, 'Pause'), button = new UiButton();
    button.onClick.subscribe(onPause);
    pause.addBehaviour(button);
    this.bars(pause);
    this.level = this.word(this.chip(left, 'Level'), levelName, INK.cyan);
    this.lives = this.counted(left, '♥', INK.pink, INK.cyan);
    this.coins = this.counted(left, '●', INK.gold, INK.gold);
    this.big = this.symbols(this.chip(left, 'Big coins'), INK.gold);

    this.boss = this.chip(this.right, 'Boss');
    panelOf(this.boss).borderColor = hex(INK.pink);
    this.bossName = textOf(kit.text(this.boss, '', body(13, INK.fg)));
    this.hearts = this.symbols(this.boss, INK.pink);
    this.score = this.word(this.chip(this.right, 'Score'), '000000', INK.fg);
    this.timeChip = this.chip(this.right, 'Time');
    this.time = this.word(this.timeChip, '5:00', INK.gold);
  }

  /** Where its lower edge is (CSS px): the view keeps the hero under it. */
  get bottom(): number {
    return SafeArea.insets.top + MARGIN_Y + this.rows * (CHIP + GAP);
  }

  resize(width: number): void {
    this.rows = width < ONE_ROW ? 2 : 1;
    rectOf(this.right).position.y = MARGIN_Y + (this.rows - 1) * (CHIP + GAP);
  }

  /** The numbers of now; a text that did not change costs nothing. */
  show(world: World): void {
    const boss = world.boss, fight = !!boss && boss.state !== 'idle' && boss.hp > 0;
    this.boss.active = fight;
    if (fight) {
      this.bossName.text = BOSS_NAME[boss.kind];
      this.hearts.text = '♥'.repeat(boss.hp);
    }
    this.big.text = diamonds(world.bigCoins.map((c) => c.taken));
    this.lives.text = String(world.lives);
    this.coins.text = String(world.coinCount);
    this.score.text = String(world.score).padStart(6, '0');
    this.time.text = formatTime(world.time);
    const hurry = world.time < 60;
    this.time.color = hex(hurry ? INK.pink : INK.gold);
    panelOf(this.timeChip).borderColor = hex(hurry ? INK.pink : INK.line);
  }

  private chip(parent: SceneEntity, name: string): SceneEntity {
    const panel = Object.assign(new UiPanel(), {
      color: hex(INK.dark, PANEL_ALPHA), radius: 14, border: 1, borderColor: hex(INK.line), blocksPointer: name === 'Pause',
    });
    return this.kit.stack(parent, name, { direction: 'row', gap: 5, padding: sides(12, 0) }, (r) => { r.fitWidth = true; r.size.y = CHIP; }, panel);
  }

  /** The pause sign. */
  private bars(chip: SceneEntity): void {
    for (let i = 0; i < 2; i++) {
      this.kit.add(chip, 'Bar', (r) => (r.size = { x: 4, y: 12 }), Object.assign(new UiPanel(), { color: hex(INK.fg), radius: 1, blocksPointer: false }));
    }
  }

  private word(chip: SceneEntity, text: string, color: string): UiText {
    return textOf(this.kit.text(chip, text, display(13, color)));
  }

  private symbols(chip: SceneEntity, color: string): UiText {
    return textOf(this.kit.text(chip, '', body(14, color, { letterSpacing: 0.12 })));
  }

  private counted(parent: SceneEntity, sign: string, signColor: string, color: string): UiText {
    const chip = this.chip(parent, sign);
    this.kit.text(chip, sign, body(14, signColor));
    return this.word(chip, '0', color);
  }
}
