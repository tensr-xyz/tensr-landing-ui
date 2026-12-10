import { execFileSync } from 'node:child_process';

/** Fallback when git is unavailable at build time. */
const FALLBACK = new Date('2026-12-10T00:00:00Z');

export function gitLastModified(...relativePaths: string[]): Date {
  if (!relativePaths.length) return FALLBACK;

  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', ...relativePaths], {
      cwd: process.cwd(),
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    if (!out) return FALLBACK;
    const date = new Date(out);
    return Number.isNaN(date.getTime()) ? FALLBACK : date;
  } catch {
    return FALLBACK;
  }
}

export function frontmatterDate(date?: string): Date | undefined {
  if (!date) return undefined;
  const parsed = new Date(`${date}T00:00:00Z`);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed;
}
