"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Sticky in-page index that highlights the service currently in view. */
export function ServiceIndex({ items }: { items: { slug: string; number: string; title: string }[] }) {
  const [active, setActive] = useState(items[0]?.slug);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    items.forEach((i) => {
      const el = document.getElementById(i.slug);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label="Services on this page" className="sticky top-28">
      <p className="mb-4 font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-text-400">On this page</p>
      <ul className="space-y-1 border-l border-white/[0.08]">
        {items.map((i) => (
          <li key={i.slug}>
            <a
              href={`#${i.slug}`}
              aria-current={active === i.slug ? "true" : undefined}
              className={cn(
                "-ml-px flex items-baseline gap-3 border-l py-2 pl-4 text-sm transition-colors duration-300",
                active === i.slug ? "border-violet text-text-100" : "border-transparent text-text-400 hover:text-text-100",
              )}
            >
              <span className="font-mono text-[0.6875rem]">{i.number}</span>
              {i.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
