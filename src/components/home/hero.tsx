import { HeroVisual } from "./hero-visual";
import { PrimaryCta, SecondaryCta } from "@/components/shared/cta-buttons";
import { Ambient } from "@/components/shared/ambient";

const headline = ["Technology", "should", "move", "businesses", "forward."];

const chips = [
  { label: "agent.plan(objective)", dot: "bg-violet", pos: "left-[4%] top-[18%]", delay: "0s" },
  { label: "retrieve · hybrid · rerank", dot: "bg-teal", pos: "right-[2%] top-[30%]", delay: "-2s" },
  { label: "pipeline.validate()", dot: "bg-teal", pos: "left-[10%] bottom-[20%]", delay: "-4s" },
  { label: "human-in-the-loop ✓", dot: "bg-violet", pos: "right-[8%] bottom-[12%]", delay: "-1s" },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-28 sm:pt-32 lg:pt-36">
      <Ambient variant="hero" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid mask-radial opacity-60" />

      <div className="container-page relative grid min-h-[calc(100svh-7rem)] items-center gap-6 pb-24 lg:grid-cols-12 lg:pb-28">
        {/* Visual — behind text on mobile, right column on desktop */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 top-4 -z-10 aspect-square w-[34rem] opacity-50 sm:-right-10 sm:w-[40rem] lg:pointer-events-auto lg:relative lg:right-auto lg:top-auto lg:order-2 lg:col-span-6 lg:-mr-16 lg:w-auto lg:opacity-100 xl:-mr-24"
        >
          <div className="absolute inset-[18%] rounded-full bg-[radial-gradient(closest-side,rgb(167_139_250/0.22),rgb(85_214_190/0.06)_60%,transparent)] blur-2xl" />
          <HeroVisual className="absolute inset-0 h-full w-full" />
          <div className="hidden lg:block">
            {chips.map((c) => (
              <span
                key={c.label}
                className={`glass absolute ${c.pos} flex animate-float items-center gap-2 rounded-full px-3 py-1.5 font-mono text-[0.6875rem] text-text-100/90 shadow-lg shadow-black/30`}
                style={{ animationDelay: c.delay }}
              >
                <span className={`size-1.5 rounded-full ${c.dot} animate-pulse-soft`} />
                {c.label}
              </span>
            ))}
          </div>
        </div>

        <div className="relative lg:order-1 lg:col-span-6 lg:pr-4">
          <p
            className="inline-flex animate-rise items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] py-1 pl-1.5 pr-3.5 text-xs text-text-400"
            style={{ animationDelay: "0.05s" }}
          >
            <span className="rounded-full bg-violet/15 px-2 py-0.5 font-mono text-[0.625rem] uppercase tracking-wider text-violet">
              Studio
            </span>
            AI · Software · Automation · Data
          </p>

          <h1
            id="hero-title"
            className="mt-7 font-display text-[2.75rem] font-medium leading-[0.98] tracking-[-0.045em] text-text-100 min-[400px]:text-5xl sm:text-7xl xl:text-[5.5rem]"
          >
            {headline.map((word, i) => (
              <span key={word} className="inline-block overflow-hidden pb-[0.16em] -mb-[0.08em] align-bottom">
                <span
                  className={`inline-block animate-rise ${i >= 3 ? "text-gradient" : ""}`}
                  style={{ animationDelay: `${0.12 + i * 0.08}s` }}
                >
                  {word}
                </span>
                {i < headline.length - 1 ? " " : null}
              </span>
            ))}
          </h1>

          <p
            className="mt-7 max-w-xl animate-rise text-base leading-relaxed text-text-400 sm:text-lg"
            style={{ animationDelay: "0.55s" }}
          >
            We engineer intelligent AI solutions, custom software, and automation systems that transform complex
            business challenges into meaningful outcomes.
          </p>

          <div className="mt-10 flex animate-rise flex-wrap items-center gap-3" style={{ animationDelay: "0.7s" }}>
            <PrimaryCta href="/work">Explore Our Work</PrimaryCta>
            <SecondaryCta href="/contact">Start a Project</SecondaryCta>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#capabilities"
        className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[0.625rem] uppercase tracking-[0.3em] text-text-400 transition-colors hover:text-text-100 sm:flex"
        aria-label="Scroll to capabilities"
      >
        Scroll
        <span className="relative h-10 w-px overflow-hidden bg-white/10">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scroll-cue_2.2s_cubic-bezier(0.65,0,0.35,1)_infinite] bg-gradient-to-b from-transparent to-violet" />
        </span>
      </a>
    </section>
  );
}
