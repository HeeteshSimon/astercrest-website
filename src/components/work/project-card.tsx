import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { categoryLabel } from "@/content/projects";
import { ProjectMockup } from "./mockups";
import { ScaledFrame } from "./scaled-frame";
import { Tag } from "@/components/shared/tag";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  index,
  size = "default",
  headingLevel = "h3",
  showFeatured = false,
}: {
  showFeatured?: boolean;
  project: Project;
  index?: number;
  size?: "default" | "large";
  headingLevel?: "h2" | "h3";
}) {
  const H = headingLevel;
  return (
    <article className="group relative h-full">
      <Link
        href={`/work/${project.slug}`}
        className="surface relative flex h-full flex-col overflow-hidden rounded-2xl transition-[border-color,transform,box-shadow] duration-500 hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_30px_60px_-30px_rgb(167_139_250/0.35)]"
      >
        {/* Visual */}
        <div className="relative overflow-hidden border-b border-white/[0.06] bg-ink-900">
          <div
            aria-hidden
            className={cn(
              "absolute inset-0 opacity-70 transition-opacity duration-700 group-hover:opacity-100",
              project.accent === "violet"
                ? "bg-[radial-gradient(ellipse_at_30%_0%,rgb(167_139_250/0.28),transparent_60%)]"
                : "bg-[radial-gradient(ellipse_at_70%_0%,rgb(85_214_190/0.22),transparent_60%)]",
            )}
          />
          <div aria-hidden className="absolute inset-0 bg-grid opacity-50" />
          <div
            className={cn(
              "relative px-6 pt-8 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:scale-[1.015] sm:px-10 sm:pt-10",
              size === "large" && "lg:px-14 lg:pt-14",
            )}
          >
            <div className="-mb-6 [mask-image:linear-gradient(to_bottom,black_70%,transparent)]">
              <ScaledFrame>
                {/* Cards show a zoomed detail so they differ from the case study hero. */}
                <div className="h-[400px] w-[640px] overflow-hidden rounded-xl">
                  <div
                    className="h-full w-full"
                    style={{
                      transform: `scale(${project.cardCrop.zoom})`,
                      transformOrigin: `${project.cardCrop.x}% ${project.cardCrop.y}%`,
                    }}
                  >
                    <ProjectMockup slug={project.slug} />
                  </div>
                </div>
              </ScaledFrame>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col gap-4 p-6 sm:p-7">
          <div className="flex items-center justify-between gap-4 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-text-400">
            <span className="flex items-center gap-3">
              {showFeatured && project.featured && (
                <span className="rounded-full border border-violet/30 bg-violet/10 px-2 py-0.5 text-[0.625rem] tracking-[0.12em] text-violet">
                  Featured
                </span>
              )}
              {project.categories.map((c) => categoryLabel[c]).join(" · ")}
            </span>
            {typeof index === "number" && <span>{String(index + 1).padStart(2, "0")}</span>}
          </div>
          <div className="flex items-start justify-between gap-6">
            <H className="font-display text-xl font-medium leading-snug tracking-tight text-text-100 sm:text-2xl">
              {project.title}
            </H>
            <span className="mt-1 grid size-9 shrink-0 place-items-center rounded-full border border-white/10 text-text-100 transition-all duration-500 group-hover:rotate-45 group-hover:border-violet/50 group-hover:bg-violet group-hover:text-ink-950">
              <ArrowUpRight className="size-4" aria-hidden />
            </span>
          </div>
          <p className="text-sm leading-relaxed text-text-400">{project.summary}</p>
          <ul className="mt-auto flex flex-wrap gap-1.5 pt-2" aria-label="Technologies">
            {project.tags.slice(0, 4).map((t) => (
              <li key={t}>
                <Tag>{t}</Tag>
              </li>
            ))}
          </ul>
        </div>
      </Link>
    </article>
  );
}
