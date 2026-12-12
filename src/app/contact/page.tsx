import { Clock3, Mail, MessagesSquare, Sparkles } from "lucide-react";
import { site } from "@/content/site";
import { PageHero } from "@/components/shared/page-hero";
import { ContactForm } from "@/components/contact/contact-form";
import { Reveal } from "@/components/motion/reveal";
import { JsonLd } from "@/components/shared/json-ld";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact: Start a Project",
  description:
    "Tell AsterCrest about your AI, software, automation or data project. Send an enquiry or email astercrest@gmail.com.",
  path: "/contact",
});

const steps = [
  { icon: MessagesSquare, title: "We review your enquiry", body: "Every message is read by the team, not an auto-responder." },
  { icon: Clock3, title: "We reply by email", body: "We respond personally with questions or next steps once we've considered your request." },
  { icon: Sparkles, title: "We explore the fit", body: "If there's a fit, we'll suggest a short call to understand the problem in depth." },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        breadcrumb={[{ name: "Home", href: "/" }, { name: "Contact" }]}
        title={
          <>
            Let&apos;s build <span className="text-gradient">what matters.</span>
          </>
        }
        description="Share a few details about your project and the challenge behind it. The more context you give, the more useful our first reply will be."
      />

      <section aria-label="Enquiry" className="container-page grid gap-10 pb-24 sm:pb-32 lg:grid-cols-12 lg:gap-14">
        <div className="animate-rise lg:col-span-7" style={{ animationDelay: "0.2s" }}>
          <div className="surface relative overflow-clip rounded-[1.75rem] p-6 sm:p-10">
            <div aria-hidden className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(closest-side,rgb(167_139_250/0.16),transparent)]" />
            <div className="relative">
              <ContactForm />
            </div>
          </div>
        </div>

        <aside className="space-y-6 lg:col-span-5">
          <Reveal delay={0.08} className="rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-violet/[0.1] via-ink-900 to-ink-900 p-7 sm:p-8">
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-text-400">Prefer email?</p>
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent("Project enquiry")}`}
              className="group mt-4 flex items-center gap-3 font-display text-xl font-medium tracking-tight text-text-100 transition-colors hover:text-violet sm:text-2xl"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-violet/15 text-violet">
                <Mail className="size-5" aria-hidden />
              </span>
              <span className="break-all">{site.email}</span>
            </a>
            <p className="mt-5 text-sm leading-relaxed text-text-400">
              Write to us directly with your project details, attachments or questions. Enquiries are welcome from
              organisations anywhere in the world.
            </p>
          </Reveal>

          <Reveal delay={0.16} className="rounded-[1.75rem] border border-white/[0.08] p-7 sm:p-8">
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-text-400">What happens next</p>
            <ol className="mt-6 space-y-6">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="relative grid size-10 shrink-0 place-items-center rounded-full border border-white/10 bg-ink-900 text-teal">
                    <s.icon className="size-4" aria-hidden />
                    {i < steps.length - 1 && (
                      <span aria-hidden className="absolute left-1/2 top-full h-6 w-px -translate-x-1/2 bg-white/10" />
                    )}
                  </span>
                  <div>
                    <p className="font-display font-medium text-text-100">{s.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-text-400">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </aside>
      </section>

      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: `Contact ${site.name}`,
            url: absoluteUrl("/contact"),
            mainEntity: { "@id": `${site.url}/#organization` },
          },
          breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]),
        ]}
      />
    </>
  );
}
