export const site = {
  name: "AsterCrest",
  legalName: "AsterCrest",
  // Canonical origin. Uses NEXT_PUBLIC_SITE_URL when set; otherwise Vercel's production
  // domain (the custom domain once attached, the *.vercel.app address before that).
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://astercrest.in")
  ).replace(/\/$/, ""),
  domains: ["astercrest.in", "astercrest.net", "astercrest.org"],
  email: "astercrest@gmail.com",
  tagline: "Engineering the next. Building what matters.",
  description:
    "AsterCrest is an independent technology studio building intelligent AI solutions, enterprise software, automation systems and next-generation digital experiences.",
  shortDescription:
    "Independent technology studio for AI engineering, custom software, intelligent automation and data engineering.",
  keywords: [
    "AI engineering studio",
    "AI agents",
    "retrieval-augmented generation",
    "LLM applications",
    "custom software development",
    "enterprise software",
    "intelligent automation",
    "workflow automation",
    "data engineering",
    "ETL pipelines",
    "AI consulting",
  ],
} as const;

export const mainNav = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const capabilities = [
  {
    key: "ai",
    title: "AI Engineering",
    body: "Agents, LLM applications and retrieval systems built for real workloads.",
  },
  {
    key: "software",
    title: "Software Development",
    body: "Custom platforms, APIs and integrations on scalable foundations.",
  },
  {
    key: "automation",
    title: "Intelligent Automation",
    body: "Workflows that remove manual effort without removing control.",
  },
  {
    key: "data",
    title: "Data Engineering",
    body: "Reliable pipelines that turn scattered data into decisions.",
  },
] as const;

export const principles = [
  {
    title: "Engineering-first",
    body: "Every engagement is led by hands-on engineering. Architecture, code quality and testing are treated as the product, not an afterthought.",
  },
  {
    title: "Business-oriented",
    body: "We start from the outcome you need: the cost removed, the decision made faster, the customer served better. Technology follows the problem.",
  },
  {
    title: "Practical AI",
    body: "We apply AI where it measurably helps, with evaluation, guardrails and human oversight designed in. No novelty for its own sake.",
  },
  {
    title: "Scalable architecture",
    body: "Systems are designed to grow: clear boundaries, observable services and infrastructure that scales with usage rather than ahead of it.",
  },
  {
    title: "Quality-focused delivery",
    body: "Automated tests, code review, documentation and secure defaults are part of every delivery, so what we hand over is maintainable.",
  },
  {
    title: "Transparent collaboration",
    body: "Clear scope, regular demos and a shared view of progress, trade-offs and risks, so you can see where the work stands at any point.",
  },
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Discover",
    body: "Understand business requirements and identify opportunities.",
    detail: ["Stakeholder workshops", "Process and data review", "Opportunity mapping"],
  },
  {
    step: "02",
    title: "Architect",
    body: "Design the solution and define the technical architecture.",
    detail: ["Solution design", "Technology selection", "Delivery roadmap"],
  },
  {
    step: "03",
    title: "Engineer",
    body: "Build, test, and refine the solution.",
    detail: ["Iterative sprints", "Automated testing", "Regular demos"],
  },
  {
    step: "04",
    title: "Deliver & Evolve",
    body: "Deploy, monitor, optimize, and improve.",
    detail: ["Production rollout", "Monitoring and evaluation", "Continuous improvement"],
  },
] as const;
