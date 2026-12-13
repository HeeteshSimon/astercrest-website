import { services } from "@/content/services";
import { site } from "@/content/site";
import { PageHero } from "@/components/shared/page-hero";
import { ServiceDetail } from "@/components/services/service-detail";
import { ServiceIndex } from "@/components/services/service-index";
import { ServiceIcon } from "@/components/shared/service-icon";
import { FinalCta } from "@/components/shared/final-cta";
import { JsonLd } from "@/components/shared/json-ld";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services: AI, Software, Automation & Data",
  description:
    "AI agents and RAG systems, custom software engineering, intelligent automation, data engineering and AI consulting from the AsterCrest studio.",
  path: "/services",
});

const servicesJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: `${site.name} services`,
  itemListElement: services.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Service",
      "@id": `${absoluteUrl("/services")}#${s.slug}`,
      name: s.title,
      description: s.summary,
      serviceType: s.title,
      url: `${absoluteUrl("/services")}#${s.slug}`,
      provider: { "@id": `${site.url}/#organization` },
      areaServed: "Worldwide",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: s.title,
        itemListElement: s.offerings.map((o) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: o },
        })),
      },
    },
  })),
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        breadcrumb={[{ name: "Home", href: "/" }, { name: "Services" }]}
        title={
          <>
            What we build, <span className="text-gradient">and how we build it.</span>
          </>
        }
        description="AI assistants and agents, custom software, process automation and data pipelines. Each service below covers the problems it addresses, what we deliver and the tools we use."
      >
        <ul className="flex flex-wrap gap-2">
          {services.map((s) => (
            <li key={s.slug}>
              <a
                href={`#${s.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-text-100/85 transition-colors hover:border-violet/40 hover:text-text-100"
              >
                <ServiceIcon name={s.icon} className="size-4 text-violet" />
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      <div className="container-page grid gap-12 pb-12 pt-8 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <ServiceIndex items={services.map(({ slug, number, title }) => ({ slug, number, title }))} />
        </aside>
        <div className="lg:col-span-9">
          {services.map((s) => (
            <ServiceDetail key={s.slug} service={s} />
          ))}
        </div>
      </div>

      <FinalCta />
      <JsonLd data={[servicesJsonLd, breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])]} />
    </>
  );
}
