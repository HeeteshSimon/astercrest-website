import Link from "next/link";
import { site } from "@/content/site";
import { PageHero } from "@/components/shared/page-hero";
import { JsonLd } from "@/components/shared/json-ld";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How AsterCrest collects, uses and protects information submitted through this website.",
  path: "/privacy",
});

const LAST_UPDATED = "12 December 2026";

const sections = [
  {
    id: "overview",
    title: "Overview",
    body: (
      <>
        <p>
          This Privacy Policy explains how {site.name} (&quot;we&quot;, &quot;us&quot;) handles personal information
          when you visit {site.domains.join(", ")} or contact us through this website. We collect as little personal
          information as possible and use it only to respond to you and run the website.
        </p>
      </>
    ),
  },
  {
    id: "information",
    title: "Information we collect",
    body: (
      <>
        <p>
          <strong>Information you give us.</strong> When you submit the contact form, we receive your full name,
          email address, company (if provided), the service you are interested in, an estimated budget (if provided)
          and your project description. If you email us directly, we receive the contents of your email and any
          attachments.
        </p>
        <p>
          <strong>Technical information.</strong> When the contact form is submitted, our server processes your IP
          address and browser user-agent to protect the form against spam and abuse. Our hosting provider also keeps
          standard server logs, which may include IP addresses, pages requested and timestamps.
        </p>
        <p>
          <strong>Cookies and analytics.</strong> This website does not use advertising cookies or third-party
          tracking. If we introduce analytics in future, we will update this policy before doing so.
        </p>
      </>
    ),
  },
  {
    id: "use",
    title: "How we use your information",
    body: (
      <ul>
        <li>To read and respond to your enquiry and discuss a potential project.</li>
        <li>To keep a record of our correspondence with you.</li>
        <li>To protect the website and contact form from spam, fraud and abuse.</li>
        <li>To meet legal obligations where applicable.</li>
      </ul>
    ),
  },
  {
    id: "sharing",
    title: "How information is shared",
    body: (
      <>
        <p>We do not sell or rent your personal information. We share it only with service providers that help us run the website:</p>
        <ul>
          <li>
            <strong>Resend</strong> delivers contact form submissions to our inbox by email.
          </li>
          <li>
            <strong>Vercel</strong> hosts this website and processes server logs.
          </li>
          <li>
            <strong>Our email provider</strong> stores the enquiries and correspondence we receive.
          </li>
        </ul>
        <p>These providers process information on our behalf and may store it in countries other than your own.</p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep information",
    body: (
      <p>
        We keep enquiry emails for as long as needed to respond to you and to maintain a reasonable record of our
        business correspondence. You can ask us to delete your enquiry at any time.
      </p>
    ),
  },
  {
    id: "rights",
    title: "Your rights",
    body: (
      <>
        <p>
          Depending on where you live, data protection laws such as India&apos;s Digital Personal Data Protection Act,
          2023 or the EU and UK GDPR may give you rights to access, correct or delete your personal information, to
          withdraw consent and to raise a complaint.
        </p>
        <p>
          To make a request, email{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>. We will respond as required by applicable law.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "Security",
    body: (
      <p>
        The website is served over HTTPS, form submissions are validated on our server, and service credentials are
        stored as protected environment variables rather than in website code. No method of transmission or storage
        is completely secure, but we take reasonable steps to protect your information.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We may update this policy from time to time. The date at the top of this page shows when it was last
        revised.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p>
        Questions about this policy can be sent to <a href={`mailto:${site.email}`}>{site.email}</a> or through our{" "}
        <Link href="/contact">contact page</Link>.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        breadcrumb={[{ name: "Home", href: "/" }, { name: "Privacy Policy" }]}
        title="Privacy Policy"
        description={`Last updated ${LAST_UPDATED}.`}
      />
      <div className="container-page grid gap-12 pb-24 sm:pb-32 lg:grid-cols-12">
        <nav aria-label="Policy sections" className="hidden lg:col-span-3 lg:block">
          <ul className="sticky top-28 space-y-2 border-l border-white/[0.08] text-sm">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="-ml-px block border-l border-transparent py-1 pl-4 text-text-400 transition-colors hover:border-violet hover:text-text-100">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="max-w-3xl space-y-14 lg:col-span-9">
          {sections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="scroll-mt-28">
              <h2 id={`${s.id}-title`} className="font-display text-2xl font-medium tracking-tight text-text-100">
                {s.title}
              </h2>
              <div className="prose-policy mt-5 space-y-4 leading-relaxed text-text-400">{s.body}</div>
            </section>
          ))}
        </div>
      </div>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Privacy Policy", path: "/privacy" }])} />
    </>
  );
}
