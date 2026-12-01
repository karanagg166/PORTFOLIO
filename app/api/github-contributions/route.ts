import { NextResponse } from 'next/server';
import { fetchContributionCalendar } from '@/lib/github-contributions';
import { githubOverview } from '@/data';

// Contribution data changes slowly; regenerate at most hourly.
export const revalidate = 3600;

export async function GET() {
  try {
    const calendar = await fetchContributionCalendar(githubOverview.username);
    return NextResponse.json(calendar, {
      headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' },
    });
  } catch (err) {
    console.error('GitHub contributions fetch failed:', err);
    return NextResponse.json({ error: 'Unable to load contributions' }, { status: 502 });
  }
}
