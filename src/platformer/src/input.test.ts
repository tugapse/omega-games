import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Controls, readPad } from './input';

const pad = (buttons: number[], axes: number[] = [0, 0]) => ({
  connected: true, axes, buttons: Array.from({ length: 17 }, (_, i) => ({ pressed: buttons.includes(i), value: buttons.includes(i) ? 1 : 0 })),
}) as unknown as Gamepad;

describe('gamepad', () => {
  it('reads nothing without a pad', () => {
    expect(readPad(null)).toEqual({ left: false, right: false, up: false, down: false, jump: false, run: false, start: false });
    expect(readPad([null, null]).jump).toBe(false);
  });
  it('the stick or the cross moves, A jumps, B or X runs, Start pauses', () => {
    expect(readPad([pad([], [-0.8, 0])]).left).toBe(true);
    expect(readPad([pad([], [0.3, 0])]).right).toBe(false);
    expect(readPad([pad([15])]).right).toBe(true);
    expect(readPad([pad([0])]).jump).toBe(true);
    expect(readPad([pad([1])]).run).toBe(true);
    expect(readPad([pad([2])]).run).toBe(true);
    expect(readPad([pad([9])]).start).toBe(true);
    expect(readPad([null, pad([0])]).jump).toBe(true);
  });
});

describe('buttons on the screen', () => {
  beforeEach(() => { vi.stubGlobal('window', new EventTarget()); });

  it('a thumb that rolls from B onto A jumps once and keeps running', () => {
    const c = new Controls();
    c.hold('B', ['run']);
    expect(c.read()).toMatchObject({ run: true, jumpPressed: false });
    c.hold('B', ['run', 'jump']);
    expect(c.read()).toMatchObject({ run: true, jump: true, jumpPressed: true });
    c.hold('B', ['run', 'jump']);
    expect(c.read()).toMatchObject({ jump: true, jumpPressed: false });
    c.hold('B', []);
    expect(c.read()).toMatchObject({ run: false, jump: false });
  });
  it('each button has its own finger', () => {
    const c = new Controls();
    c.hold('pad', ['right']);
    c.hold('A', ['jump']);
    c.hold('A', []);
    expect(c.read()).toMatchObject({ right: true, jumpPressed: true });
    c.hold('pad', ['left']);
    expect(c.read()).toMatchObject({ right: false, left: true, jumpPressed: false });
  });
  it('a key the interface used is not a move', () => {
    const c = new Controls(), press = (used: boolean) => {
      const e = Object.assign(new Event('keydown', { cancelable: true }), { code: 'Space' });
      if (used) e.preventDefault();
      window.dispatchEvent(e);
    };
    press(true);
    expect(c.read().jumpPressed).toBe(false);
    press(false);
    expect(c.read().jumpPressed).toBe(true);
  });
});
