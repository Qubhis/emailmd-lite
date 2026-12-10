import { describe, it, expect, vi } from 'vitest';
import { lint, AMBIGUOUS_LINK_RULE } from '../src/lint.js';
import { render } from '../src/index.js';

vi.mock('../src/index.js', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../src/index.js')>()),
  render: vi.fn(async () => ({ html: '<p>Hi</p>', text: 'Hi', meta: {}, warnings: [] })),
}));

describe('ambiguous-link-text', () => {
  it('exposes a stable rule id', () => {
    expect(AMBIGUOUS_LINK_RULE).toBe('ambiguous-link-text');
  });

  it('checks links in the rendered email', async () => {
    await lint('[Read more](https://example.com/a)\n\n[Read more](https://example.com/b)');
    expect(render).toHaveBeenCalled();
  });
});
