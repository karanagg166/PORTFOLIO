import React from 'react';
import { FiFileText } from 'react-icons/fi';
import { cn } from '@/utils/cn';

// Inlined at build time. Empty / missing → buttons are not rendered.
export const RESUME_URL = process.env.NEXT_PUBLIC_RESUME_URL?.trim() || '';

/** Animated-border link matching MagicButton, rendered as a real <a>. */
export function ResumeButton({ className }: { className?: string }) {
  if (!RESUME_URL) return null;
  return (
    <a
      href={RESUME_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open resume in a new tab"
      className={cn(
        'relative inline-flex h-12 w-full overflow-hidden rounded-lg p-[1px] focus:outline-none focus-visible:ring-2 focus-visible:ring-purple md:w-60',
        className
      )}
    >
      <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
      <span className="inline-flex h-full w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-slate-950 px-7 text-sm font-medium text-white backdrop-blur-3xl">
        <FiFileText />
        Resume
      </span>
    </a>
  );
}

/** Compact pill for the floating nav. */
export function ResumeNavLink({ className }: { className?: string }) {
  if (!RESUME_URL) return null;
  return (
    <a
      href={RESUME_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open resume in a new tab"
      className={cn(
        'inline-flex shrink-0 items-center gap-1 sm:gap-1.5 whitespace-nowrap rounded-full border border-purple/50 bg-purple/10 px-2 py-0.5 sm:px-3 sm:py-1 text-xs sm:text-sm text-neutral-50 transition-colors hover:border-purple hover:bg-purple/25',
        className
      )}
    >
      <FiFileText className="hidden sm:inline text-xs" />
      Resume
    </a>
  );
}
