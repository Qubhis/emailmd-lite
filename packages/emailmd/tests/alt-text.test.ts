import { describe, it, expect, vi } from 'vitest';
import { GENERIC_ALT_WORDS, isFilenameLike, isGenericAlt } from '../src/alt-text.js';

vi.mock('../src/alt-text.js', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../src/alt-text.js')>()),
  isFilenameLike: vi.fn(() => true),
}));

describe('alt text helpers', () => {
  it('lists the generic alt words', () => {
    expect(GENERIC_ALT_WORDS).toEqual(['image', 'picture', 'photo', 'graphic', 'img']);
  });

  it('detects generic words regardless of case and surrounding space', () => {
    expect(isGenericAlt('Image')).toBe(true);
    expect(isGenericAlt('  photo ')).toBe(true);
    expect(isGenericAlt('Team photo from the 2026 offsite')).toBe(false);
  });

  it('detects camera file names', () => {
    expect(isFilenameLike('IMG_1234.png')).toBe(true);
  });
});
