'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { LEETCODE_BASELINE, type LeetCodeStats } from '@/lib/leetcode';

type LeetCodeState = {
  stats: LeetCodeStats | null;
  loading: boolean;
};

const LeetCodeContext = createContext<LeetCodeState>({ stats: null, loading: true });

const CLIENT_TIMEOUT_MS = 10000;

// One in-flight request per page load, shared across every consumer
// (also absorbs React StrictMode's double effect run in development).
let inflight: Promise<LeetCodeStats> | null = null;

function loadLeetCodeStats(): Promise<LeetCodeStats> {
  if (!inflight) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), CLIENT_TIMEOUT_MS);
    inflight = fetch('/api/leetcode', { cache: 'no-store', signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<LeetCodeStats>;
      })
      .catch(() => ({
        ...LEETCODE_BASELINE,
        fetchedAt: new Date().toISOString(),
        isFallback: true,
      }))
      .finally(() => {
        clearTimeout(timer);
        // Next mount (e.g. client navigation back) fetches fresh data again.
        setTimeout(() => {
          inflight = null;
        }, 0);
      });
  }
  return inflight;
}

export function LeetCodeStatsProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<LeetCodeState>({ stats: null, loading: true });

  useEffect(() => {
    let active = true;
    loadLeetCodeStats().then((stats) => {
      if (active) setState({ stats, loading: false });
    });
    return () => {
      active = false;
    };
  }, []);

  return <LeetCodeContext.Provider value={state}>{children}</LeetCodeContext.Provider>;
}

export function useLeetCodeStats() {
  return useContext(LeetCodeContext);
}

/** Inline placeholder that reserves the number's width so nothing shifts when data lands. */
export function StatValue({
  value,
  loading,
  width = '3ch',
  className = '',
}: {
  value: React.ReactNode;
  loading: boolean;
  width?: string;
  className?: string;
}) {
  if (loading) {
    return (
      <span
        aria-hidden="true"
        className={`inline-block h-[0.8em] align-baseline rounded bg-white/15 animate-pulse ${className}`}
        style={{ width }}
      />
    );
  }
  return <>{value}</>;
}
