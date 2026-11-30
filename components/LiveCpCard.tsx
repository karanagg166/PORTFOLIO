'use client';

import React from 'react';
import { StatValue, useLeetCodeStats } from './LeetCodeStatsProvider';

/** Title for the About → Competitive Programming bento card. */
export function LiveCpTitle() {
  const { stats, loading } = useLeetCodeStats();
  return (
    <>
      Competitive Programmer:{' '}
      <span className="text-emerald-300">
        Codeforces Expert &amp; LeetCode <StatValue loading={loading} value={stats?.badge} width="5ch" />
      </span>
    </>
  );
}

/** Description for the About → Competitive Programming bento card (LeetCode values are live). */
export function LiveCpDescription() {
  const { stats, loading } = useLeetCodeStats();
  return (
    <>
      LeetCode <StatValue loading={loading} value={stats?.badge} width="5ch" /> (
      <StatValue loading={loading} value={stats?.rating} width="4ch" /> — Top{' '}
      <StatValue loading={loading} value={stats ? `${stats.topPercentage}%` : null} width="4ch" /> globally,{' '}
      <StatValue loading={loading} value={stats?.totalSolved} width="3ch" /> solved). Codeforces Expert (1606 — Top 5%
      globally, 810+ solved). CodeChef 3-Star (1624). GeeksforGeeks (255+ solved, Institute Rank #39).
    </>
  );
}
