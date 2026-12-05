"use client";

import { useCallback, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import Image from "next/image";
import { CaretLeft, CaretRight } from "@phosphor-icons/react/dist/ssr";

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeAlt?: string;
  afterAlt?: string;
  beforeLabel?: string;
  afterLabel?: string;
  /** Shape/frame classes. Defaults to a rounded 16:9 card. */
  className?: string;
  /** next/image `sizes` hint for both images. */
  sizes?: string;
}

const clamp = (n: number) => Math.min(100, Math.max(0, n));

/**
 * Before/after comparison.
 * - Pointer events cover mouse, touch and pen with one code path.
 * - `touch-action: pan-y` hands vertical swipes to the browser, so the page keeps scrolling;
 *   only horizontal drags move the divider.
 * - Position lives in a CSS variable, so dragging never re-renders React.
 */
export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeAlt = "Before professional cleaning",
  afterAlt = "After professional cleaning",
  beforeLabel = "Before",
  afterLabel = "After",
  className = "aspect-[16/9] rounded-2xl border border-aztec/10",
  sizes = "(max-width: 1024px) 100vw, 50vw",
}: BeforeAfterSliderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(50);
  const dragging = useRef(false);
  const [touched, setTouched] = useState(false);

  const setPos = useCallback((value: number) => {
    posRef.current = clamp(value);
    rootRef.current?.style.setProperty("--pos", `${posRef.current}%`);
    handleRef.current?.setAttribute("aria-valuenow", String(Math.round(posRef.current)));
  }, []);

  const moveTo = (clientX: number) => {
    const rect = rootRef.current?.getBoundingClientRect();
    if (rect && rect.width) setPos(((clientX - rect.left) / rect.width) * 100);
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    dragging.current = true;
    setTouched(true);
    // Touch: wait for the first move so a vertical swipe can still become a page scroll.
    if (e.pointerType === "mouse") {
      e.currentTarget.setPointerCapture(e.pointerId);
      moveTo(e.clientX);
    }
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.setPointerCapture(e.pointerId);
    moveTo(e.clientX);
  };

  const stop = () => {
    dragging.current = false;
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 2;
    const next =
      e.key === "ArrowLeft" ? posRef.current - step
      : e.key === "ArrowRight" ? posRef.current + step
      : e.key === "Home" ? 0
      : e.key === "End" ? 100
      : null;
    if (next === null) return;
    e.preventDefault();
    setTouched(true);
    setPos(next);
  };

  return (
    <div
      ref={rootRef}
      className={`ba-slider group relative w-full cursor-ew-resize select-none overflow-hidden ${className}`}
      style={{ "--pos": "50%", touchAction: "pan-y" } as CSSProperties}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={stop}
      onPointerCancel={stop}
      onLostPointerCapture={stop}
    >
      {/* After (base layer) */}
      <Image src={afterImage} alt={afterAlt} fill sizes={sizes} className="pointer-events-none object-cover" draggable={false} />

      {/* Before (clipped to the divider) */}
      <div className="absolute inset-0 z-10" style={{ clipPath: "inset(0 calc(100% - var(--pos)) 0 0)" }}>
        <Image src={beforeImage} alt={beforeAlt} fill sizes={sizes} className="pointer-events-none object-cover" draggable={false} />
      </div>

      {beforeLabel && (
        <span className="pointer-events-none absolute left-3 top-3 z-20 rounded-full bg-white/80 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-aztec backdrop-blur-sm md:left-4 md:top-4 md:text-xs">
          {beforeLabel}
        </span>
      )}
      {afterLabel && (
        <span className="pointer-events-none absolute right-3 top-3 z-20 rounded-full bg-aztec/70 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-sm md:right-4 md:top-4 md:text-xs">
          {afterLabel}
        </span>
      )}

      {/* Divider + handle */}
      <div className="pointer-events-none absolute inset-y-0 z-30 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(0,0,0,0.35)]" style={{ left: "var(--pos)" }}>
        <div
          ref={handleRef}
          role="slider"
          tabIndex={0}
          aria-label="Compare before and after"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={50}
          onKeyDown={onKeyDown}
          className={`pointer-events-auto absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-aztec shadow-[0_6px_20px_rgba(0,0,0,0.22)] outline-none transition-transform duration-200 focus-visible:ring-2 focus-visible:ring-pine-green group-active:scale-90 md:h-12 md:w-12 ${
            touched ? "" : "ba-nudge"
          }`}
        >
          <CaretLeft size={16} weight="bold" aria-hidden />
          <CaretRight size={16} weight="bold" aria-hidden />
        </div>
      </div>
    </div>
  );
}
