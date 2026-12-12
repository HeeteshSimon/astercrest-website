import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Ambient } from "@/components/shared/ambient";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[80svh] items-center overflow-hidden pt-28">
      <Ambient variant="hero" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid mask-radial opacity-50" />
      <div className="container-page text-center">
        <p className="font-mono text-sm text-violet">404</p>
        <h1 className="mt-5 font-display text-5xl font-medium tracking-[-0.04em] text-text-100 sm:text-7xl">
          This page drifted out of orbit.
        </h1>
        <p className="mx-auto mt-6 max-w-md text-text-400">
          The page you are looking for doesn&apos;t exist or has moved. Let&apos;s get you back on course.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/">
              <ArrowLeft aria-hidden /> Back to home
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/work">View our work</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
