import { describe, expect, it } from 'vitest';
import { diamonds, formatTime } from './ui/words';

describe('words', () => {
  it('fills the diamonds of the coins found', () => {
    expect(diamonds([true, false, true])).toBe('◆◇◆');
  });
  it('writes the time left, a started second as a whole one', () => {
    expect(formatTime(300)).toBe('5:00');
    expect(formatTime(59.2)).toBe('1:00');
    expect(formatTime(8)).toBe('0:08');
  });
});
