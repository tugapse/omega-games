// What the buttons of the interface ask the game for.

export type Act = 'start' | 'resume' | 'retry' | 'next' | 'map' | 'title' | 'end' | 'sound' | 'music';

export interface UiActions {
  act(what: Act): void;
  pause(): void;
  /** Starts a level. */
  play(level: number): void;
  /** The map's focus went to a level. */
  picked(level: number): void;
}

export interface Settings { sound: boolean; music: boolean }
