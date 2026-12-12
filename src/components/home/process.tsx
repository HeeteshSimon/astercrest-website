import { processSteps } from "@/content/site";
import { SectionHeading } from "@/components/shared/section-heading";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";

export function Process({ compact = false }: { compact?: boolean }) {
  return (
    <section aria-labelledby="process-title" className="relative py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          id="process-title"
          eyebrow="Our process"
          title="A clear path from idea to impact."
          description={compact ? undefined : "A proven, four-stage approach that keeps every engagement focused, transparent and moving forward."}
        />
        <RevealGroup as="ol" className="relative mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <div aria-hidden className="absolute left-0 right-0 top-[1.625rem] hidden h-px bg-gradient-to-r from-violet/50 via-teal/40 to-transparent lg:block" />
          {processSteps.map((s, i) => (
            <RevealItem as="li" key={s.step} className="relative">
              <div className="relative z-10 mb-7 hidden lg:flex">
                <span className="grid size-[3.25rem] place-items-center rounded-full border border-white/10 bg-ink-950 font-mono text-sm text-text-100 shadow-[0_0_0_6px_var(--ink-950)]">
                  <span className={i === 0 ? "text-violet" : i === 3 ? "text-teal" : ""}>{s.step}</span>
                </span>
              </div>
              <div className="surface group h-full rounded-2xl p-7 transition-colors duration-500 hover:border-white/20">
                <span className="font-mono text-xs text-violet lg:hidden">{s.step}</span>
                <h3 className="mt-3 font-display text-2xl font-medium tracking-tight text-text-100 lg:mt-0">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-text-400">{s.body}</p>
                <ul className="mt-6 space-y-2 border-t border-white/[0.06] pt-5">
                  {s.detail.map((d) => (
                    <li key={d} className="flex items-center gap-2 text-[0.8125rem] text-text-100/80">
                      <span aria-hidden className="size-1 rounded-full bg-teal" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
