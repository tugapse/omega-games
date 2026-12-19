// How the game writes its numbers. No engine, so it is tested in Node.

/** The big coins as diamonds: found ones filled. */
export const diamonds = (taken: boolean[]): string => taken.map((t) => (t ? '◆' : '◇')).join('');

export function formatTime(t: number): string {
  const s = Math.ceil(t);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
