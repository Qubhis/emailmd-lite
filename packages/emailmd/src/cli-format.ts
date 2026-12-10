import type { LintFinding } from './index.js';

/** parseArgs option key for `emailmd lint --quiet`. */
export const QUIET_FLAG = 'quiet';

export interface FormatOptions {
  /** Only print findings with severity `warning`. */
  quiet: boolean;
}

/**
 * Format lint findings as one aligned line per finding:
 * `  <line>  <severity>  <message>  (<rule>)`. With `quiet`, suggestions are
 * left out. The summary line is written by the CLI.
 */
export function formatFindings(findings: LintFinding[], options: FormatOptions): string {
  const shown = options.quiet ? findings.filter((f) => f.severity === 'warning') : findings;
  const lineWidth = Math.max(...shown.map((f) => String(f.line ?? '').length), 1);
  let out = '';
  for (const f of shown) {
    const line = String(f.line ?? '-').padStart(lineWidth);
    out += `  ${line}  ${f.severity.padEnd(10)}  ${f.message}  (${f.rule})\n`;
  }
  return out;
}
