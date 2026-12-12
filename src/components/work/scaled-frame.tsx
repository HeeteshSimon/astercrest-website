"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Renders children at a fixed design size and scales them to fit the
 * container width, so detailed UI mockups stay crisp and proportional.
 */
export function ScaledFrame({
  children,
  width = 640,
  height = 400,
  className,
}: {
  children: React.ReactNode;
  width?: number;
  height?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / width);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);

  return (
    <div
      ref={ref}
      className={cn("relative w-full overflow-hidden", className)}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <div
        className="absolute left-0 top-0 origin-top-left transition-opacity duration-500"
        style={{ width, height, transform: `scale(${scale ?? 1})`, opacity: scale ? 1 : 0 }}
      >
        {children}
      </div>
    </div>
  );
}
