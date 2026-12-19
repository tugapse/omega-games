// The Omega neon look: colours, the display font, and how texts and boxes use them.
import { Color, UiText } from 'omega-game-engine';

/** A colour from '#rrggbb' and an opacity. */
export function hex(value: string, alpha = 1): Color {
  const n = parseInt(value.slice(1), 16);
  return new Color((n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255, alpha);
}

export const INK = {
  fg: '#f6f1ff', muted: '#b9b3cd', line: '#3b3352', dark: '#0c0918',
  cyan: '#2de2ff', pink: '#ff3ea5', gold: '#ffd23f', teal: '#26d9bf',
} as const;

/** Behind panels and chips. */
export const PANEL_ALPHA = 0.72;

/** The page declares it; without a network the device's font stands in. */
const DISPLAY = 'Bungee';
const LETTERS = 'AÁÀÂÃBCÇDEÉÊFGHIÍJKLMNOÓÔÕPQRSTUÚVWXYZaáàâãbcçdeéêfghiíjklmnoóôõpqrstuúvwxyz0123456789+-·:/!';

/** Waits for the display font, not for long: characters are drawn once, with the font there is. */
export async function loadDisplayFont(): Promise<void> {
  const late = new Promise((r) => setTimeout(r, 2000));
  try {
    await Promise.race([document.fonts.load(`48px ${DISPLAY}`, LETTERS), late]);
  } catch { /* the device's font */ }
}

/** Big letters: titles, numbers, buttons. */
export const display = (size: number, color: string, more: Partial<UiText> = {}): Partial<UiText> =>
  ({ font: DISPLAY, size, color: hex(color), align: 'center', wrap: false, ...more });

/** Small print. */
export const body = (size: number, color: string, more: Partial<UiText> = {}): Partial<UiText> =>
  ({ size, color: hex(color), align: 'center', wrap: false, ...more });

/** A neon glow around a text. */
export const glow = (color: string, alpha = 0.6): Partial<UiText> =>
  ({ shadow: true, shadowColor: hex(color, alpha), shadowOffset: { x: 0, y: 0 }, shadowBlur: 8 });

/** Dark behind a text over the game. */
export const lifted: Partial<UiText> = { shadow: true, shadowColor: hex('#000000', 0.85), shadowOffset: { x: 0, y: 1 }, shadowBlur: 4 };
