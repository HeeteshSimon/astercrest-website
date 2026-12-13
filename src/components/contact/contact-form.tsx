"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, Mail } from "lucide-react";
import { budgetRanges, contactFormSchema, type BudgetCurrency, type ContactFormValues } from "@/lib/contact-schema";
import { serviceOptions, services } from "@/content/services";
import { site } from "@/content/site";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

const field =
  "h-12 rounded-xl border-white/10 bg-ink-950/60 px-4 text-[0.9375rem] text-text-100 placeholder:text-text-400 hover:border-white/20 focus-visible:border-violet/60 focus-visible:ring-violet/20 aria-invalid:border-destructive/70";

type Status = { state: "idle" } | { state: "success"; name: string } | { state: "error"; message: string };

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          id={id}
          role="alert"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="flex items-center gap-1.5 text-[0.8125rem] text-destructive"
        >
          <AlertCircle className="size-3.5 shrink-0" aria-hidden /> {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

export function ContactForm() {
  const uid = useId();
  const id = (n: string) => `${uid}-${n}`;
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [currency, setCurrency] = useState<BudgetCurrency>("USD");
  const startedAt = useRef<number>(0);
  const statusRef = useRef<HTMLDivElement>(null);

  const {
    register,
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", company: "", budget: "", message: "", website: "" },
  });

  useEffect(() => {
    startedAt.current = Date.now();
    // Preselect a service when arriving from a service page (?service=slug).
    const slug = new URLSearchParams(window.location.search).get("service");
    const match = services.find((s) => s.slug === slug);
    if (match) setValue("service", match.title as ContactFormValues["service"]);
  }, [setValue]);

  useEffect(() => {
    if (status.state !== "idle") statusRef.current?.focus();
  }, [status]);

  async function submit(values: ContactFormValues) {
    setStatus({ state: "idle" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, startedAt: startedAt.current }),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string };
      if (res.ok && body.ok) {
        setStatus({ state: "success", name: values.name.split(" ")[0] });
        reset();
        startedAt.current = Date.now();
      } else {
        setStatus({
          state: "error",
          message: body.message ?? `Something went wrong. Please try again or email us at ${site.email}.`,
        });
      }
    } catch {
      setStatus({
        state: "error",
        message: `We couldn't reach the server. Check your connection, or email us at ${site.email}.`,
      });
    }
  }

  if (status.state === "success") {
    return (
      <motion.div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex min-h-[32rem] flex-col items-center justify-center rounded-2xl text-center outline-none"
      >
        <span className="grid size-16 place-items-center rounded-full bg-teal/15 text-teal ring-1 ring-teal/30">
          <CheckCircle2 className="size-7" aria-hidden />
        </span>
        <h2 className="mt-7 font-display text-3xl font-medium tracking-tight text-text-100">
          Thank you, {status.name}.
        </h2>
        <p className="mt-4 max-w-md leading-relaxed text-text-400">
          Your enquiry has been sent to the AsterCrest team. We review every message personally and will reply by
          email once we have considered the details you shared.
        </p>
        <Button variant="outline" size="lg" className="mt-8" onClick={() => setStatus({ state: "idle" })}>
          Send another enquiry
        </Button>
      </motion.div>
    );
  }

  const describedBy = (name: keyof ContactFormValues) => (errors[name] ? id(`${name}-error`) : undefined);

  return (
    <form onSubmit={(e) => void handleSubmit(submit, () => setStatus({ state: "idle" }))(e)} noValidate className="space-y-6" aria-describedby={id("required-note")}>
      <AnimatePresence>
        {status.state === "error" && (
          <motion.div
            ref={statusRef}
            tabIndex={-1}
            role="alert"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex gap-3 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-text-100 outline-none"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden />
            <div>
              <p>{status.message}</p>
              <a href={`mailto:${site.email}`} className="mt-1 inline-flex items-center gap-1.5 text-violet underline-offset-4 hover:underline">
                <Mail className="size-3.5" aria-hidden /> {site.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2.5">
          <Label htmlFor={id("name")} className="text-text-100/90">
            Full name <span className="text-violet" aria-hidden>*</span>
          </Label>
          <Input
            id={id("name")}
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={!!errors.name}
            aria-describedby={describedBy("name")}
            aria-required
            className={field}
            {...register("name")}
          />
          <FieldError id={id("name-error")} message={errors.name?.message} />
        </div>
        <div className="space-y-2.5">
          <Label htmlFor={id("email")} className="text-text-100/90">
            Business email <span className="text-violet" aria-hidden>*</span>
          </Label>
          <Input
            id={id("email")}
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@company.com"
            aria-invalid={!!errors.email}
            aria-describedby={describedBy("email")}
            aria-required
            className={field}
            {...register("email")}
          />
          <FieldError id={id("email-error")} message={errors.email?.message} />
        </div>
      </div>

      <div className="space-y-2.5">
        <Label htmlFor={id("company")} className="text-text-100/90">
          Company <span className="font-normal text-text-400">(optional)</span>
        </Label>
        <Input
          id={id("company")}
          autoComplete="organization"
          placeholder="Company or organisation"
          aria-invalid={!!errors.company}
          aria-describedby={describedBy("company")}
          className={field}
          {...register("company")}
        />
        <FieldError id={id("company-error")} message={errors.company?.message} />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2.5">
          <Label htmlFor={id("service")} className="text-text-100/90">
            Service interested in <span className="text-violet" aria-hidden>*</span>
          </Label>
          <Controller
            control={control}
            name="service"
            render={({ field: f }) => (
              <Select value={f.value ?? ""} onValueChange={(v) => f.onChange(v)}>
                <SelectTrigger
                  id={id("service")}
                  onBlur={f.onBlur}
                  aria-invalid={!!errors.service}
                  aria-describedby={describedBy("service")}
                  aria-required
                  className={cn(field, "w-full data-[size=default]:h-12")}
                >
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent position="popper" className="rounded-xl border-white/10 bg-popover">
                  {serviceOptions.map((o) => (
                    <SelectItem key={o} value={o} className="rounded-lg py-2.5">
                      {o}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          <FieldError id={id("service-error")} message={errors.service?.message} />
        </div>
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-3">
            <Label htmlFor={id("budget")} className="text-text-100/90">
              Estimated budget <span className="font-normal text-text-400">(optional)</span>
            </Label>
            <div role="group" aria-label="Budget currency" className="flex rounded-full border border-white/10 p-0.5 text-[0.6875rem]">
              {(Object.keys(budgetRanges) as BudgetCurrency[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={currency === c}
                  onClick={() => {
                    if (c === currency) return;
                    setCurrency(c);
                    setValue("budget", "");
                  }}
                  className={cn(
                    "rounded-full px-2.5 py-0.5 font-mono transition-colors",
                    currency === c ? "bg-white/10 text-text-100" : "text-text-400 hover:text-text-100",
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <Controller
            control={control}
            name="budget"
            render={({ field: f }) => (
              <Select value={f.value ?? ""} onValueChange={(v) => f.onChange(v)}>
                <SelectTrigger id={id("budget")} onBlur={f.onBlur} className={cn(field, "w-full data-[size=default]:h-12")}>
                  <SelectValue placeholder="Select a range" />
                </SelectTrigger>
                <SelectContent position="popper" className="rounded-xl border-white/10 bg-popover">
                  {budgetRanges[currency].map((o) => (
                    <SelectItem key={o} value={o} className="rounded-lg py-2.5">
                      {o}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </div>
      </div>

      <div className="space-y-2.5">
        <Label htmlFor={id("message")} className="text-text-100/90">
          Project description <span className="text-violet" aria-hidden>*</span>
        </Label>
        <Textarea
          id={id("message")}
          rows={6}
          placeholder="What are you looking to build or improve? Share the problem, any existing systems and what success would look like."
          aria-invalid={!!errors.message}
          aria-describedby={describedBy("message")}
          aria-required
          className={cn(field, "h-auto min-h-40 resize-y py-3.5 leading-relaxed")}
          {...register("message")}
        />
        <FieldError id={id("message-error")} message={errors.message?.message} />
      </div>

      {/* Honeypot: hidden from people and assistive tech, attractive to bots. */}
      <div aria-hidden className="pointer-events-none absolute left-0 top-0 size-px overflow-hidden opacity-0">
        <label htmlFor={id("website")}>Website</label>
        <input id={id("website")} type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div className="flex flex-col gap-5 border-t border-white/[0.07] pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p id={id("required-note")} className="max-w-sm text-xs leading-relaxed text-text-400">
          Fields marked <span className="text-violet">*</span> are required. By sending this form you agree to our{" "}
          <a href="/privacy" className="text-text-100 underline-offset-4 hover:underline">
            Privacy Policy
          </a>
          .
        </p>
        <Button type="submit" size="xl" disabled={isSubmitting} className="w-full sm:w-auto">
          {isSubmitting ? (
            <>
              <Loader2 className="animate-spin" aria-hidden /> Sending…
            </>
          ) : (
            <>
              Send enquiry <ArrowRight aria-hidden className="transition-transform group-hover/button:translate-x-0.5" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
