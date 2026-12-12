import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { services } from "@/content/services";
import { SectionHeading } from "@/components/shared/section-heading";
import { ServiceIcon } from "@/components/shared/service-icon";
import { SpotlightCard } from "@/components/shared/spotlight-card";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { ArrowLink } from "@/components/shared/arrow-link";
import { cn } from "@/lib/utils";

export function ServicesSection() {
  return (
    <section aria-labelledby="services-title" className="relative py-24 sm:py-32">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="services-title"
            eyebrow="What we do"
            title={
              <>
                Five disciplines. <span className="text-text-400">One engineering standard.</span>
              </>
            }
            description="From first AI prototype to enterprise-scale platforms, we bring strategy, design and engineering together under one roof."
          />
          <ArrowLink href="/services" className="shrink-0">
            Explore all services
          </ArrowLink>
        </div>

        <RevealGroup className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {services.map((s, i) => (
            <RevealItem key={s.slug} className={cn(i < 2 ? "lg:col-span-3" : "lg:col-span-2", i === 4 && "md:col-span-2 lg:col-span-2")}>
              <SpotlightCard className="h-full" color={i % 2 ? "85 214 190" : "167 139 250"}>
                <Link href={`/services#${s.slug}`} className="relative flex h-full flex-col p-7 sm:p-8">
                  <div className="flex items-start justify-between">
                    <span className="grid size-12 place-items-center rounded-xl border border-white/10 bg-ink-900 text-violet shadow-inner shadow-white/5 transition-colors duration-500 group-hover/spot:border-violet/40">
                      <ServiceIcon name={s.icon} className="size-5" />
                    </span>
                    <span className="font-mono text-xs text-text-400">{s.number}</span>
                  </div>
                  <h3 className="mt-8 font-display text-2xl font-medium tracking-tight text-text-100">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-text-400">{s.summary}</p>
                  <ul className="mt-6 space-y-2.5 border-t border-white/[0.06] pt-6">
                    {s.offerings.map((o) => (
                      <li key={o} className="flex items-center gap-2.5 text-sm text-text-100/85">
                        <Check className="size-3.5 shrink-0 text-teal" aria-hidden />
                        {o}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-8 inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-text-100 transition-colors group-hover/spot:text-violet">
                    Learn more
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/spot:-translate-y-0.5 group-hover/spot:translate-x-0.5" aria-hidden />
                    <span className="sr-only">about {s.title}</span>
                  </span>
                </Link>
              </SpotlightCard>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
