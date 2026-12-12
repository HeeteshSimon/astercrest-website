"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { projectCategories, projects, type ProjectCategory } from "@/content/projects";
import { cn } from "@/lib/utils";

/** Filterable grid. Cards are server-rendered and passed in by slug. */
export function PortfolioGrid({ cards }: { cards: Record<string, React.ReactNode> }) {
  const [filter, setFilter] = useState<"all" | ProjectCategory>("all");
  const visible = projects.filter((p) => filter === "all" || p.categories.includes(filter));

  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:none]">
        {projectCategories.map((c) => {
          const count = c.key === "all" ? projects.length : projects.filter((p) => p.categories.includes(c.key as ProjectCategory)).length;
          const active = filter === c.key;
          return (
            <button
              key={c.key}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(c.key)}
              className={cn(
                "relative shrink-0 rounded-full border px-4 py-2 text-sm transition-colors duration-300",
                active ? "border-transparent text-ink-950" : "border-white/10 text-text-400 hover:border-white/25 hover:text-text-100",
              )}
            >
              {active && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-full bg-text-100"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                {c.label}
                <span className={cn("font-mono text-[0.6875rem]", active ? "text-ink-950/60" : "text-text-400")}>{count}</span>
              </span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>

      <motion.ul layout className="mt-10 grid gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((p) => (
            <motion.li
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.97, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              {cards[p.slug]}
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
