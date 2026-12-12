import { BrainCircuit, Code2, DatabaseZap, Workflow } from "lucide-react";
import { capabilities } from "@/content/site";

const icons = { ai: BrainCircuit, software: Code2, automation: Workflow, data: DatabaseZap } as const;

export function Capabilities() {
  return (
    <section id="capabilities" aria-labelledby="capabilities-title" className="relative border-y border-white/[0.06] bg-ink-900/40">
      <h2 id="capabilities-title" className="sr-only">Core capabilities</h2>
      <ul className="container-page grid grid-cols-1 divide-y divide-white/[0.06] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        {capabilities.map((c, i) => {
          const Icon = icons[c.key];
          return (
            <li
              key={c.key}
              className="group relative flex gap-4 px-1 py-8 sm:px-6 lg:flex-col lg:py-10 [&:nth-child(2)]:sm:border-l [&:nth-child(3)]:sm:border-t [&:nth-child(4)]:sm:border-l [&:nth-child(4)]:sm:border-t lg:[&:nth-child(n)]:border-t-0 border-white/[0.06]"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent text-violet transition-colors duration-500 group-hover:text-teal">
                <Icon className="size-5" strokeWidth={1.5} aria-hidden />
              </span>
              <div>
                <p className="flex items-baseline gap-3 font-display text-lg font-medium tracking-tight text-text-100">
                  {c.title}
                  <span className="font-mono text-[0.625rem] text-text-400">0{i + 1}</span>
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-text-400">{c.body}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
