import { Mail } from "lucide-react";
import { Ambient } from "@/components/shared/ambient";
import { PrimaryCta } from "@/components/shared/cta-buttons";
import { Reveal } from "@/components/motion/reveal";
import { site } from "@/content/site";

export function FinalCta({
  title = "Have a challenge worth solving?",
  body = "Let's turn your next big idea into something exceptional.",
  cta = "Start a Conversation",
}: {
  title?: string;
  body?: string;
  cta?: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="relative pb-24 sm:pb-32">
      <Reveal className="container-page">
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-white/10 bg-ink-900 px-6 py-20 text-center sm:px-12 sm:py-28">
          <Ambient variant="cta" className="-z-10" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-grid opacity-50 mask-radial" />
          <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet/60 to-transparent" />
          <h2 id="cta-title" className="mx-auto max-w-3xl font-display text-4xl font-medium leading-[1.05] tracking-[-0.035em] text-text-100 sm:text-6xl">
            {title}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base text-text-400 sm:text-lg">{body}</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row">
            <PrimaryCta href="/contact" size="xl">
              {cta}
            </PrimaryCta>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 text-sm text-text-400 transition-colors hover:text-text-100"
            >
              <Mail className="size-4" aria-hidden />
              {site.email}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
