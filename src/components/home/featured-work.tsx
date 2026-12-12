import { featuredProjects } from "@/content/projects";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProjectCard } from "@/components/work/project-card";
import { Reveal } from "@/components/motion/reveal";
import { ArrowLink } from "@/components/shared/arrow-link";

export function FeaturedWork() {
  return (
    <section aria-labelledby="work-title" className="relative py-24 sm:py-32">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="container-page">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="work-title"
            eyebrow="Featured work"
            title={
              <>
                Studio builds that show <span className="text-gradient-accent">what&apos;s possible.</span>
              </>
            }
            description="Each project is a complete AsterCrest build, designed and engineered end to end to demonstrate how we approach real business problems."
          />
          <ArrowLink href="/work" className="shrink-0">
            View all work
          </ArrowLink>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {featuredProjects.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.1} className={i % 2 ? "md:mt-16" : undefined}>
              <ProjectCard project={p} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
