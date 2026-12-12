import type { ArchitectureLayer } from "@/content/projects";
import { cn } from "@/lib/utils";

/** Layered architecture illustration rendered from project data. */
export function ArchitectureDiagram({ layers, caption }: { layers: ArchitectureLayer[]; caption: string }) {
  return (
    <figure className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0a0f1d] p-5 sm:p-8">
      <div aria-hidden className="absolute inset-0 bg-grid opacity-60" />
      <div aria-hidden className="absolute -top-24 left-1/3 h-64 w-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(167_139_250/0.14),transparent)]" />
      <ol className="relative grid gap-3 lg:grid-cols-5 lg:gap-0">
        {layers.map((layer, i) => (
          <li key={layer.label} className="relative flex flex-col lg:px-3 first:lg:pl-0 last:lg:pr-0">
            <div className="mb-3 flex items-center gap-2">
              <span className="grid size-5 place-items-center rounded-md bg-white/[0.06] font-mono text-[0.625rem] text-text-400">
                {i + 1}
              </span>
              <span className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-text-400">{layer.label}</span>
            </div>
            <ul className="flex flex-row flex-wrap gap-2 lg:flex-col">
              {layer.nodes.map((n) => (
                <li
                  key={n.name}
                  className={cn(
                    "relative rounded-lg border px-3 py-2.5 text-[0.8125rem] leading-tight",
                    n.highlight
                      ? "border-violet/40 bg-violet/[0.09] text-text-100 shadow-[0_0_24px_-8px_rgb(167_139_250/0.6)]"
                      : "border-white/10 bg-white/[0.03] text-text-100/80",
                  )}
                >
                  {n.name}
                  {n.note && <span className="ml-1.5 font-mono text-[0.625rem] text-teal">{n.note}</span>}
                </li>
              ))}
            </ul>
            {i < layers.length - 1 && (
              <>
                {/* desktop connector */}
                <svg aria-hidden className="absolute -right-2 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-violet/70 lg:block" viewBox="0 0 16 16" fill="none">
                  <path d="M2 8h10m0 0L8 4m4 4l-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {/* mobile connector */}
                <span aria-hidden className="mx-auto mt-3 block h-5 w-px bg-gradient-to-b from-violet/60 to-transparent lg:hidden" />
              </>
            )}
          </li>
        ))}
      </ol>
      <div aria-hidden className="relative mt-6 hidden h-px overflow-hidden lg:block">
        <svg className="h-px w-full" preserveAspectRatio="none" viewBox="0 0 100 1">
          <line x1="0" y1="0.5" x2="100" y2="0.5" stroke="url(#arch-g)" strokeWidth="1" strokeDasharray="2 2" vectorEffect="non-scaling-stroke" className="animate-dash" />
          <defs>
            <linearGradient id="arch-g">
              <stop stopColor="#A78BFA" />
              <stop offset="1" stopColor="#55D6BE" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <figcaption className="relative mt-5 flex items-center gap-2 text-xs text-text-400">
        <span aria-hidden className="size-1.5 rounded-full bg-violet" /> {caption}
        <span className="ml-auto hidden items-center gap-2 sm:flex">
          <span aria-hidden className="h-2.5 w-4 rounded-sm border border-violet/40 bg-violet/[0.12]" /> Core component
        </span>
      </figcaption>
    </figure>
  );
}
