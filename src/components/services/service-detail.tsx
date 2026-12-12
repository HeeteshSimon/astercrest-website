import Link from "next/link";
import { ArrowRight, Check, CircleAlert } from "lucide-react";
import type { Service } from "@/content/services";
import { getProject } from "@/content/projects";
import { ServiceIcon } from "@/components/shared/service-icon";
import { Tag } from "@/components/shared/tag";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

function Label({ children }: { children: React.ReactNode }) {
  return <h3 className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-text-400">{children}</h3>;
}

export function ServiceDetail({ service }: { service: Service }) {
  const related = service.relatedProjects.map(getProject).filter((p) => p !== undefined);
  return (
    <section id={service.slug} aria-labelledby={`${service.slug}-title`} className="scroll-mt-28 border-t border-white/[0.07] py-20 first:border-t-0 first:pt-0 sm:py-24">
      <Reveal>
        <div className="flex items-center gap-4">
          <span className="grid size-12 place-items-center rounded-xl border border-white/10 bg-ink-900 text-violet">
            <ServiceIcon name={service.icon} className="size-5" />
          </span>
          <span className="font-mono text-sm text-text-400">{service.number} / 05</span>
        </div>
        <h2 id={`${service.slug}-title`} className="mt-7 font-display text-4xl font-medium tracking-[-0.03em] text-text-100 sm:text-5xl">
          {service.title}
        </h2>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-text-400">{service.pitch}</p>
      </Reveal>

      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        <Reveal className="surface rounded-2xl p-7">
          <Label>Business challenges</Label>
          <ul className="mt-5 space-y-4">
            {service.challenges.map((c) => (
              <li key={c} className="flex gap-3 text-[0.9375rem] leading-relaxed text-text-100/85">
                <CircleAlert className="mt-1 size-4 shrink-0 text-violet/80" aria-hidden />
                {c}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.08} className="surface rounded-2xl p-7">
          <Label>Typical deliverables</Label>
          <ul className="mt-5 space-y-4">
            {service.deliverables.map((d) => (
              <li key={d} className="flex gap-3 text-[0.9375rem] leading-relaxed text-text-100/85">
                <Check className="mt-1 size-4 shrink-0 text-teal" aria-hidden />
                {d}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <div className="mt-12">
        <Reveal>
          <Label>Solutions we offer</Label>
        </Reveal>
        <RevealGroup className="mt-5 grid gap-4 md:grid-cols-3">
          {service.solutions.map((s, i) => (
            <RevealItem key={s.title} className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-transparent p-6">
              <span className="font-mono text-xs text-violet">0{i + 1}</span>
              <h3 className="mt-4 font-display text-lg font-medium tracking-tight text-text-100">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-400">{s.body}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        <Reveal>
          <Label>Technical capabilities</Label>
          <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
            {service.capabilities.map((c) => (
              <li key={c} className="flex items-center gap-2.5 text-sm text-text-100/85">
                <span aria-hidden className="size-1 rounded-full bg-teal" />
                {c}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.08}>
          <Label>Technologies we use</Label>
          <ul className="mt-5 flex flex-wrap gap-2">
            {service.technologies.map((t) => (
              <li key={t}>
                <Tag className="px-3 py-1.5 text-xs text-text-100/80">{t}</Tag>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {related.length > 0 && (
        <Reveal className="mt-12">
          <Label>Relevant work</Label>
          <ul className="mt-5 grid gap-3 sm:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/work/${p.slug}`}
                  className="group flex h-full flex-col justify-between gap-4 rounded-xl border border-white/[0.08] bg-ink-900/60 p-5 transition-colors duration-300 hover:border-violet/40"
                >
                  <span className="font-display text-[0.9375rem] font-medium leading-snug text-text-100">{p.title}</span>
                  <span className="inline-flex items-center gap-1 text-xs text-text-400 transition-colors group-hover:text-violet">
                    View case study <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      )}

      <Reveal className="mt-12 flex flex-col gap-5 rounded-2xl border border-violet/20 bg-gradient-to-r from-violet/[0.08] via-transparent to-teal/[0.05] p-7 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xl font-display text-lg leading-snug text-text-100">
          Exploring {service.title.toLowerCase().replace("ai ", "AI ")}? Tell us about the challenge and we&apos;ll
          outline a practical approach.
        </p>
        <div className="flex shrink-0 flex-wrap items-center gap-4">
          <Button asChild size="lg">
            <Link href={`/contact?service=${service.slug}`}>
              Discuss your project <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}

