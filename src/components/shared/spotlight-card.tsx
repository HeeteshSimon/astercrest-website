"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";

/** Card with a soft light that follows the pointer. Pure CSS variables, no re-renders. */
export function SpotlightCard({
  children,
  className,
  color = "167 139 250",
}: {
  children: React.ReactNode;
  className?: string;
  color?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
      className={cn("group/spot surface relative overflow-hidden rounded-2xl", className)}
      style={{ ["--spot" as string]: color }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx, 50%) var(--my, 0%), rgb(var(--spot) / 0.12), transparent 45%)",
        }}
      />
      {children}
    </div>
  );
}
