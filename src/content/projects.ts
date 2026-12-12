export type ProjectCategory = "ai" | "software" | "automation" | "data";

export const projectCategories: { key: "all" | ProjectCategory; label: string }[] = [
  { key: "all", label: "All" },
  { key: "ai", label: "Artificial Intelligence" },
  { key: "software", label: "Software" },
  { key: "automation", label: "Automation" },
  { key: "data", label: "Data" },
];

export const categoryLabel: Record<ProjectCategory, string> = {
  ai: "Artificial Intelligence",
  software: "Software",
  automation: "Automation",
  data: "Data",
};

export type ArchitectureLayer = {
  label: string;
  nodes: { name: string; note?: string; highlight?: boolean }[];
};

export type Project = {
  slug: string;
  title: string;
  shortTitle: string;
  categories: ProjectCategory[];
  featured: boolean;
  accent: "violet" | "teal";
  summary: string;
  tags: string[];
  overview: string;
  problem: { lead: string; points: string[] };
  solution: { lead: string; points: { title: string; body: string }[] };
  architecture: { caption: string; layers: ArchitectureLayer[] };
  implementation: { title: string; body: string }[];
  stack: { group: string; items: string[] }[];
  capabilities: { title: string; body: string }[];
  demonstrated: string[];
  services: string[];
};

export const projects: Project[] = [
  {
    slug: "enterprise-ai-knowledge-assistant",
    title: "Enterprise AI Knowledge Assistant",
    shortTitle: "Knowledge Assistant",
    categories: ["ai", "software"],
    featured: true,
    accent: "violet",
    summary:
      "RAG-based document intelligence platform with semantic search and conversational interaction.",
    tags: ["RAG", "LLM", "Semantic Search", "pgvector", "Next.js"],
    overview:
      "A studio build of a secure, conversational knowledge platform that lets employees ask questions in plain language and receive accurate answers drawn from internal documents, with every answer traced back to its source.",
    problem: {
      lead: "In knowledge-heavy organisations, the answer usually exists somewhere. Finding it is the problem.",
      points: [
        "Policies, procedures and technical documentation are spread across file shares, wikis and PDFs.",
        "Keyword search misses relevant content when people phrase questions differently from the source.",
        "Experienced staff become bottlenecks as colleagues interrupt them for answers.",
        "Public AI chat tools are not an option for confidential material and cannot cite internal sources.",
      ],
    },
    solution: {
      lead: "A retrieval-augmented assistant that combines semantic search with a large language model, constrained to answer only from approved content.",
      points: [
        {
          title: "Unified ingestion",
          body: "Connectors ingest PDFs, Office documents, web pages and wiki exports, then normalise, chunk and embed them with metadata preserved.",
        },
        {
          title: "Hybrid retrieval",
          body: "Vector similarity and keyword search are combined and re-ranked so both conceptual and exact-match questions return the right passages.",
        },
        {
          title: "Cited, conversational answers",
          body: "Responses stream in real time with inline citations that open the exact source passage, and the assistant declines when evidence is insufficient.",
        },
        {
          title: "Permission-aware access",
          body: "Document-level access rules are applied at retrieval time, so users only ever receive answers from content they are allowed to see.",
        },
      ],
    },
    architecture: {
      caption: "Request flow from document ingestion to cited answer",
      layers: [
        {
          label: "Sources",
          nodes: [{ name: "Document stores" }, { name: "Wikis & intranet" }, { name: "PDF & Office files" }],
        },
        {
          label: "Ingestion",
          nodes: [{ name: "Parser & OCR" }, { name: "Semantic chunker" }, { name: "Embedding worker", highlight: true }],
        },
        {
          label: "Knowledge layer",
          nodes: [{ name: "Vector index", note: "pgvector", highlight: true }, { name: "Keyword index" }, { name: "ACL metadata" }],
        },
        {
          label: "Reasoning",
          nodes: [{ name: "Hybrid retriever" }, { name: "Re-ranker" }, { name: "LLM with citations", highlight: true }],
        },
        {
          label: "Experience",
          nodes: [{ name: "Chat interface" }, { name: "Source viewer" }, { name: "Feedback loop" }],
        },
      ],
    },
    implementation: [
      {
        title: "Ingestion pipeline",
        body: "A queue-backed worker parses each document, applies structure-aware chunking that respects headings and tables, and generates embeddings in batches. Re-ingestion is incremental, so only changed documents are reprocessed.",
      },
      {
        title: "Retrieval strategy",
        body: "Queries are expanded, run against both the vector and full-text indexes, merged with reciprocal rank fusion and re-ranked. Only the strongest passages are passed to the model to keep answers focused and token usage efficient.",
      },
      {
        title: "Answer generation",
        body: "A system prompt constrains the model to the supplied context and requires a citation for every claim. Responses stream to the interface, and citations are validated against retrieved passages before display.",
      },
      {
        title: "Evaluation and feedback",
        body: "A curated question set is run against every change to track answer faithfulness and retrieval quality. User feedback on answers is captured to expand the evaluation set over time.",
      },
    ],
    stack: [
      { group: "Interface", items: ["Next.js", "TypeScript", "Tailwind CSS", "Server-sent events"] },
      { group: "AI", items: ["Claude / OpenAI", "Embedding models", "Cross-encoder re-ranking"] },
      { group: "Data", items: ["PostgreSQL", "pgvector", "Full-text search", "Object storage"] },
      { group: "Platform", items: ["Python workers", "Redis queue", "Docker", "OpenTelemetry"] },
    ],
    capabilities: [
      { title: "Natural-language search", body: "Ask questions the way you would ask a colleague." },
      { title: "Source citations", body: "Every answer links to the exact passage it came from." },
      { title: "Multi-turn conversation", body: "Follow-up questions keep the context of the discussion." },
      { title: "Access control", body: "Answers respect document-level permissions." },
      { title: "Graceful uncertainty", body: "The assistant says when the sources do not contain an answer." },
      { title: "Quality tracking", body: "Built-in evaluation and feedback capture." },
    ],
    demonstrated: [
      "End-to-end ingestion of mixed-format document collections into a searchable knowledge base.",
      "Conversational answers streamed with inline, clickable source citations.",
      "Hybrid retrieval returning relevant passages for both conceptual and exact-term queries.",
      "Permission filtering that excludes restricted documents from retrieval results.",
      "An evaluation harness that scores answer faithfulness across a fixed question set.",
    ],
    services: ["ai-agentic-systems", "software-engineering", "ai-consulting-prototyping"],
  },
  {
    slug: "intelligent-service-desk-automation",
    title: "Intelligent Service Desk Automation",
    shortTitle: "Service Desk Automation",
    categories: ["ai", "automation"],
    featured: true,
    accent: "teal",
    summary:
      "AI-assisted ticket classification, knowledge retrieval, and resolution workflows.",
    tags: ["Classification", "LLM", "Workflow", "Knowledge Retrieval", "Python"],
    overview:
      "A studio build of an AI layer for IT and customer service desks that reads incoming tickets, classifies and routes them, surfaces relevant knowledge and drafts responses for agents to review.",
    problem: {
      lead: "Service desks spend a large share of their capacity on triage rather than resolution.",
      points: [
        "Tickets arrive with inconsistent detail and are frequently mis-categorised.",
        "Manual routing creates queues and hand-offs between teams.",
        "Agents search several knowledge sources to resolve recurring issues.",
        "Response quality varies depending on who picks up the ticket.",
      ],
    },
    solution: {
      lead: "An intelligent pipeline that sits alongside the existing ticketing system and assists at every stage of the ticket lifecycle.",
      points: [
        {
          title: "Automatic classification",
          body: "Each ticket is categorised by type, priority and owning team, with a confidence score that determines whether it is routed automatically or reviewed.",
        },
        {
          title: "Knowledge retrieval",
          body: "Similar resolved tickets and relevant knowledge articles are retrieved and attached to the ticket for the agent.",
        },
        {
          title: "Drafted resolutions",
          body: "A suggested reply and resolution steps are drafted from retrieved knowledge, ready for the agent to edit and send.",
        },
        {
          title: "Workflow actions",
          body: "Common requests such as access changes trigger predefined, approval-gated workflows.",
        },
      ],
    },
    architecture: {
      caption: "Ticket lifecycle with AI assistance at each stage",
      layers: [
        { label: "Intake", nodes: [{ name: "Email" }, { name: "Web portal" }, { name: "Ticketing API" }] },
        {
          label: "Understanding",
          nodes: [{ name: "PII redaction" }, { name: "Classifier", highlight: true }, { name: "Priority scoring" }],
        },
        {
          label: "Knowledge",
          nodes: [{ name: "Similar tickets" }, { name: "Knowledge base", highlight: true }, { name: "Runbooks" }],
        },
        {
          label: "Action",
          nodes: [{ name: "Router" }, { name: "Reply drafter", highlight: true }, { name: "Workflow engine" }],
        },
        { label: "People", nodes: [{ name: "Agent console" }, { name: "Approvals" }, { name: "Analytics" }] },
      ],
    },
    implementation: [
      {
        title: "Integration first",
        body: "The system connects to the ticketing platform through its API and webhooks, so agents keep working in their existing tool while AI suggestions appear alongside each ticket.",
      },
      {
        title: "Confidence-based routing",
        body: "Classification combines an LLM with structured output and rule-based checks. Tickets above a configurable confidence threshold are routed automatically; the rest go to a triage queue.",
      },
      {
        title: "Retrieval over resolved history",
        body: "Resolved tickets and knowledge articles are embedded and indexed, allowing the system to surface proven fixes for recurring problems.",
      },
      {
        title: "Safe automation",
        body: "Any workflow that changes a system requires explicit agent or manager approval, and every action is written to an audit log.",
      },
    ],
    stack: [
      { group: "AI", items: ["LLM with structured outputs", "Embedding models", "Prompt templates"] },
      { group: "Backend", items: ["Python", "FastAPI", "Celery", "Webhooks"] },
      { group: "Data", items: ["PostgreSQL", "pgvector", "Redis"] },
      { group: "Interface", items: ["React", "TypeScript", "Ticketing platform add-on"] },
    ],
    capabilities: [
      { title: "Ticket classification", body: "Category, priority and team assigned on arrival." },
      { title: "Smart routing", body: "Confidence thresholds decide automatic versus reviewed routing." },
      { title: "Knowledge suggestions", body: "Related articles and resolved tickets attached automatically." },
      { title: "Draft replies", body: "Editable response drafts grounded in approved knowledge." },
      { title: "Approval workflows", body: "Gated automation for repeatable requests." },
      { title: "Operational insight", body: "Trends in ticket categories and recurring issues." },
    ],
    demonstrated: [
      "Classification of incoming tickets into category, priority and team with confidence scores.",
      "Automatic routing for high-confidence tickets and a review queue for the rest.",
      "Retrieval of similar historical tickets and relevant knowledge articles.",
      "Drafted responses that agents can edit before sending.",
      "Approval-gated workflow execution with a complete audit trail.",
    ],
    services: ["intelligent-automation", "ai-agentic-systems"],
  },
  {
    slug: "automated-financial-data-processing",
    title: "Automated Financial Data Processing",
    shortTitle: "Financial Data Processing",
    categories: ["data", "automation"],
    featured: true,
    accent: "teal",
    summary:
      "Enterprise data extraction, transformation, validation, and reporting pipeline.",
    tags: ["ETL", "Document AI", "Validation", "dbt", "Airflow"],
    overview:
      "A studio build of an automated pipeline that captures financial data from documents and systems, transforms it into a consistent model, validates it against business rules and produces reporting-ready datasets.",
    problem: {
      lead: "Financial reporting often depends on manual extraction and reconciliation across many sources.",
      points: [
        "Invoices, statements and exports arrive in different formats and layouts.",
        "Data is re-keyed into spreadsheets, introducing errors and delays.",
        "Validation is manual and inconsistent across periods.",
        "There is limited traceability from a reported figure back to its source.",
      ],
    },
    solution: {
      lead: "An orchestrated pipeline that treats every figure as traceable data, from the moment it is captured to the report it appears in.",
      points: [
        {
          title: "Multi-source extraction",
          body: "Document AI extracts fields and line items from PDFs and scans, while connectors pull structured data from accounting exports and APIs.",
        },
        {
          title: "Standardised transformation",
          body: "Raw data is mapped to a common financial model with currency, date and entity normalisation.",
        },
        {
          title: "Rule-based validation",
          body: "Configurable checks catch totals that do not reconcile, duplicates and out-of-range values, routing exceptions to reviewers.",
        },
        {
          title: "Reporting-ready outputs",
          body: "Clean, versioned datasets feed dashboards and scheduled reports, with lineage back to source documents.",
        },
      ],
    },
    architecture: {
      caption: "From raw documents to validated reporting datasets",
      layers: [
        { label: "Sources", nodes: [{ name: "Invoices & statements" }, { name: "Accounting exports" }, { name: "Bank feeds" }] },
        {
          label: "Extract",
          nodes: [{ name: "Document AI", highlight: true }, { name: "API connectors" }, { name: "File watchers" }],
        },
        {
          label: "Transform",
          nodes: [{ name: "Staging" }, { name: "dbt models", highlight: true }, { name: "Normalisation" }],
        },
        {
          label: "Validate",
          nodes: [{ name: "Rule engine", highlight: true }, { name: "Reconciliation" }, { name: "Exception queue" }],
        },
        { label: "Deliver", nodes: [{ name: "Warehouse" }, { name: "BI dashboards" }, { name: "Scheduled reports" }] },
      ],
    },
    implementation: [
      {
        title: "Orchestration",
        body: "Airflow schedules and monitors each stage, with retries, alerting and backfills so historical periods can be reprocessed reliably.",
      },
      {
        title: "Extraction with confidence",
        body: "Extracted fields carry confidence scores. Low-confidence values are routed to a review interface rather than silently accepted.",
      },
      {
        title: "Tested transformations",
        body: "dbt models define the financial data model, with schema tests and custom tests enforcing uniqueness, referential integrity and reconciliation rules.",
      },
      {
        title: "Lineage and audit",
        body: "Every record keeps a reference to its source file and pipeline run, so any reported figure can be traced back to its origin.",
      },
    ],
    stack: [
      { group: "Orchestration", items: ["Apache Airflow", "Python", "Docker"] },
      { group: "Extraction", items: ["Document AI / OCR", "LLM field extraction", "REST connectors"] },
      { group: "Transformation", items: ["dbt", "SQL", "Great Expectations"] },
      { group: "Storage & BI", items: ["PostgreSQL", "Snowflake / BigQuery", "Metabase"] },
    ],
    capabilities: [
      { title: "Document extraction", body: "Header fields and line items captured from PDFs and scans." },
      { title: "Data normalisation", body: "Consistent currencies, dates, entities and accounts." },
      { title: "Automated validation", body: "Reconciliation and business-rule checks on every run." },
      { title: "Exception review", body: "A focused queue for items that need a human decision." },
      { title: "Full lineage", body: "Trace any figure back to its source document." },
      { title: "Scheduled reporting", body: "Reporting datasets refreshed on a reliable schedule." },
    ],
    demonstrated: [
      "Extraction of structured fields and line items from varied financial document layouts.",
      "Transformation of multi-source data into a single, documented financial model.",
      "Automated validation that flags unreconciled totals and duplicate records.",
      "An exception queue for low-confidence extractions and failed checks.",
      "Record-level lineage from report back to originating document.",
    ],
    services: ["data-analytics", "intelligent-automation"],
  },
  {
    slug: "multi-agent-business-workflow-platform",
    title: "Multi-Agent Business Workflow Platform",
    shortTitle: "Multi-Agent Workflows",
    categories: ["ai", "automation", "software"],
    featured: true,
    accent: "violet",
    summary:
      "Coordinated AI agents for multi-step business operations and intelligent task execution.",
    tags: ["AI Agents", "Orchestration", "Tool Use", "LangGraph", "TypeScript"],
    overview:
      "A studio build of a platform where specialised AI agents collaborate on multi-step business tasks, such as research, drafting, data lookup and review, under a coordinating planner with human checkpoints.",
    problem: {
      lead: "Many business operations involve several steps, systems and judgement calls that single-prompt AI cannot handle reliably.",
      points: [
        "Multi-step tasks span research, data gathering, drafting and approval.",
        "A single AI model struggles to stay accurate across long, complex tasks.",
        "Automation tools handle fixed flows but not tasks that need reasoning.",
        "Teams need visibility and control over what AI is doing on their behalf.",
      ],
    },
    solution: {
      lead: "A coordinated multi-agent system where a planner decomposes work and delegates each step to a specialised agent with the right tools and permissions.",
      points: [
        {
          title: "Planner and specialists",
          body: "A planning agent breaks objectives into steps and assigns them to research, data, writing and review agents.",
        },
        {
          title: "Governed tool access",
          body: "Each agent can only use the tools and data it has been granted, defined in a central registry.",
        },
        {
          title: "Shared task state",
          body: "Agents read from and write to a shared, persisted task state, so work can pause, resume and be inspected at any point.",
        },
        {
          title: "Human checkpoints",
          body: "Configurable approval steps let people review and redirect work before consequential actions are taken.",
        },
      ],
    },
    architecture: {
      caption: "Planner-led orchestration of specialised agents",
      layers: [
        { label: "Request", nodes: [{ name: "Task intake" }, { name: "Objective parser" }, { name: "Policy check" }] },
        {
          label: "Orchestration",
          nodes: [{ name: "Planner agent", highlight: true }, { name: "Task graph" }, { name: "State store" }],
        },
        {
          label: "Specialists",
          nodes: [{ name: "Research agent" }, { name: "Data agent", highlight: true }, { name: "Writer & reviewer" }],
        },
        {
          label: "Tools",
          nodes: [{ name: "Business APIs" }, { name: "Knowledge search" }, { name: "Tool registry", highlight: true }],
        },
        { label: "Control", nodes: [{ name: "Approvals" }, { name: "Trace viewer" }, { name: "Audit log" }] },
      ],
    },
    implementation: [
      {
        title: "Graph-based orchestration",
        body: "Workflows are modelled as a state graph, which makes branching, retries and human interrupts explicit and testable rather than hidden in prompts.",
      },
      {
        title: "Typed tool contracts",
        body: "Every tool exposes a typed schema, validated inputs and scoped credentials. Agents cannot call tools outside their grant.",
      },
      {
        title: "Observability",
        body: "Each agent step, tool call and model response is traced, giving operators a step-by-step timeline of how a result was produced.",
      },
      {
        title: "Evaluation scenarios",
        body: "Representative business tasks are replayed against new versions to check completion quality and catch regressions before release.",
      },
    ],
    stack: [
      { group: "Agents", items: ["LangGraph", "Claude / OpenAI", "Structured tool calling"] },
      { group: "Application", items: ["TypeScript", "Next.js", "Node.js", "tRPC"] },
      { group: "State & data", items: ["PostgreSQL", "Redis", "Vector search"] },
      { group: "Operations", items: ["OpenTelemetry", "Docker", "Evaluation harness"] },
    ],
    capabilities: [
      { title: "Task decomposition", body: "Objectives broken into ordered, inspectable steps." },
      { title: "Specialised agents", body: "Each agent focused on one kind of work." },
      { title: "Governed tool use", body: "Least-privilege access to systems and data." },
      { title: "Pause and resume", body: "Persistent state for long-running work." },
      { title: "Human approvals", body: "Checkpoints before consequential actions." },
      { title: "Full traceability", body: "Every step and decision recorded." },
    ],
    demonstrated: [
      "Planner-driven decomposition of multi-step business objectives.",
      "Delegation of steps to specialised agents with scoped tool access.",
      "Persisted task state allowing workflows to pause for approval and resume.",
      "Step-by-step execution traces for every task.",
      "Scenario-based evaluation of end-to-end task completion.",
    ],
    services: ["ai-agentic-systems", "intelligent-automation", "software-engineering"],
  },
  {
    slug: "operations-analytics-hub",
    title: "Operations Analytics Hub",
    shortTitle: "Operations Analytics",
    categories: ["data", "software"],
    featured: false,
    accent: "teal",
    summary:
      "A unified analytics layer that consolidates operational data into governed metrics and self-serve dashboards.",
    tags: ["Data Warehouse", "dbt", "Semantic Layer", "BI", "Airflow"],
    overview:
      "A studio build of an analytics platform that brings operational data from SaaS tools and internal databases into one warehouse, defines shared metrics once and serves them through fast, self-serve dashboards.",
    problem: {
      lead: "When every team calculates its own numbers, meetings turn into debates about whose figures are right.",
      points: [
        "Operational data is spread across CRM, support, billing and internal systems.",
        "Metric definitions differ between teams and reports.",
        "Analysts spend most of their time preparing data rather than analysing it.",
        "Dashboards are slow and break when source systems change.",
      ],
    },
    solution: {
      lead: "A governed analytics stack with a single, documented definition for every business metric.",
      points: [
        { title: "Centralised ingestion", body: "Scheduled connectors load data from each source into a raw layer in the warehouse." },
        { title: "Modelled data", body: "Layered dbt models clean, join and conform data into well-documented business entities." },
        { title: "Semantic metric layer", body: "Key metrics are defined once and reused consistently across every dashboard." },
        { title: "Self-serve dashboards", body: "Teams explore governed data through fast dashboards without writing SQL." },
      ],
    },
    architecture: {
      caption: "Layered analytics architecture",
      layers: [
        { label: "Sources", nodes: [{ name: "CRM" }, { name: "Support desk" }, { name: "Product database" }] },
        { label: "Ingest", nodes: [{ name: "Connectors" }, { name: "Airflow", highlight: true }, { name: "Raw layer" }] },
        { label: "Model", nodes: [{ name: "Staging" }, { name: "dbt marts", highlight: true }, { name: "Tests" }] },
        { label: "Metrics", nodes: [{ name: "Semantic layer", highlight: true }, { name: "Definitions" }, { name: "Access rules" }] },
        { label: "Consume", nodes: [{ name: "Dashboards" }, { name: "Alerts" }, { name: "Exports" }] },
      ],
    },
    implementation: [
      { title: "Layered modelling", body: "Staging, intermediate and mart layers keep transformations readable and make each change easy to review and test." },
      { title: "Data contracts", body: "Schema tests and freshness checks run on every load, alerting the team before broken data reaches a dashboard." },
      { title: "Metric governance", body: "Metric definitions live in version control alongside the models, with owners and descriptions." },
      { title: "Performance", body: "Incremental models and pre-aggregated marts keep dashboards responsive as data volumes grow." },
    ],
    stack: [
      { group: "Ingestion", items: ["Airflow", "Python", "API connectors"] },
      { group: "Warehouse", items: ["Snowflake / BigQuery", "dbt", "SQL"] },
      { group: "Quality", items: ["dbt tests", "Freshness checks", "Alerting"] },
      { group: "Analytics", items: ["Semantic layer", "Metabase", "Scheduled reports"] },
    ],
    capabilities: [
      { title: "One source of truth", body: "All teams report from the same governed data." },
      { title: "Shared metrics", body: "Definitions written once, reused everywhere." },
      { title: "Data quality alerts", body: "Problems detected before they reach decision-makers." },
      { title: "Self-serve exploration", body: "Answers without waiting on an analyst." },
      { title: "Documented lineage", body: "See where every number comes from." },
      { title: "Scalable performance", body: "Incremental processing as data grows." },
    ],
    demonstrated: [
      "Consolidation of multiple operational sources into a single warehouse.",
      "Layered, tested data models with documented business entities.",
      "Centrally defined metrics reused across dashboards.",
      "Automated freshness and schema checks with alerting.",
      "Interactive dashboards for operational performance.",
    ],
    services: ["data-analytics", "software-engineering"],
  },
  {
    slug: "enterprise-integration-gateway",
    title: "Enterprise Integration Gateway",
    shortTitle: "Integration Gateway",
    categories: ["software", "automation"],
    featured: false,
    accent: "violet",
    summary:
      "An event-driven integration layer that connects core business systems through secure, versioned APIs.",
    tags: ["APIs", "Event-Driven", "Node.js", "Integrations", "Observability"],
    overview:
      "A studio build of a central integration gateway that synchronises data between ERP, CRM and operational systems, exposing clean, versioned APIs and reacting to changes through events instead of nightly batch jobs.",
    problem: {
      lead: "Point-to-point integrations multiply until no one is sure what depends on what.",
      points: [
        "Systems are connected through fragile scripts and scheduled file transfers.",
        "Data is out of sync between systems for hours or days.",
        "Each new integration duplicates authentication, mapping and error handling.",
        "Failures are discovered late, often by the people relying on the data.",
      ],
    },
    solution: {
      lead: "A single integration layer with shared conventions for APIs, events, mapping and monitoring.",
      points: [
        { title: "Unified API layer", body: "Versioned, documented APIs expose core business entities to internal and partner applications." },
        { title: "Event-driven sync", body: "Changes in one system publish events that update downstream systems in near real time." },
        { title: "Reusable connectors", body: "Connectors share authentication, mapping, retry and rate-limit handling." },
        { title: "Operational visibility", body: "Dashboards and alerts show the health of every integration and message flow." },
      ],
    },
    architecture: {
      caption: "Hub-and-spoke integration with event-driven synchronisation",
      layers: [
        { label: "Systems", nodes: [{ name: "ERP" }, { name: "CRM" }, { name: "Operations apps" }] },
        { label: "Connectors", nodes: [{ name: "Adapters" }, { name: "Mapping", highlight: true }, { name: "Auth vault" }] },
        { label: "Core", nodes: [{ name: "API gateway", highlight: true }, { name: "Event bus" }, { name: "Workflow engine" }] },
        { label: "Reliability", nodes: [{ name: "Retry queues" }, { name: "Dead-letter", highlight: true }, { name: "Idempotency" }] },
        { label: "Consumers", nodes: [{ name: "Internal apps" }, { name: "Partner APIs" }, { name: "Monitoring" }] },
      ],
    },
    implementation: [
      { title: "Contract-first APIs", body: "OpenAPI specifications are written before code, then used to generate documentation, client SDKs and contract tests." },
      { title: "Reliable messaging", body: "Events are processed idempotently with retries and dead-letter queues, so transient failures never lose data." },
      { title: "Canonical data model", body: "A shared model for customers, orders and products reduces each integration to a single mapping." },
      { title: "End-to-end tracing", body: "Correlation IDs follow each message across systems, making it easy to diagnose where a sync failed." },
    ],
    stack: [
      { group: "Services", items: ["Node.js", "TypeScript", "OpenAPI"] },
      { group: "Messaging", items: ["Event bus", "Message queues", "Webhooks"] },
      { group: "Data", items: ["PostgreSQL", "Redis"] },
      { group: "Operations", items: ["Docker", "OpenTelemetry", "Grafana"] },
    ],
    capabilities: [
      { title: "Versioned APIs", body: "Stable interfaces for internal and partner use." },
      { title: "Near real-time sync", body: "Event-driven updates replace batch transfers." },
      { title: "Resilient delivery", body: "Retries, idempotency and dead-letter handling." },
      { title: "Reusable connectors", body: "New integrations built on shared foundations." },
      { title: "Health monitoring", body: "Live status for every integration flow." },
      { title: "Traceable messages", body: "Follow any record across systems." },
    ],
    demonstrated: [
      "Contract-first REST APIs with generated documentation.",
      "Event-driven synchronisation of records between connected systems.",
      "Retry and dead-letter handling that preserves failed messages for replay.",
      "Correlation-ID tracing across the full integration path.",
      "A monitoring view of integration health and throughput.",
    ],
    services: ["software-engineering", "intelligent-automation", "data-analytics"],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export const featuredProjects = projects.filter((p) => p.featured);
