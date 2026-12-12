import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { mainNav, site } from "@/content/site";
import { services } from "@/content/services";

export function SiteFooter() {
  return (
    <footer className="relative mt-auto overflow-hidden border-t border-white/[0.07] bg-ink-950">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet/40 to-transparent" />
      <div className="container-page grid gap-14 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5">
          <Link href="/" aria-label={`${site.name} home`} className="inline-block rounded-lg">
            <Logo />
          </Link>
          <p className="mt-6 max-w-sm font-display text-2xl leading-snug tracking-tight text-text-100">
            {site.tagline}
          </p>
          <a
            href={`mailto:${site.email}`}
            className="group mt-8 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-text-100 transition-colors hover:border-violet/40"
          >
            <Mail className="size-4 text-violet" aria-hidden />
            {site.email}
            <ArrowUpRight className="size-3.5 text-text-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </a>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 md:col-span-7">
          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-text-400">Studio</h2>
            <ul className="mt-5 space-y-3 text-sm">
              <li><Link className="text-text-100/85 transition-colors hover:text-violet" href="/">Home</Link></li>
              {mainNav.map((n) => (
                <li key={n.href}>
                  <Link className="text-text-100/85 transition-colors hover:text-violet" href={n.href}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="sm:col-span-2">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-text-400">Services</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link className="text-text-100/85 transition-colors hover:text-violet" href={`/services#${s.slug}`}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>

      <div className="border-t border-white/[0.06]">
        <div className="container-page flex flex-col gap-4 py-6 text-xs text-text-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {site.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="font-mono">{site.domains.join(" · ")}</span>
            <Link href="/privacy" className="transition-colors hover:text-text-100">Privacy Policy</Link>
          </div>
        </div>
      </div>

      <p aria-hidden className="pointer-events-none select-none overflow-hidden whitespace-nowrap text-center font-display text-[19vw] font-semibold leading-[0.78] tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgb(148_163_184/0.08)]">
        AsterCrest
      </p>
    </footer>
  );
}
