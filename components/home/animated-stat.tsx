"use client";

import { useEffect, useRef, useState } from "react";

type AnimatedStatProps = {
  value: number;
  suffix?: string;
  label: string;
  durationMs?: number;
};

export function AnimatedStat({ value, suffix = "", label, durationMs = 1200 }: AnimatedStatProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!rootRef.current || hasAnimated) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          return;
        }

        setHasAnimated(true);
        const start = performance.now();

        const tick = (now: number) => {
          const progress = Math.min((now - start) / durationMs, 1);
          setDisplayValue(Math.floor(progress * value));
          if (progress < 1) {
            requestAnimationFrame(tick);
          }
        };

        requestAnimationFrame(tick);
      },
      { threshold: 0.3 }
    );

    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, [durationMs, hasAnimated, value]);

  return (
    <div ref={rootRef}>
      <p className="text-2xl font-bold text-white sm:text-3xl">
        {displayValue.toLocaleString("en-IN")}
        {suffix}
      </p>
      <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-slate-300">{label}</p>
    </div>
  );
}
