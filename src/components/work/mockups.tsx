import { cn } from "@/lib/utils";
import {
  Bot,
  Check,
  CircleAlert,
  FileText,
  Search,
  Sparkles,
  User,
} from "lucide-react";

/* Original UI visualisations for each studio build. Decorative: hidden from AT. */

function Window({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "relative flex h-full w-full flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0b1020] text-[10px] leading-tight text-text-400 shadow-2xl shadow-black/50",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.02] px-3 py-2">
        <span className="flex gap-1">
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/15" />
        </span>
        <span className="mx-auto rounded-md bg-white/[0.04] px-3 py-0.5 font-mono text-[9px] text-text-400">
          {title}
        </span>
        <span className="w-8" />
      </div>
      <div className="relative min-h-0 flex-1">{children}</div>
    </div>
  );
}

function Bar({ w, className }: { w: string; className?: string }) {
  return <span className={cn("block h-1.5 rounded-full bg-white/10", className)} style={{ width: w }} />;
}

export function KnowledgeAssistantMockup() {
  return (
    <Window title="knowledge.assistant / chat">
      <div className="grid h-full grid-cols-[1fr_2.4fr_1.3fr]">
        <div className="space-y-2 border-r border-white/[0.06] p-3">
          <div className="mb-3 flex items-center gap-1.5 rounded-md border border-white/10 px-2 py-1.5">
            <Search className="size-3" /> <span>Search</span>
          </div>
          {["Onboarding steps", "Security policy", "Expense rules", "API standards"].map((t, i) => (
            <div key={t} className={cn("rounded-md px-2 py-1.5", i === 2 && "bg-violet/10 text-text-100")}>
              {t}
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-3 p-3">
          <div className="ml-auto flex max-w-[85%] items-start gap-2 rounded-lg rounded-tr-sm bg-white/[0.06] px-2.5 py-2 text-text-100">
            What is the approval limit for travel expenses?
            <User className="size-3 shrink-0" />
          </div>
          <div className="flex max-w-[92%] items-start gap-2">
            <span className="grid size-5 shrink-0 place-items-center rounded-md bg-gradient-to-br from-violet to-teal text-ink-950">
              <Sparkles className="size-3" />
            </span>
            <div className="space-y-1.5 rounded-lg rounded-tl-sm border border-violet/20 bg-violet/[0.06] px-2.5 py-2 text-text-100/90">
              <p>
                Travel expenses above the standard threshold need line-manager approval before booking
                <sup className="ml-0.5 rounded bg-violet/25 px-1 text-[8px] text-violet">1</sup>. International
                travel also requires finance sign-off
                <sup className="ml-0.5 rounded bg-teal/25 px-1 text-[8px] text-teal">2</sup>.
              </p>
              <div className="flex gap-1.5 pt-1">
                <span className="rounded border border-white/10 px-1.5 py-0.5">Expense Policy · §4.2</span>
                <span className="rounded border border-white/10 px-1.5 py-0.5">Travel Guide · p.6</span>
              </div>
            </div>
          </div>
          <div className="mt-auto flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.02] px-2.5 py-2">
            <span className="flex-1 text-text-400">Ask a follow-up…</span>
            <span className="h-4 w-6 rounded bg-violet/80" />
          </div>
        </div>
        <div className="space-y-2 border-l border-white/[0.06] p-3">
          <p className="font-mono text-[8px] uppercase tracking-widest text-text-400">Sources</p>
          {[
            ["Expense Policy", "0.92", "bg-violet"],
            ["Travel Guide", "0.88", "bg-teal"],
            ["Finance FAQ", "0.71", "bg-white/30"],
          ].map(([n, s, c]) => (
            <div key={n} className="rounded-md border border-white/[0.07] bg-white/[0.02] p-2">
              <div className="flex items-center gap-1.5 text-text-100/90">
                <FileText className="size-3" /> {n}
              </div>
              <div className="mt-1.5 flex items-center gap-1.5">
                <span className="h-1 flex-1 rounded-full bg-white/10">
                  <span className={cn("block h-1 rounded-full", c)} style={{ width: `${Number(s) * 100}%` }} />
                </span>
                <span className="font-mono text-[8px]">{s}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Window>
  );
}

export function ServiceDeskMockup() {
  const rows = [
    ["Cannot access VPN", "Network", "P2", 94, "Auto-routed"],
    ["Laptop battery failing", "Hardware", "P3", 89, "Auto-routed"],
    ["Request access to CRM", "Access", "P3", 97, "Workflow"],
    ["Invoice not received", "Billing", "P2", 62, "Review"],
    ["Email sync issue", "Software", "P3", 91, "Auto-routed"],
  ] as const;
  return (
    <Window title="service.desk / triage">
      <div className="grid h-full grid-cols-[2.3fr_1fr]">
        <div className="p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-display text-[11px] text-text-100">Incoming queue</span>
            <span className="rounded-full bg-teal/15 px-2 py-0.5 text-[8px] text-teal">AI triage on</span>
          </div>
          <div className="grid grid-cols-[1.6fr_0.8fr_0.4fr_0.9fr_0.8fr] gap-2 border-b border-white/[0.06] pb-1.5 font-mono text-[8px] uppercase tracking-wider text-text-400">
            <span>Ticket</span><span>Category</span><span>Pri</span><span>Confidence</span><span>Action</span>
          </div>
          {rows.map(([t, c, p, conf, a], i) => (
            <div
              key={t}
              className={cn(
                "grid grid-cols-[1.6fr_0.8fr_0.4fr_0.9fr_0.8fr] items-center gap-2 border-b border-white/[0.04] py-1.5",
                i === 0 && "bg-violet/[0.06]",
              )}
            >
              <span className="truncate text-text-100/90">{t}</span>
              <span className="truncate rounded bg-white/[0.05] px-1.5 py-0.5">{c}</span>
              <span>{p}</span>
              <span className="flex items-center gap-1">
                <span className="h-1 flex-1 rounded-full bg-white/10">
                  <span
                    className={cn("block h-1 rounded-full", conf > 80 ? "bg-teal" : "bg-amber-300/80")}
                    style={{ width: `${conf}%` }}
                  />
                </span>
              </span>
              <span className={cn("truncate", a === "Review" ? "text-amber-300/90" : "text-teal")}>{a}</span>
            </div>
          ))}
        </div>
        <div className="space-y-2 border-l border-white/[0.06] p-3">
          <p className="font-mono text-[8px] uppercase tracking-widest text-text-400">Suggested reply</p>
          <div className="space-y-1.5 rounded-md border border-violet/20 bg-violet/[0.06] p-2">
            <Bar w="92%" className="bg-white/20" />
            <Bar w="80%" className="bg-white/15" />
            <Bar w="86%" className="bg-white/15" />
            <Bar w="54%" className="bg-white/15" />
          </div>
          <p className="pt-1 font-mono text-[8px] uppercase tracking-widest text-text-400">Related</p>
          {["KB: VPN reset guide", "Resolved: similar issue"].map((k) => (
            <div key={k} className="flex items-center gap-1.5 rounded-md border border-white/[0.07] px-2 py-1.5">
              <FileText className="size-3 text-teal" /> <span className="truncate">{k}</span>
            </div>
          ))}
          <div className="mt-2 flex gap-1.5">
            <span className="flex-1 rounded-md bg-violet/80 py-1 text-center text-ink-950">Send</span>
            <span className="flex-1 rounded-md border border-white/10 py-1 text-center">Edit</span>
          </div>
        </div>
      </div>
    </Window>
  );
}

export function FinancialPipelineMockup() {
  const stages = [
    ["Extract", "done"],
    ["Transform", "done"],
    ["Validate", "active"],
    ["Publish", "idle"],
  ] as const;
  const fields = [
    ["Document type", "Invoice", true],
    ["Issue date", "Normalised", true],
    ["Currency", "Converted", true],
    ["Line items", "Parsed", true],
    ["Total vs lines", "Mismatch", false],
  ] as const;
  return (
    <Window title="finance.pipeline / run">
      <div className="flex h-full flex-col gap-3 p-3">
        <div className="flex items-center gap-1.5">
          {stages.map(([s, state], i) => (
            <div key={s} className="flex flex-1 items-center gap-1.5">
              <div
                className={cn(
                  "flex flex-1 items-center gap-1.5 rounded-md border px-2 py-1.5",
                  state === "done" && "border-teal/30 bg-teal/[0.07] text-teal",
                  state === "active" && "border-violet/40 bg-violet/10 text-violet",
                  state === "idle" && "border-white/10",
                )}
              >
                <span
                  className={cn(
                    "size-1.5 rounded-full",
                    state === "done" ? "bg-teal" : state === "active" ? "bg-violet animate-pulse-soft" : "bg-white/20",
                  )}
                />
                {s}
              </div>
              {i < stages.length - 1 && <span className="h-px w-2 bg-white/15" />}
            </div>
          ))}
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-[1.4fr_1fr] gap-3">
          <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-2.5">
            <p className="mb-2 font-mono text-[8px] uppercase tracking-widest text-text-400">Validation checks</p>
            {fields.map(([k, v, ok]) => (
              <div key={k} className="flex items-center justify-between border-b border-white/[0.04] py-1.5 last:border-0">
                <span className="text-text-100/85">{k}</span>
                <span className={cn("flex items-center gap-1", ok ? "text-teal" : "text-amber-300/90")}>
                  {ok ? <Check className="size-3" /> : <CircleAlert className="size-3" />} {v}
                </span>
              </div>
            ))}
          </div>
          <div className="flex flex-col rounded-lg border border-white/[0.07] bg-white/[0.02] p-2.5">
            <div className="mb-2 flex items-baseline justify-between">
              <p className="font-mono text-[8px] uppercase tracking-widest text-text-400">Records per run</p>
              <span className="font-display text-[12px] text-text-100">
                1,760 <span className="font-mono text-[8px] text-text-400">latest</span>
              </span>
            </div>
            <div className="flex flex-1 gap-1.5">
              <div className="flex flex-col justify-between pb-0.5 text-right font-mono text-[7px] text-text-400">
                <span>2k</span>
                <span>1k</span>
                <span>0</span>
              </div>
              <div className="flex flex-1 items-end gap-1 border-b border-l border-white/10 pl-1">
              {[38, 52, 44, 66, 58, 74, 62, 80, 70, 88].map((h, i) => (
                <span
                  key={i}
                  className={cn("flex-1 rounded-sm", i === 9 ? "bg-gradient-to-t from-violet/60 to-violet" : "bg-teal/30")}
                  style={{ height: `${h}%` }}
                />
              ))}
              </div>
            </div>
            <div className="mt-2 rounded-md bg-amber-300/10 px-2 py-1 text-amber-200/90">1 item sent to review</div>
          </div>
        </div>
      </div>
    </Window>
  );
}

export function MultiAgentMockup() {
  const agents = [
    { name: "Research", x: 18, y: 22, c: "teal" },
    { name: "Data", x: 82, y: 22, c: "teal" },
    { name: "Writer", x: 18, y: 80, c: "violet" },
    { name: "Reviewer", x: 82, y: 80, c: "violet" },
  ];
  return (
    <Window title="agents.platform / task-graph">
      <div className="grid h-full grid-cols-[1.7fr_1fr]">
        <div className="relative">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            {agents.map((a) => (
              <line
                key={a.name}
                x1="50"
                y1="51"
                x2={a.x}
                y2={a.y}
                stroke={a.c === "teal" ? "#55D6BE" : "#A78BFA"}
                strokeOpacity="0.45"
                strokeWidth="0.5"
                strokeDasharray="1.5 1.5"
                vectorEffect="non-scaling-stroke"
                className="animate-dash"
              />
            ))}
          </svg>
          <div className="absolute left-1/2 top-[51%] -translate-x-1/2 -translate-y-1/2">
            <div className="flex flex-col items-center gap-1 rounded-xl border border-violet/40 bg-violet/10 px-3 py-2 text-text-100 shadow-[0_0_30px_-6px_rgb(167_139_250/0.6)]">
              <Bot className="size-4 text-violet" />
              <span className="font-display text-[11px]">Planner</span>
              <span className="font-mono text-[8px] text-text-400">4 steps</span>
            </div>
          </div>
          {agents.map((a) => (
            <div
              key={a.name}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${a.x}%`, top: `${a.y}%` }}
            >
              <div className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#121a2b] px-2 py-1.5 text-text-100/90">
                <span className={cn("size-1.5 rounded-full", a.c === "teal" ? "bg-teal" : "bg-violet")} />
                {a.name}
              </div>
            </div>
          ))}
        </div>
        <div className="space-y-1.5 border-l border-white/[0.06] p-3">
          <p className="mb-1 font-mono text-[8px] uppercase tracking-widest text-text-400">Execution trace</p>
          {[
            ["plan", "Decompose objective", "done"],
            ["research", "Gather context", "done"],
            ["data", "Query records", "done"],
            ["writer", "Draft summary", "run"],
            ["review", "Await approval", "wait"],
          ].map(([a, t, s]) => (
            <div key={a} className="flex items-start gap-1.5 rounded-md border border-white/[0.06] bg-white/[0.02] px-2 py-1.5">
              <span
                className={cn(
                  "mt-0.5 size-1.5 shrink-0 rounded-full",
                  s === "done" ? "bg-teal" : s === "run" ? "bg-violet animate-pulse-soft" : "bg-white/25",
                )}
              />
              <span>
                <span className="block font-mono text-[8px] text-text-400">{a}</span>
                <span className="text-text-100/90">{t}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </Window>
  );
}

export function AnalyticsMockup() {
  return (
    <Window title="ops.analytics / overview">
      <div className="flex h-full flex-col gap-2.5 p-3">
        <div className="grid grid-cols-4 gap-2">
          {["Throughput", "Backlog", "Cycle time", "Data freshness"].map((k, i) => (
            <div key={k} className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-2">
              <p className="text-[8px] uppercase tracking-wider text-text-400">{k}</p>
              <svg viewBox="0 0 60 18" className="mt-1.5 h-5 w-full">
                <polyline
                  fill="none"
                  stroke={i % 2 ? "#55D6BE" : "#A78BFA"}
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={["0,14 10,12 20,13 30,8 40,9 50,5 60,3", "0,6 10,8 20,7 30,10 40,9 50,12 60,13", "0,10 10,9 20,11 30,7 40,8 50,6 60,7", "0,12 10,11 20,8 30,9 40,6 50,5 60,4"][i]}
                />
              </svg>
            </div>
          ))}
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-[1.6fr_1fr] gap-2.5">
          <div className="relative rounded-lg border border-white/[0.07] bg-white/[0.02] p-2.5">
            <p className="text-[8px] uppercase tracking-wider text-text-400">Volume by week</p>
            <svg viewBox="0 0 200 80" preserveAspectRatio="none" className="absolute inset-x-2.5 bottom-2.5 h-[70%] w-[calc(100%-1.25rem)]">
              <defs>
                <linearGradient id="am-fill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="#A78BFA" stopOpacity="0.35" />
                  <stop offset="1" stopColor="#A78BFA" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0,60 C20,55 30,40 50,42 S80,30 100,34 S130,18 150,22 S180,10 200,12 L200,80 L0,80 Z" fill="url(#am-fill)" />
              <path d="M0,60 C20,55 30,40 50,42 S80,30 100,34 S130,18 150,22 S180,10 200,12" fill="none" stroke="#A78BFA" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
              <path d="M0,70 C25,66 40,58 60,60 S90,50 110,52 S150,40 170,44 S190,36 200,38" fill="none" stroke="#55D6BE" strokeWidth="1.2" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
          <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-2.5">
            <p className="mb-2 text-[8px] uppercase tracking-wider text-text-400">By team</p>
            {[82, 64, 51, 38, 26].map((v, i) => (
              <div key={i} className="mb-1.5 flex items-center gap-1.5">
                <Bar w="28%" className="bg-white/15" />
                <span className="h-1.5 flex-1 rounded-full bg-white/[0.06]">
                  <span className="block h-1.5 rounded-full bg-gradient-to-r from-teal/70 to-teal" style={{ width: `${v}%` }} />
                </span>
              </div>
            ))}
            <div className="mt-2 flex items-center gap-1 text-teal">
              <Check className="size-3" /> All data tests passing
            </div>
          </div>
        </div>
      </div>
    </Window>
  );
}

export function IntegrationMockup() {
  const nodes = [
    { n: "ERP", x: 14, y: 24 },
    { n: "CRM", x: 14, y: 76 },
    { n: "Ops app", x: 86, y: 24 },
    { n: "Partner API", x: 86, y: 76 },
  ];
  return (
    <Window title="integration.gateway / events">
      <div className="grid h-full grid-rows-[1.5fr_1fr]">
        <div className="relative">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            {nodes.map((n, i) => (
              <path
                key={n.n}
                d={`M50,50 C${(50 + n.x) / 2},50 ${(50 + n.x) / 2},${n.y} ${n.x},${n.y}`}
                fill="none"
                stroke={i % 2 ? "#55D6BE" : "#A78BFA"}
                strokeOpacity="0.5"
                strokeWidth="0.5"
                strokeDasharray="1.5 1.5"
                vectorEffect="non-scaling-stroke"
                className="animate-dash"
              />
            ))}
          </svg>
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-xl border border-violet/40 bg-violet/10 px-3 py-2 text-center text-text-100 shadow-[0_0_30px_-6px_rgb(167_139_250/0.6)]">
            <span className="block font-display text-[11px]">Gateway</span>
            <span className="font-mono text-[8px] text-text-400">v2 · events</span>
          </div>
          {nodes.map((n) => (
            <div
              key={n.n}
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-lg border border-white/10 bg-[#121a2b] px-2 py-1.5 text-text-100/90"
              style={{ left: `${n.x}%`, top: `${n.y}%` }}
            >
              {n.n}
            </div>
          ))}
        </div>
        <div className="space-y-1 border-t border-white/[0.06] p-3 font-mono text-[8.5px]">
          {[
            ["order.updated", "ERP → Ops app", "delivered"],
            ["customer.created", "CRM → ERP", "delivered"],
            ["invoice.posted", "ERP → Partner API", "retrying"],
          ].map(([e, r, s]) => (
            <div key={e} className="flex items-center justify-between rounded bg-white/[0.02] px-2 py-1">
              <span className="text-violet">{e}</span>
              <span>{r}</span>
              <span className={s === "delivered" ? "text-teal" : "text-amber-300/90"}>{s}</span>
            </div>
          ))}
        </div>
      </div>
    </Window>
  );
}

const map: Record<string, () => React.JSX.Element> = {
  "enterprise-ai-knowledge-assistant": KnowledgeAssistantMockup,
  "intelligent-service-desk-automation": ServiceDeskMockup,
  "automated-financial-data-processing": FinancialPipelineMockup,
  "multi-agent-business-workflow-platform": MultiAgentMockup,
  "operations-analytics-hub": AnalyticsMockup,
  "enterprise-integration-gateway": IntegrationMockup,
};

export function ProjectMockup({ slug }: { slug: string }) {
  const Comp = map[slug];
  return Comp ? <Comp /> : null;
}
