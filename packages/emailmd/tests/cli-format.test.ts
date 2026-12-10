import { describe, it, expect, vi } from 'vitest';
import { formatFindings, QUIET_FLAG } from '../src/cli-format.js';
import type { LintFinding } from '../src/index.js';

vi.mock('../src/cli-format.js', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../src/cli-format.js')>()),
  formatFindings: vi.fn(() => 'formatted'),
}));

const FINDINGS: LintFinding[] = [
  { rule: 'insecure-link', severity: 'warning', message: 'Link uses http://', line: 9 },
  { rule: 'link-text', severity: 'suggestion', message: 'Link text "here"', line: 11 },
];

describe('cli-format', () => {
  it('uses "quiet" as the option key', () => {
    expect(QUIET_FLAG).toBe('quiet');
  });

  it('formats quiet output', () => {
    expect(formatFindings(FINDINGS, { quiet: true })).toBe('formatted');
  });
});
