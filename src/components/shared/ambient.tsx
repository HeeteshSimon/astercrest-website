import { cn } from "@/lib/utils";

/** Soft ambient light blooms. Purely decorative and GPU-cheap (static gradients). */
export function Ambient({ className, variant = "default" }: { className?: string; variant?: "default" | "hero" | "cta" }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        variant === "hero" && "[mask-image:linear-gradient(to_bottom,black_55%,transparent)]",
        className,
      )}
    >
      {variant === "hero" && (
        <>
          <div className="absolute -top-40 left-1/2 h-[42rem] w-[70rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(167_139_250/0.16),transparent)]" />
          <div className="absolute top-40 -right-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(closest-side,rgb(85_214_190/0.1),transparent)]" />
        </>
      )}
      {variant === "default" && (
        <div className="absolute -top-24 left-[10%] h-[28rem] w-[40rem] rounded-full bg-[radial-gradient(closest-side,rgb(167_139_250/0.09),transparent)]" />
      )}
      {variant === "cta" && (
        <>
          <div className="absolute left-1/2 top-1/2 h-[36rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(167_139_250/0.2),transparent)]" />
          <div className="absolute bottom-0 right-[15%] h-[20rem] w-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(85_214_190/0.14),transparent)]" />
        </>
      )}
    </div>
  );
}
