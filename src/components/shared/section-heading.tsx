import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  as: Heading = "h2",
  id,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
  as?: "h1" | "h2";
  id?: string;
}) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-5",
        align === "center" && "items-center text-center mx-auto",
        "max-w-3xl",
        className,
      )}
    >
      {eyebrow ? (
        <p className="eyebrow inline-flex items-center gap-3">
          <span aria-hidden className="h-px w-6 bg-gradient-to-r from-teal to-transparent" />
          {eyebrow}
        </p>
      ) : null}
      <Heading
        id={id}
        className={cn(
          "font-display font-medium text-text-100",
          Heading === "h1"
            ? "text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-7xl tracking-[-0.035em]"
            : "text-[2.1rem] leading-[1.06] sm:text-5xl lg:text-[3.5rem] tracking-[-0.03em]",
        )}
      >
        {title}
      </Heading>
      {description ? (
        <p className="max-w-2xl text-base leading-relaxed text-text-400 sm:text-lg">{description}</p>
      ) : null}
    </Reveal>
  );
}
