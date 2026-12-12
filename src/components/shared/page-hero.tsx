import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Ambient } from "@/components/shared/ambient";

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  breadcrumb?: { name: string; href?: string }[];
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden pb-16 pt-36 sm:pb-20 sm:pt-44">
      <Ambient variant="hero" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid mask-radial opacity-50" />
      <div className="container-page">
        {breadcrumb && (
          <nav aria-label="Breadcrumb" className="mb-8 animate-rise">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-text-400">
              {breadcrumb.map((b, i) => (
                <li key={b.name} className="flex items-center gap-1.5">
                  {b.href ? (
                    <Link href={b.href} className="transition-colors hover:text-text-100">
                      {b.name}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-text-100/80">
                      {b.name}
                    </span>
                  )}
                  {i < breadcrumb.length - 1 && <ChevronRight className="size-3 opacity-50" aria-hidden />}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <p className="eyebrow inline-flex animate-rise items-center gap-3">
          <span aria-hidden className="h-px w-6 bg-gradient-to-r from-teal to-transparent" />
          {eyebrow}
        </p>
        <h1
          className="mt-6 max-w-5xl animate-rise font-display text-[2.6rem] font-medium leading-[1.02] tracking-[-0.04em] text-text-100 sm:text-6xl lg:text-[5rem]"
          style={{ animationDelay: "0.08s" }}
        >
          {title}
        </h1>
        {description && (
          <p
            className="mt-7 max-w-2xl animate-rise text-base leading-relaxed text-text-400 sm:text-lg"
            style={{ animationDelay: "0.18s" }}
          >
            {description}
          </p>
        )}
        {children && (
          <div className="mt-10 animate-rise" style={{ animationDelay: "0.28s" }}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
