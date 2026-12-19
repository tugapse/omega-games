// The game's interface, drawn by the engine: one per level, in its scene.
import { Scene, SceneEntity, UiControl, UiInteraction } from 'omega-game-engine';
import { Controls } from '../input';
import { World } from '../world';
import { Settings, UiActions } from './actions';
import { Hint } from './hint';
import { Hud } from './hud';
import { Kit } from './kit';
import { LoadingScreen } from './loading';
import { MapScreen } from './map';
import { BannerScreen, EndScreen, PauseScreen, Screen, TitleScreen } from './screens';
import { Stats } from './stats';
import { TouchButtons } from './touch';

export { loadDisplayFont } from './style';
export { diamonds } from './words';
export type { Act, Settings, UiActions } from './actions';

export type ScreenName = 'title' | 'map' | 'pause' | 'banner' | 'end';

export interface GameUiOptions { levelName: string; touch: boolean; debug: boolean; settings: Settings; actions: UiActions; controls: Controls }

export class GameUi {
  readonly hud: Hud;
  readonly map: MapScreen;
  readonly banner: BannerScreen;
  readonly end: EndScreen;
  readonly loading: LoadingScreen;
  readonly stats: Stats;
  private readonly title: TitleScreen;
  private readonly pause: PauseScreen;
  private readonly touch: TouchButtons;
  private readonly hint: Hint;
  private readonly screens: Record<ScreenName, Screen>;
  private time = 0;

  constructor(gl: WebGL2RenderingContext, scene: Scene, private readonly options: GameUiOptions) {
    const kit = new Kit(gl, scene), { actions, touch, controls } = options;
    this.hud = new Hud(kit, options.levelName, () => actions.pause());
    this.touch = new TouchButtons(kit, controls);
    this.title = new TitleScreen(kit, actions, touch);
    this.map = new MapScreen(kit, actions);
    this.pause = new PauseScreen(kit, actions);
    this.banner = new BannerScreen(kit);
    this.end = new EndScreen(kit, actions);
    this.hint = new Hint(kit);
    this.stats = new Stats(kit, options.debug);
    this.loading = new LoadingScreen(kit);
    this.screens = { title: this.title, map: this.map, pause: this.pause, banner: this.banner, end: this.end };
    this.settings(options.settings);
  }

  /** Shows a screen (null: none), and what the game has under it. */
  show(name: ScreenName | null, { hud, touch }: { hud: boolean; touch: boolean }): void {
    this.hud.root.active = hud;
    this.touch.root.active = touch && this.options.touch;
    let shown: Screen | null = null;
    for (const key of Object.keys(this.screens) as ScreenName[]) {
      const screen = this.screens[key];
      screen.root.active = key === name;
      if (screen.root.active) shown = screen;
    }
    this.focus(shown?.first() ?? null);
  }

  settings(settings: Settings): void {
    this.title.toggles.show(settings);
    this.pause.toggles.show(settings);
  }

  /** The screen's size (CSS px). */
  resize(width: number, height: number): void {
    this.hud.resize(width);
    this.title.resize(width);
    this.map.resize(width, height);
    this.banner.resize(width);
    this.hint.resize(this.options.touch && height > width);
  }

  /** Every frame, also in a pause. */
  update(dt: number, world: World | undefined): void {
    this.time += dt;
    if (world && this.hud.root.active) this.hud.show(world);
    if (this.touch.root.active) this.touch.update();
    if (this.title.root.active) this.title.update(this.time);
    if (this.map.root.active) this.map.update();
    this.hint.update(dt, this.hud.root.active);
  }

  /** The keys and the gamepad start on an element; with a finger there is no need for a ring. */
  private focus(entity: SceneEntity | null): void {
    UiInteraction.focus(this.options.touch ? null : entity?.getBehaviour(UiControl) ?? null);
  }
}
