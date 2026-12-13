export type ServiceIcon = "bot" | "code" | "workflow" | "database" | "compass";

export type Service = {
  slug: string;
  number: string;
  title: string;
  icon: ServiceIcon;
  summary: string;
  pitch: string;
  offerings: string[];
  challenges: string[];
  solutions: { title: string; body: string }[];
  capabilities: string[];
  technologies: string[];
  deliverables: string[];
  relatedProjects: string[];
  /** Closing line above the service's contact button. */
  ctaLine: string;
};

export const services: Service[] = [
  {
    slug: "ai-agentic-systems",
    number: "01",
    title: "AI & Agentic Systems",
    icon: "bot",
    summary:
      "AI agents, LLM applications and knowledge systems that understand your business context and act on it reliably.",
    pitch:
      "We build assistants and agents that answer from your own documents and data, cite their sources, and are tested against a fixed set of real questions before each release.",
    offerings: [
      "AI Agents",
      "Large Language Models",
      "Retrieval-Augmented Generation",
      "AI-powered knowledge systems",
      "Intelligent enterprise assistants",
    ],
    challenges: [
      "Critical knowledge is buried across documents, wikis and inboxes, and teams lose hours finding it.",
      "Generic chatbots give confident answers that are not grounded in your policies or data.",
      "Pilots stall because nobody can measure whether the AI is good enough to ship.",
      "Security teams need control over what a model can see and which systems an agent can touch.",
    ],
    solutions: [
      {
        title: "Grounded assistants",
        body: "Retrieval-augmented assistants that answer from your sources, cite them, and say so when they do not know.",
      },
      {
        title: "Task-executing agents",
        body: "Agents that plan multi-step work, call your tools and APIs, and escalate to people at the right moments.",
      },
      {
        title: "Evaluation and guardrails",
        body: "Test suites, quality metrics and policy controls so every release is measured before it reaches users.",
      },
    ],
    capabilities: [
      "Agent orchestration and tool use",
      "Hybrid semantic and keyword search",
      "Document ingestion and chunking",
      "LLM evaluation suites",
      "Permission-aware retrieval",
      "Tracing of model and tool calls",
    ],
    technologies: ["Claude", "OpenAI embeddings", "LangGraph", "PostgreSQL + pgvector", "Cohere Rerank", "Python", "TypeScript"],
    deliverables: [
      "Production AI assistant or agent",
      "Retrieval and ingestion pipeline",
      "Evaluation question set and results report",
      "Architecture and operations documentation",
    ],
    relatedProjects: [
      "enterprise-ai-knowledge-assistant",
      "multi-agent-business-workflow-platform",
      "intelligent-service-desk-automation",
    ],
    ctaLine: "Have documents people keep asking about, or a multi-step task you'd like an agent to take on? Tell us what it is.",
  },
  {
    slug: "software-engineering",
    number: "02",
    title: "Software Engineering",
    icon: "code",
    summary:
      "Custom web applications, backends and APIs engineered for performance, security and long-term maintainability.",
    pitch:
      "When off-the-shelf tools no longer fit, we design and build software around how your business works: web applications, backend services and APIs, with tests and a deployment pipeline from the first week.",
    offerings: [
      "Custom web applications",
      "Backend development",
      "API development",
      "Enterprise integrations",
      "Scalable architectures",
    ],
    challenges: [
      "Teams work around rigid tools with spreadsheets and manual hand-offs.",
      "Legacy systems are hard to change and do not talk to each other.",
      "The product slows down or breaks under heavier use.",
      "New features take too long because the codebase has no clear structure.",
    ],
    solutions: [
      {
        title: "Product-grade web apps",
        body: "Fast, accessible interfaces backed by well-structured services and clear domain models.",
      },
      {
        title: "APIs and integrations",
        body: "Documented, versioned APIs that connect your systems and open them safely to partners.",
      },
      {
        title: "Architecture that scales",
        body: "Cloud-native foundations with observability, automated delivery and sensible cost profiles.",
      },
    ],
    capabilities: [
      "Full-stack web development",
      "Contract-first REST APIs",
      "Event-driven integration",
      "Authentication and authorisation",
      "Database design",
      "CI/CD pipelines",
      "Legacy system integration",
    ],
    technologies: ["TypeScript", "Next.js", "React", "Node.js", "tRPC", "Python", "FastAPI", "PostgreSQL", "RabbitMQ", "OpenAPI", "Docker"],
    deliverables: [
      "Production web application or service",
      "API specification and developer docs",
      "Automated test suite and CI/CD pipeline",
      "Handover and maintenance guide",
    ],
    ctaLine: "If a spreadsheet or a nightly export is holding a process together, that's usually where we start.",
    relatedProjects: [
      "enterprise-integration-gateway",
      "multi-agent-business-workflow-platform",
      "enterprise-ai-knowledge-assistant",
    ],
  },
  {
    slug: "intelligent-automation",
    number: "03",
    title: "Intelligent Automation",
    icon: "workflow",
    summary:
      "Workflow and document automation that removes repetitive effort while keeping people in control of the decisions that matter.",
    pitch:
      "We automate processes end to end: a workflow engine for the steps, document extraction for the paperwork, integrations for the systems in between, and a review queue for the cases that need a person.",
    offerings: [
      "Workflow automation",
      "Document processing",
      "Enterprise process automation",
      "Business system integrations",
    ],
    challenges: [
      "Skilled people spend hours a week re-keying data between systems.",
      "Invoices, forms and emails arrive in every format and are read and routed by hand.",
      "Existing scripts fail silently, and nobody notices until something is missing.",
    ],
    solutions: [
      {
        title: "End-to-end workflows",
        body: "Orchestrated processes with retries, approvals, notifications and a full audit trail.",
      },
      {
        title: "Document intelligence",
        body: "Extraction and classification of invoices, forms and correspondence into structured, validated data.",
      },
      {
        title: "Human-in-the-loop review",
        body: "Confidence-based routing so people review exceptions instead of every single item.",
      },
    ],
    capabilities: [
      "Process mapping",
      "Workflow orchestration with retries",
      "Document extraction",
      "Classification and routing",
      "Review and exception queues",
      "Audit logging",
    ],
    technologies: ["Python", "Apache Airflow", "Celery", "AWS Textract", "Claude", "Webhooks"],
    deliverables: [
      "Automated workflow in production",
      "Document processing pipeline",
      "Review and exception interface",
      "Operational runbook and alerts",
    ],
    ctaLine: "Describe the process step by step, including the parts that are done by hand today.",
    relatedProjects: [
      "intelligent-service-desk-automation",
      "automated-financial-data-processing",
      "multi-agent-business-workflow-platform",
    ],
  },
  {
    slug: "data-analytics",
    number: "04",
    title: "Data & Analytics",
    icon: "database",
    summary:
      "Data pipelines, warehouses and analytics that give every team a reliable, shared view of the business.",
    pitch:
      "We build the pipelines and models that bring your sources into one warehouse, test the data on every load, and give each team dashboards built on the same metric definitions.",
    offerings: [
      "ETL pipelines",
      "Data engineering",
      "Business intelligence",
      "Data processing and analytics",
    ],
    challenges: [
      "Reports disagree because each team pulls data differently.",
      "Data lives in silos across SaaS tools, databases and spreadsheets.",
      "Month-end reporting depends on manual steps that only one person knows.",
    ],
    solutions: [
      {
        title: "Modern data pipelines",
        body: "Scheduled and event-driven ingestion with transformation, testing and lineage built in.",
      },
      {
        title: "One set of metric definitions",
        body: "A modelled warehouse where each metric is defined once, documented, and used by every dashboard.",
      },
    ],
    capabilities: [
      "Scheduled ingestion",
      "Data modelling",
      "Data quality and freshness tests",
      "Shared metric definitions",
      "Dashboard design",
    ],
    technologies: ["Python", "SQL", "dbt", "Apache Airflow", "Snowflake", "PostgreSQL", "Metabase"],
    deliverables: [
      "Production data pipelines",
      "Modelled data warehouse",
      "Data quality checks and alerts",
      "BI dashboards",
      "Data dictionary and lineage docs",
    ],
    ctaLine: "Tell us which numbers your teams argue about and where they come from.",
    relatedProjects: [
      "automated-financial-data-processing",
      "operations-analytics-hub",
      "enterprise-integration-gateway",
    ],
  },
  {
    slug: "ai-consulting-prototyping",
    number: "05",
    title: "AI Consulting & Prototyping",
    icon: "compass",
    summary:
      "Clear-eyed AI strategy and fast, working prototypes that prove value before you commit to a full build.",
    pitch:
      "We look at your processes and data, identify where AI would save time or money, and test the strongest idea with a working prototype on your own data before you commit to a full build.",
    offerings: [
      "AI opportunity assessment",
      "Technical architecture",
      "Proof of concepts",
      "Solution strategy",
    ],
    challenges: [
      "Leadership wants an AI strategy but the opportunities are unclear.",
      "There are many possible use cases and no way to prioritise them.",
      "Teams need evidence before they can secure budget.",
    ],
    solutions: [
      {
        title: "Opportunity assessment",
        body: "A structured review of processes and data to identify and rank high-value AI use cases.",
      },
      {
        title: "Architecture blueprint",
        body: "A practical target architecture covering models, data, security, cost and operations.",
      },
      {
        title: "Working prototype",
        body: "A focused proof of concept on your own data, with an honest evaluation of what it can and cannot do.",
      },
    ],
    capabilities: [
      "Use-case discovery workshops",
      "Build vs buy evaluation",
      "Model selection and cost estimates",
      "Rapid prototyping",
    ],
    technologies: ["Claude", "OpenAI", "Python", "Next.js", "PostgreSQL + pgvector"],
    deliverables: [
      "Prioritised list of AI opportunities",
      "Target architecture document",
      "Working proof of concept",
      "Evaluation report and next-step plan",
    ],
    relatedProjects: [
      "enterprise-ai-knowledge-assistant",
      "multi-agent-business-workflow-platform",
    ],
    ctaLine: "Not sure where AI fits yet? Send us the process you'd most like to improve.",
  },
];

export const serviceOptions = [
  ...services.map((s) => s.title),
  "Not sure yet",
] as const;

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
