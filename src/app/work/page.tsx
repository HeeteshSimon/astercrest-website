import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { PageHero } from "@/components/shared/page-hero";
import { PortfolioGrid } from "@/components/work/portfolio-grid";
import { ProjectCard } from "@/components/work/project-card";
import { FinalCta } from "@/components/shared/final-cta";
import { JsonLd } from "@/components/shared/json-ld";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Work: AI, Automation & Software Case Studies",
  description:
    "Explore AsterCrest studio builds: an enterprise AI knowledge assistant, service desk automation, financial data pipelines, multi-agent workflows and more.",
  path: "/work",
});

export default function WorkPage() {
  const cards = Object.fromEntries(
    projects.map((p, i) => [p.slug, <ProjectCard key={p.slug} project={p} index={i} headingLevel="h2" showFeatured />]),
  );

  const listJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${site.name} work`,
    url: absoluteUrl("/work"),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: projects.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: absoluteUrl(`/work/${p.slug}`),
        name: p.title,
      })),
    },
  };

  return (
    <>
      <PageHero
        eyebrow="Work"
        breadcrumb={[{ name: "Home", href: "/" }, { name: "Work" }]}
        title={
          <>
            Six studio builds, <span className="text-gradient">documented in detail.</span>
          </>
        }
        description="A portfolio of AsterCrest studio builds across AI, software, automation and data. Each one is fully designed and engineered by the studio, with a detailed case study of the problem, architecture and implementation."
      />
      <section aria-label="Projects" className="container-page pb-24 sm:pb-32">
        <PortfolioGrid cards={cards} />
      </section>
      <FinalCta title="Have a project in mind?" body="Tell us what you are working on and we will show you how we would approach it." cta="Start a Project" />
      <JsonLd data={[listJsonLd, breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Work", path: "/work" }])]} />
    </>
  );
}
