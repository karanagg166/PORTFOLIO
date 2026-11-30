import { NextResponse } from 'next/server';
import { LEETCODE_BASELINE, type LeetCodeStats } from '@/lib/leetcode';

export const dynamic = 'force-dynamic';
export const revalidate = 0;
export const fetchCache = 'force-no-store';

const LEETCODE_GRAPHQL = 'https://leetcode.com/graphql';
const TIMEOUT_MS = 7000;

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
  'CDN-Cache-Control': 'no-store',
  'Vercel-CDN-Cache-Control': 'no-store',
  Pragma: 'no-cache',
  Expires: '0',
};

const QUERY = `
  query userStats($username: String!) {
    matchedUser(username: $username) {
      submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
        }
      }
    }
    userContestRanking(username: $username) {
      rating
      topPercentage
      globalRanking
      attendedContestsCount
      badge {
        name
      }
    }
  }
`;

type GraphQLResponse = {
  data?: {
    matchedUser?: {
      submitStatsGlobal?: {
        acSubmissionNum?: { difficulty: string; count: number }[];
      };
    } | null;
    userContestRanking?: {
      rating?: number | null;
      topPercentage?: number | null;
      globalRanking?: number | null;
      attendedContestsCount?: number | null;
      badge?: { name?: string | null } | null;
    } | null;
  };
  errors?: unknown[];
};

function fallback(username: string): LeetCodeStats {
  return { ...LEETCODE_BASELINE, username, fetchedAt: new Date().toISOString(), isFallback: true };
}

export async function GET() {
  const username = process.env.LEETCODE_USERNAME || 'aggarwalkaran241';

  try {
    const res = await fetch(LEETCODE_GRAPHQL, {
      method: 'POST',
      cache: 'no-store',
      headers: {
        'Content-Type': 'application/json',
        Referer: 'https://leetcode.com',
        'User-Agent': 'Mozilla/5.0 (compatible; portfolio-stats/1.0)',
      },
      body: JSON.stringify({ query: QUERY, variables: { username } }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });

    if (!res.ok) throw new Error(`LeetCode responded ${res.status}`);

    const json = (await res.json()) as GraphQLResponse;
    const counts = json.data?.matchedUser?.submitStatsGlobal?.acSubmissionNum;
    if (!counts?.length) throw new Error('LeetCode returned no submission stats');

    const count = (difficulty: string) => counts.find((c) => c.difficulty === difficulty)?.count;
    const contest = json.data?.userContestRanking;

    const stats: LeetCodeStats = {
      username,
      rating: contest?.rating != null ? Math.round(contest.rating) : LEETCODE_BASELINE.rating,
      badge: contest?.badge?.name || LEETCODE_BASELINE.badge,
      topPercentage: contest?.topPercentage ?? LEETCODE_BASELINE.topPercentage,
      totalSolved: count('All') ?? LEETCODE_BASELINE.totalSolved,
      easySolved: count('Easy') ?? LEETCODE_BASELINE.easySolved,
      mediumSolved: count('Medium') ?? LEETCODE_BASELINE.mediumSolved,
      hardSolved: count('Hard') ?? LEETCODE_BASELINE.hardSolved,
      fetchedAt: new Date().toISOString(),
      isFallback: false,
    };

    return NextResponse.json(stats, { headers: NO_STORE_HEADERS });
  } catch (err) {
    console.error('LeetCode fetch failed, serving resume baseline:', err);
    return NextResponse.json(fallback(username), { headers: NO_STORE_HEADERS });
  }
}
