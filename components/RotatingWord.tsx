import type { CSSProperties } from "react";

/**
 * Cycles through `words` in place with a masked slide-up. Pure CSS (no React state),
 * so it is safe inside headings that GSAP SplitText splits. Width = longest word,
 * so the line never reflows. Screen readers get the first word only.
 */
export default function RotatingWord({
  words,
  className = "",
  secondsPerWord = 2.6,
}: {
  words: string[];
  className?: string;
  secondsPerWord?: number;
}) {
  return (
    <span
      className={`rotating-word ${className}`}
      style={{ "--rw-count": words.length, "--rw-dur": `${words.length * secondsPerWord}s` } as CSSProperties}
    >
      <span className="sr-only">{words[0]}</span>
      {words.map((word, i) => (
        <span key={word} aria-hidden className="rotating-word__item" style={{ "--rw-i": i } as CSSProperties}>
          {word}
        </span>
      ))}
    </span>
  );
}
