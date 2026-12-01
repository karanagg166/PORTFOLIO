'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { ContributionCalendar, ContributionDay } from '@/lib/github-contributions';

const LEVEL_COLORS = ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'] as const;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WEEKS = 53;

type Cell = ContributionDay | null;

/** Groups days into Sunday-first week columns, padding the first week. */
function toWeeks(days: ContributionDay[]): Cell[][] {
  if (days.length === 0) return [];
  const firstWeekday = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  const cells: Cell[] = [...Array<Cell>(firstWeekday).fill(null), ...days];
  const weeks: Cell[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

const monthOf = (week: Cell[]) => {
  const day = week.find(Boolean);
  return day ? Number(day.date.slice(5, 7)) - 1 : null;
};

/**
 * Label a column when its month starts, but never within 3 columns of the
 * previous label (avoids "NovDec" when the first week is partial).
 */
function toMonthLabels(weeks: Cell[][]): string[] {
  const labels: string[] = [];
  let lastLabelled = -Infinity;
  for (let i = 0; i < weeks.length; i++) {
    const month = monthOf(weeks[i]);
    const isNewMonth = month !== null && (i === 0 || monthOf(weeks[i - 1]) !== month);
    const nextStartsSoon = i === 0 && weeks.slice(1, 3).some((w) => monthOf(w) !== month);
    if (month === null || !isNewMonth || nextStartsSoon || i - lastLabelled < 3) {
      labels.push('');
    } else {
      labels.push(MONTHS[month]);
      lastLabelled = i;
    }
  }
  return labels;
}

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });

export function GitHubHeatmap({ username }: { username: string }) {
  const [calendar, setCalendar] = useState<ContributionCalendar | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/github-contributions')
      .then((res) => (res.ok ? (res.json() as Promise<ContributionCalendar>) : Promise.reject(res.status)))
      .then((data) => active && setCalendar(data))
      .catch(() => active && setFailed(true));
    return () => {
      active = false;
    };
  }, []);

  const weeks = useMemo(() => toWeeks(calendar?.days ?? []), [calendar]);

  const monthLabels = useMemo(() => toMonthLabels(weeks), [weeks]);

  // On narrow screens, start scrolled to the most recent weeks.
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = scrollRef.current;
    if (calendar && el) el.scrollLeft = el.scrollWidth;
  }, [calendar]);

  if (failed) {
    return (
      <p className="text-sm text-gray-400 text-center">
        Contribution calendar is unavailable right now —{' '}
        <a
          className="text-emerald-300 underline underline-offset-2"
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          view it on GitHub
        </a>
        .
      </p>
    );
  }

  const first = calendar?.days[0]?.date;
  const last = calendar?.days.at(-1)?.date;

  return (
    <figure className="w-full">
      <div
        ref={scrollRef}
        tabIndex={0}
        role="region"
        aria-label="GitHub contribution calendar, scrollable"
        className="p-4 sm:p-6 rounded-xl bg-black-100/90 border border-white/5 overflow-x-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60"
      >
        <div className="mx-auto w-max">
          {/* Month labels */}
          <div className="grid grid-flow-col auto-cols-[11px] gap-[3px] mb-1.5 text-[10px] text-gray-400 h-3">
            {(calendar ? monthLabels : Array<string>(WEEKS).fill('')).map((label, i) => (
              <span key={i} className="whitespace-nowrap">
                {label}
              </span>
            ))}
          </div>

          {/* Day cells: 7 rows, one column per week */}
          <div
            className="grid grid-flow-col grid-rows-7 auto-cols-[11px] gap-[3px]"
            role="img"
            aria-label={
              calendar
                ? `${calendar.total.toLocaleString()} GitHub contributions in the last year`
                : 'Loading GitHub contributions'
            }
          >
            {calendar
              ? weeks.flatMap((week, w) =>
                  week.map((day, d) =>
                    day ? (
                      <span
                        key={day.date}
                        className="size-[11px] rounded-[2px] outline outline-1 -outline-offset-1 outline-white/5"
                        style={{ backgroundColor: LEVEL_COLORS[day.level] }}
                        title={`${day.count === 0 ? 'No' : day.count} contribution${day.count === 1 ? '' : 's'} on ${formatDate(day.date)}`}
                      />
                    ) : (
                      <span key={`pad-${w}-${d}`} className="size-[11px]" />
                    )
                  )
                )
              : Array.from({ length: WEEKS * 7 }, (_, i) => (
                  <span key={i} className="size-[11px] rounded-[2px] bg-white/5 animate-pulse" />
                ))}
          </div>
        </div>
      </div>

      <figcaption className="flex items-center justify-between text-xs text-gray-400 mt-4 pt-3 border-t border-white/5 flex-wrap gap-2">
        <span className="font-mono">
          {first && last ? `${formatDate(first)} – ${formatDate(last)}` : 'Past 12 months'}
        </span>
        <span className="flex items-center gap-2">
          <span>Less</span>
          <span className="flex gap-1">
            {LEVEL_COLORS.map((color) => (
              <span key={color} className="size-3 rounded-sm" style={{ backgroundColor: color }} />
            ))}
          </span>
          <span>More</span>
        </span>
      </figcaption>
    </figure>
  );
}
