import { Layers, Rocket, Handshake } from "lucide-react";
import { principles, site } from "@/content/site";
import { services } from "@/content/services";
import { projects } from "@/content/projects";
import { processSteps } from "@/content/site";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Counter } from "@/components/motion/counter";
import { Process } from "@/components/home/process";
import { FinalCta } from "@/components/shared/final-cta";
import { JsonLd } from "@/components/shared/json-ld";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About the Studio",
  description:
    "AsterCrest is an independent technology studio combining AI engineering, software development, automation and data expertise to build systems that matter.",
  path: "/about",
});

const engagements = [
  {
    icon: Rocket,
    title: "Prototype sprints",
    body: "A focused engagement to validate an idea on your own data and come away with a working proof of concept and an honest assessment.",
  },
  {
    icon: Layers,
    title: "Project builds",
    body: "End-to-end design and engineering of a defined product or system, from architecture through to production deployment and handover.",
  },
  {
    icon: Handshake,
    title: "Ongoing partnership",
    body: "Continued engineering capacity to evolve, monitor and improve your systems as your needs and the technology change.",
  },
];

export default function AboutPage() {
  const stats = [
    { value: services.length, label: "Service disciplines" },
    { value: projects.length, label: "Published studio builds" },
    { value: processSteps.length, label: "Stage delivery process" },
    { value: new Set(services.flatMap((s) => s.technologies)).size, label: "Technologies across our stack" },
  ];

  return (
    <>
      <PageHero
        eyebrow="About AsterCrest"
        breadcrumb={[{ name: "Home", href: "/" }, { name: "About" }]}
        title={
          <>
            An independent studio for <span className="text-gradient">technology that matters.</span>
          </>
        }
        description={site.description}
      />

      <section aria-labelledby="mission-title" className="relative py-20 sm:py-28">
        <div className="container-page grid gap-14 lg:grid-cols-12">
          <div className="animate-rise lg:col-span-5">
            <p className="eyebrow">Our mission</p>
            <h2 id="mission-title" className="mt-5 font-display text-3xl font-medium leading-tight tracking-[-0.03em] text-text-100 sm:text-4xl">
              {site.tagline}
            </h2>
          </div>
          <div className="animate-rise space-y-6 text-lg leading-relaxed text-text-400 lg:col-span-7" style={{ animationDelay: "0.1s" }}>
            <p>
              AsterCrest exists to close the gap between what modern technology makes possible and what organisations
              actually put into production. AI, automation and data have moved fast; turning them into dependable,
              secure systems that people use every day still takes careful engineering.
            </p>
            <p>
              We work as a focused studio: a small, senior team that takes ownership from discovery to delivery. That
              means fewer hand-offs, direct communication with the people building your system, and decisions made
              with both the business goal and the long-term architecture in mind.
            </p>
            <p className="text-text-100">
              Our measure of success is simple: systems that solve a real problem, that your team understands, and that
              keep working long after launch.
            </p>
          </div>
        </div>
      </section>

      <section aria-label="Studio at a glance" className="border-y border-white/[0.06] bg-ink-900/40">
        <ul className="container-page grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <li
              key={s.label}
              className={`flex flex-col gap-2 py-10 sm:px-6 ${i % 2 ? "pl-6 border-l border-white/[0.06]" : ""} ${i >= 2 ? "border-t border-white/[0.06] lg:border-t-0" : ""} ${i === 2 ? "lg:border-l lg:pl-6" : ""}`}
            >
              <Counter value={s.value} className="font-display text-5xl font-medium tracking-tight text-text-100 sm:text-6xl" />
              <span className="text-sm text-text-400">{s.label}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="values-title" className="py-24 sm:py-32">
        <div className="container-page">
          <SectionHeading
            id="values-title"
            eyebrow="What we believe"
            title="Principles that shape every engagement."
            description="These are the standards we hold ourselves to, on every project and at every stage."
          />
          <RevealGroup as="ol" className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {principles.map((p, i) => (
              <RevealItem as="li" key={p.title} className="surface rounded-2xl p-7">
                <span className="font-mono text-xs text-violet">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 font-display text-xl font-medium tracking-tight text-text-100">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-text-400">{p.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section aria-labelledby="engage-title" className="relative overflow-hidden bg-ink-900/50 py-24 sm:py-32">
        <div aria-hidden className="absolute inset-0 bg-grid opacity-40 mask-fade-y" />
        <div className="container-page relative">
          <SectionHeading
            id="engage-title"
            eyebrow="How we engage"
            title="Flexible ways to work together."
            description="Every organisation is at a different stage. We shape the engagement around where you are and what you need next."
          />
          <RevealGroup className="mt-14 grid gap-4 md:grid-cols-3">
            {engagements.map((e) => (
              <RevealItem key={e.title} className="rounded-2xl border border-white/[0.08] bg-ink-950/70 p-7">
                <span className="grid size-11 place-items-center rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent text-teal">
                  <e.icon className="size-5" strokeWidth={1.5} aria-hidden />
                </span>
                <h3 className="mt-6 font-display text-xl font-medium tracking-tight text-text-100">{e.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-text-400">{e.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <Process compact />
      <FinalCta />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
    </>
  );
}
