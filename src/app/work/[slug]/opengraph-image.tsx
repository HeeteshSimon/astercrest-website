import { categoryLabel, getProject, projects } from "@/content/projects";
import { ogSize, renderOg } from "@/lib/og/og-template";

export const alt = "AsterCrest case study";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  return renderOg({
    eyebrow: project ? `Case study · ${project.categories.map((c) => categoryLabel[c]).join(" · ")}` : "Case study",
    title: project?.title ?? "AsterCrest Work",
    subtitle: project?.summary,
  });
}
