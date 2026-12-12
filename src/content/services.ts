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
      "Turn institutional knowledge and repetitive judgement work into AI systems your teams can trust: grounded in your data, measured against real tasks and designed with people in the loop.",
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
      "Pilots stall because nobody can measure whether the AI is actually good enough to ship.",
      "Security and compliance teams need control over what models see and what they can do.",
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
      "Document ingestion and chunking strategies",
      "Prompt and context engineering",
      "LLM evaluation pipelines",
      "Role-based access to knowledge",
      "Model routing and cost control",
      "Observability and tracing",
    ],
    technologies: [
      "Claude",
      "OpenAI",
      "LangGraph",
      "LlamaIndex",
      "pgvector",
      "Qdrant",
      "Python",
      "TypeScript",
    ],
    deliverables: [
      "Production AI assistant or agent",
      "Retrieval and ingestion pipeline",
      "Evaluation suite and quality dashboard",
      "Guardrail and access policies",
      "Architecture and operations documentation",
    ],
    relatedProjects: [
      "enterprise-ai-knowledge-assistant",
      "multi-agent-business-workflow-platform",
      "intelligent-service-desk-automation",
    ],
  },
  {
    slug: "software-engineering",
    number: "02",
    title: "Software Engineering",
    icon: "code",
    summary:
      "Custom web applications, backends and APIs engineered for performance, security and long-term maintainability.",
    pitch:
      "When off-the-shelf tools no longer fit, we design and build software around the way your business actually works, on an architecture that is ready for the next stage of growth.",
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
      "Products slow down or become fragile as usage grows.",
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
      "REST and GraphQL API design",
      "Event-driven architectures",
      "Authentication and authorisation",
      "Database design and optimisation",
      "CI/CD and infrastructure as code",
      "Performance engineering",
      "Legacy modernisation",
    ],
    technologies: [
      "TypeScript",
      "Next.js",
      "React",
      "Node.js",
      "Python",
      "PostgreSQL",
      "Docker",
      "AWS",
    ],
    deliverables: [
      "Production web application or service",
      "API specification and developer docs",
      "Automated test suite and CI/CD pipeline",
      "Infrastructure configuration",
      "Handover and maintenance guide",
    ],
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
      "Free your teams from copy-paste work. We combine workflow engines, document AI and system integrations to automate end-to-end processes, with clear audit trails and human review where it counts.",
    offerings: [
      "Workflow automation",
      "Document processing",
      "Enterprise process automation",
      "Business system integrations",
    ],
    challenges: [
      "Skilled people spend their week re-keying data between systems.",
      "Documents arrive in every format and need manual reading and routing.",
      "Processes depend on a few individuals and break when they are away.",
      "Existing automation is brittle and fails silently.",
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
      "Process discovery and mapping",
      "Workflow orchestration",
      "OCR and document extraction",
      "Classification and routing",
      "Exception handling queues",
      "System-to-system integration",
      "Monitoring and alerting",
      "Audit logging",
    ],
    technologies: [
      "Temporal",
      "n8n",
      "Python",
      "TypeScript",
      "Azure Document Intelligence",
      "AWS Textract",
      "PostgreSQL",
      "Redis",
    ],
    deliverables: [
      "Automated workflow in production",
      "Document processing pipeline",
      "Review and exception interface",
      "Operational runbook",
      "Monitoring dashboards and alerts",
    ],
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
      "Decisions are only as good as the data behind them. We build pipelines and models that consolidate your sources, enforce quality and put trustworthy insight in front of the people who need it.",
    offerings: [
      "ETL pipelines",
      "Data engineering",
      "Business intelligence",
      "Data processing and analytics",
    ],
    challenges: [
      "Reports disagree because each team pulls data differently.",
      "Data lives in silos across SaaS tools, databases and spreadsheets.",
      "Month-end reporting depends on fragile manual steps.",
      "Data quality issues are discovered by customers or executives.",
    ],
    solutions: [
      {
        title: "Modern data pipelines",
        body: "Scheduled and event-driven ingestion with transformation, testing and lineage built in.",
      },
      {
        title: "A single source of truth",
        body: "Well-modelled warehouses with documented metrics that every dashboard draws from.",
      },
      {
        title: "Self-serve analytics",
        body: "Dashboards and semantic layers that let teams answer their own questions safely.",
      },
    ],
    capabilities: [
      "Batch and streaming ingestion",
      "Data modelling",
      "Data quality testing",
      "Orchestration and scheduling",
      "Metric and semantic layers",
      "Dashboard design",
      "Data governance",
      "Cost-aware warehousing",
    ],
    technologies: [
      "Python",
      "SQL",
      "dbt",
      "Apache Airflow",
      "DuckDB",
      "Snowflake",
      "BigQuery",
      "Metabase",
    ],
    deliverables: [
      "Production data pipelines",
      "Modelled data warehouse",
      "Data quality checks and alerts",
      "BI dashboards",
      "Data dictionary and lineage docs",
    ],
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
      "Move from AI curiosity to a confident decision. We assess where AI can create real value in your organisation, design the architecture to deliver it and prove it with a working prototype.",
    offerings: [
      "AI opportunity assessment",
      "Technical architecture",
      "Proof of concepts",
      "Solution strategy",
    ],
    challenges: [
      "Leadership wants an AI strategy but the opportunities are unclear.",
      "There are many possible use cases and no way to prioritise them.",
      "Vendors make claims that are hard to verify.",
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
      "Feasibility and risk analysis",
      "Build vs buy evaluation",
      "Model and vendor selection",
      "Rapid prototyping",
      "Evaluation design",
      "Cost modelling",
      "Roadmap planning",
    ],
    technologies: [
      "Claude",
      "OpenAI",
      "Open-weight models",
      "Python",
      "Next.js",
      "Vector databases",
      "Jupyter",
      "Cloud AI platforms",
    ],
    deliverables: [
      "Prioritised AI opportunity map",
      "Target architecture document",
      "Working proof of concept",
      "Evaluation report",
      "Implementation roadmap",
    ],
    relatedProjects: [
      "enterprise-ai-knowledge-assistant",
      "multi-agent-business-workflow-platform",
      "intelligent-service-desk-automation",
    ],
  },
];

export const serviceOptions = [
  ...services.map((s) => s.title),
  "Not sure yet",
] as const;

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
