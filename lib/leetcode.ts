export type LeetCodeStats = {
  username: string;
  rating: number;
  badge: string;
  topPercentage: number;
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  fetchedAt: string;
  isFallback: boolean;
};

/** Latest resume numbers — only shown when the live LeetCode request fails. */
export const LEETCODE_BASELINE: Omit<LeetCodeStats, 'fetchedAt' | 'isFallback'> = {
  username: 'aggarwalkaran241',
  rating: 1953,
  badge: 'Knight',
  topPercentage: 3.4,
  totalSolved: 955,
  easySolved: 215,
  mediumSolved: 607,
  hardSolved: 133,
};
