import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, CircleDot } from "lucide-react";
import { categoryLabel, getProject, projects } from "@/content/projects";
import { getService } from "@/content/services";
import { site } from "@/content/site";
import { PageHero } from "@/components/shared/page-hero";
import { ProjectMockup } from "@/components/work/mockups";
import { ScaledFrame } from "@/components/work/scaled-frame";
import { ArchitectureDiagram } from "@/components/work/architecture-diagram";
import { Tag } from "@/components/shared/tag";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { FinalCta } from "@/components/shared/final-cta";
import { JsonLd } from "@/components/shared/json-ld";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

// Every case study is prerendered at build time from local content, so the
// page is served statically; it opts out of the shared App Shell because the
// entire page depends on the slug.
export const instant = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.title} Case Study`,
    description: `${project.summary} ${project.overview}`.slice(0, 158).replace(/\s+\S*$/, "") + "…",
    path: `/work/${project.slug}`,
    ogType: "article",
    defaultImage: false,
  });
}

function Block({
  id,
  label,
  index,
  children,
}: {
  id: string;
  label: string;
  index: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28 border-t border-white/[0.07] py-16 sm:py-20">
      <div className="grid gap-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-3">
          <p className="font-mono text-xs text-violet">{index}</p>
          <h2 id={`${id}-title`} className="mt-3 font-display text-2xl font-medium tracking-tight text-text-100">
            {label}
          </h2>
        </Reveal>
        <div className="lg:col-span-9">{children}</div>
      </div>
    </section>
  );
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(idx + 1) % projects.length];
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const relatedServices = project.services.map(getService).filter((s) => s !== undefined);
  const path = `/work/${project.slug}`;
  const sections = ["overview", "problem", "solution", "architecture", "implementation", "stack"]
    .concat(project.capabilities ? ["capabilities"] : [])
    .concat("results");
  const num = (id: string) => String(sections.indexOf(id) + 1).padStart(2, "0");

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${absoluteUrl(path)}#casestudy`,
    name: project.title,
    headline: `${project.title} Case Study`,
    description: project.overview,
    url: absoluteUrl(path),
    image: absoluteUrl(`${path}/opengraph-image`),
    keywords: project.tags.join(", "),
    genre: "Case study",
    creator: { "@id": `${site.url}/#organization` },
    publisher: { "@id": `${site.url}/#organization` },
    about: relatedServices.map((s) => ({ "@type": "Service", name: s.title })),
  };

  return (
    <article>
      <PageHero
        eyebrow={`Case study · ${project.categories.map((c) => categoryLabel[c]).join(" · ")}`}
        breadcrumb={[{ name: "Home", href: "/" }, { name: "Work", href: "/work" }, { name: project.shortTitle }]}
        title={project.title}
        description={project.summary}
      >
        <ul className="flex flex-wrap gap-2" aria-label="Technologies">
          {project.tags.map((t) => (
            <li key={t}>
              <Tag className="px-3 py-1.5 text-xs text-text-100/80">{t}</Tag>
            </li>
          ))}
        </ul>
      </PageHero>

      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-ink-900 p-4 sm:p-10 lg:p-16">
            <div
              aria-hidden
              className={
                project.accent === "violet"
                  ? "absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgb(167_139_250/0.25),transparent_55%),radial-gradient(ellipse_at_90%_100%,rgb(85_214_190/0.12),transparent_50%)]"
                  : "absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgb(85_214_190/0.22),transparent_55%),radial-gradient(ellipse_at_10%_100%,rgb(167_139_250/0.14),transparent_50%)]"
              }
            />
            <div aria-hidden className="absolute inset-0 bg-grid opacity-50" />
            <div className="relative mx-auto max-w-5xl">
              <ScaledFrame>
                <ProjectMockup slug={project.slug} />
              </ScaledFrame>
            </div>
          </div>
        </Reveal>

        <dl className="mt-10 grid grid-cols-2 gap-6 border-b border-white/[0.07] pb-12 sm:grid-cols-4">
          {[
            ["Type", "AsterCrest studio build"],
            ["Disciplines", project.categories.map((c) => categoryLabel[c]).join(", ")],
            ["Services", relatedServices.map((s) => s.title).slice(0, 2).join(", ")],
            ["Core stack", project.tags.slice(0, 3).join(", ")],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-text-400">{k}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-text-100">{v}</dd>
            </div>
          ))}
        </dl>

        <Block id="overview" index={num("overview")} label="Overview">
          <Reveal>
            <p className="font-display text-2xl leading-snug tracking-tight text-text-100 sm:text-[1.75rem]">{project.overview}</p>
          </Reveal>
        </Block>

        <Block id="problem" index={num("problem")} label="The problem">
          <Reveal>
            <figure className="rounded-2xl border-l-2 border-violet/60 bg-violet/[0.05] px-6 py-5">
              <figcaption className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-violet">Scenario</figcaption>
              <p className="mt-2 text-lg leading-relaxed text-text-100/90">{project.scenario}</p>
            </figure>
          </Reveal>
          <RevealGroup as="ul" className="mt-8 space-y-4">
            {project.problems.map((pt) => (
              <RevealItem as="li" key={pt} className="flex gap-3 text-[0.9375rem] leading-relaxed text-text-100/85">
                <CircleDot className="mt-1 size-4 shrink-0 text-violet/80" aria-hidden />
                {pt}
              </RevealItem>
            ))}
          </RevealGroup>
        </Block>

        <Block id="solution" index={num("solution")} label="Proposed solution">
          <Reveal>
            <p className="text-lg leading-relaxed text-text-400">{project.solution.lead}</p>
          </Reveal>
          <RevealGroup
            className={`mt-8 grid gap-4 sm:grid-cols-2 ${project.solution.points.length === 3 ? "lg:grid-cols-3" : ""}`}
          >
            {project.solution.points.map((s, i) => (
              <RevealItem key={s.title} className="surface rounded-2xl p-6">
                <span className="font-mono text-xs text-teal">0{i + 1}</span>
                <h3 className="mt-4 font-display text-lg font-medium tracking-tight text-text-100">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-400">{s.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Block>

        <section id="architecture" aria-labelledby="architecture-title" className="scroll-mt-28 border-t border-white/[0.07] py-16 sm:py-20">
          <Reveal className="mb-8">
            <p className="font-mono text-xs text-violet">{num("architecture")}</p>
            <h2 id="architecture-title" className="mt-3 font-display text-2xl font-medium tracking-tight text-text-100">
              Technical architecture
            </h2>
          </Reveal>
          <Reveal>
            <ArchitectureDiagram layers={project.architecture.layers} caption={project.architecture.caption} />
          </Reveal>
        </section>

        <Block id="implementation" index={num("implementation")} label="Implementation details">
          <ol className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
            {project.implementation.map((step, i) => (
              <Reveal as="li" key={step.title} className="grid gap-3 py-7 sm:grid-cols-[4rem_1fr]">
                <span className="font-display text-3xl font-medium text-text-400/40">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-lg font-medium tracking-tight text-text-100">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-text-400">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </Block>

        <Block id="stack" index={num("stack")} label="Technology stack">
          <RevealGroup className="grid gap-4 sm:grid-cols-2">
            {project.stack.map((g) => (
              <RevealItem key={g.group} className="rounded-2xl border border-white/[0.08] bg-ink-900/60 p-6">
                <h3 className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-text-400">{g.group}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <li key={it}>
                      <Tag className="px-3 py-1.5 text-xs text-text-100/85">{it}</Tag>
                    </li>
                  ))}
                </ul>
              </RevealItem>
            ))}
          </RevealGroup>
        </Block>

        {project.capabilities && (
          <Block id="capabilities" index={num("capabilities")} label="Key capabilities">
            <RevealGroup as="ul" className="grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-3">
              {project.capabilities.map((c) => (
                <RevealItem as="li" key={c.title} className="bg-ink-950 p-6 transition-colors duration-500 hover:bg-ink-900">
                  <h3 className="font-display text-base font-medium text-text-100">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-400">{c.body}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </Block>
        )}

        <Block id="results" index={num("results")} label={project.functionality.heading}>
          <Reveal>
            <p className="text-text-400">{project.functionality.intro}</p>
          </Reveal>
          <RevealGroup as="ul" className="mt-6 space-y-3">
            {project.functionality.items.map((d) => (
              <RevealItem as="li" key={d} className="flex gap-4 rounded-xl border border-teal/15 bg-teal/[0.04] p-5 text-[0.9375rem] leading-relaxed text-text-100/90">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-teal/15 text-teal">
                  <Check className="size-3.5" aria-hidden />
                </span>
                {d}
              </RevealItem>
            ))}
          </RevealGroup>
        </Block>

        <nav aria-label="More case studies" className="grid gap-4 border-t border-white/[0.07] py-16 sm:grid-cols-2">
          <Link href={`/work/${prev.slug}`} className="group surface flex flex-col gap-3 rounded-2xl p-6 transition-colors hover:border-white/20">
            <span className="inline-flex items-center gap-2 text-xs text-text-400">
              <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden /> Previous
            </span>
            <span className="font-display text-xl font-medium tracking-tight text-text-100">{prev.title}</span>
          </Link>
          <Link href={`/work/${next.slug}`} className="group surface flex flex-col items-end gap-3 rounded-2xl p-6 text-right transition-colors hover:border-white/20">
            <span className="inline-flex items-center gap-2 text-xs text-text-400">
              Next <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </span>
            <span className="font-display text-xl font-medium tracking-tight text-text-100">{next.title}</span>
          </Link>
        </nav>
      </div>

      <FinalCta title="Want something like this for your business?" body="We can adapt this approach to your data, systems and goals. Let's talk about what you need." />
      <JsonLd
        data={[
          articleJsonLd,
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: project.title, path },
          ]),
        ]}
      />
    </article>
  );
}
