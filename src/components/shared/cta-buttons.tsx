import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/motion/magnetic";

export function PrimaryCta({ href, children, size = "lg" }: { href: string; children: React.ReactNode; size?: "lg" | "xl" }) {
  return (
    <Magnetic>
      <Button asChild size={size}>
        <Link href={href}>
          {children}
          <ArrowRight className="transition-transform duration-300 group-hover/button:translate-x-0.5" aria-hidden />
        </Link>
      </Button>
    </Magnetic>
  );
}

export function SecondaryCta({ href, children, size = "lg" }: { href: string; children: React.ReactNode; size?: "lg" | "xl" }) {
  return (
    <Magnetic strength={0.18}>
      <Button asChild size={size} variant="outline">
        <Link href={href}>{children}</Link>
      </Button>
    </Magnetic>
  );
}
