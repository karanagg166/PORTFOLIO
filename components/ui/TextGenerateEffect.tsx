import { cn } from "../../utils/cn";

/**
 * Staggered word fade-in done in CSS, so it starts before hydration and
 * ships no animation JS. Reduced-motion users get the final state instantly
 * (see the global prefers-reduced-motion rule in globals.css).
 */
export const TextGenerateEffect = ({
  words,
  className,
}: {
  words: string;
  className?: string;
}) => {
  const wordsArray = words.split(" ");

  return (
    <div className={cn("font-bold", className)}>
      <div className="my-2">
        <div className="dark:text-white text-black leading-snug tracking-wide">
          {wordsArray.map((word, idx) => (
            <span
              key={word + idx}
              className={`${idx > 3 ? "text-purple" : "dark:text-white text-black"} opacity-0 animate-word-in`}
              style={{ animationDelay: `${idx * 0.2}s` }}
            >
              {word}{" "}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
