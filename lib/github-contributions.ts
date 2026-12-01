export type ContributionDay = {
  date: string; // YYYY-MM-DD
  level: 0 | 1 | 2 | 3 | 4;
  count: number;
};

export type ContributionCalendar = {
  username: string;
  total: number;
  days: ContributionDay[];
  fetchedAt: string;
};

const attr = (tag: string, name: string) => tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];

/**
 * Reads the public contribution calendar GitHub renders on profile pages
 * (no token needed). Throws if the markup can't be parsed.
 */
export async function fetchContributionCalendar(
  username: string,
  revalidateSeconds = 3600
): Promise<ContributionCalendar> {
  const res = await fetch(`https://github.com/users/${encodeURIComponent(username)}/contributions`, {
    headers: { 'User-Agent': 'portfolio-contributions/1.0', Accept: 'text/html' },
    next: { revalidate: revalidateSeconds },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`GitHub responded ${res.status}`);
  const html = await res.text();

  // Tooltip text per cell id, e.g. "23 contributions on November 30th." / "No contributions on ..."
  const counts = new Map<string, number>();
  for (const match of html.matchAll(/<tool-tip\b([^>]*)>([^<]*)<\/tool-tip>/g)) {
    const id = attr(match[1], 'for');
    if (!id) continue;
    const n = match[2].match(/^([\d,]+) contributions?/);
    counts.set(id, n ? Number(n[1].replace(/,/g, '')) : 0);
  }

  const days: ContributionDay[] = [];
  for (const match of html.matchAll(/<td\b[^>]*\bdata-date="[^"]+"[^>]*>/g)) {
    const tag = match[0];
    const date = attr(tag, 'data-date');
    const level = Number(attr(tag, 'data-level') ?? 0);
    const id = attr(tag, 'id');
    if (!date) continue;
    days.push({
      date,
      level: (level >= 0 && level <= 4 ? level : 0) as ContributionDay['level'],
      count: (id && counts.get(id)) || 0,
    });
  }
  if (days.length === 0) throw new Error('No contribution cells found');
  days.sort((a, b) => a.date.localeCompare(b.date));

  const totalMatch = html.replace(/\s+/g, ' ').match(/([\d,]+) contributions? in the last year/);
  const total = totalMatch
    ? Number(totalMatch[1].replace(/,/g, ''))
    : days.reduce((sum, d) => sum + d.count, 0);

  return { username, total, days, fetchedAt: new Date().toISOString() };
}
