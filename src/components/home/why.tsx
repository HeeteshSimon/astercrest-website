import { principles } from "@/content/site";
import { SectionHeading } from "@/components/shared/section-heading";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";

export function Why() {
  return (
    <section aria-labelledby="why-title" className="relative overflow-hidden bg-ink-900/50 py-24 sm:py-32">
      <div aria-hidden className="absolute inset-0 bg-grid opacity-40 mask-fade-y" />
      <div aria-hidden className="absolute -left-40 top-1/3 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(85_214_190/0.08),transparent)]" />
      <div className="container-page relative grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              id="why-title"
              eyebrow="Why AsterCrest"
              title="Built by engineers. Focused on outcomes."
              description="We combine deep technical capability with a clear focus on business value, so the systems we build are both sophisticated and genuinely useful."
            />
          </div>
        </div>
        <RevealGroup as="ol" className="grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.06] sm:grid-cols-2 lg:col-span-7">
          {principles.map((p, i) => (
            <RevealItem as="li" key={p.title} className="group relative bg-ink-950 p-7 transition-colors duration-500 hover:bg-ink-900 sm:p-8">
              <span className="font-mono text-xs text-violet">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-5 font-display text-xl font-medium tracking-tight text-text-100">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-text-400">{p.body}</p>
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-violet to-teal transition-transform duration-700 group-hover:scale-x-100" />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
