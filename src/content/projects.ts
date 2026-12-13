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
  /** Where the Work-page card zooms into the mockup, so it differs from the case study hero. */
  cardCrop: { x: number; y: number; zoom: number };
  overview: string;
  /** A concrete situation the build was designed around (illustrative, not a client). */
  scenario: string;
  problems: string[];
  solution: { lead: string; points: { title: string; body: string }[] };
  architecture: { caption: string; layers: ArchitectureLayer[] };
  implementation: { title: string; body: string }[];
  stack: { group: string; items: string[] }[];
  capabilities?: { title: string; body: string }[];
  functionality: { heading: string; intro: string; items: string[] };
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
    tags: ["RAG", "Claude", "pgvector", "Next.js", "Python"],
    cardCrop: { x: 38, y: 20, zoom: 1.55 },
    overview:
      "A studio build of a conversational knowledge platform. Employees ask questions in plain language and get answers drawn from internal documents, with each answer linked to the passages it came from.",
    scenario:
      "The build is designed around a mid-sized company whose HR and operations teams answer the same policy questions every week, from expense limits to onboarding steps, while the answers sit in a few hundred PDFs and wiki pages.",
    problems: [
      "Keyword search misses documents when people phrase a question differently from the policy text.",
      "A handful of experienced staff field most of the questions, which interrupts their own work.",
      "Public chat assistants can't be used on confidential documents and can't cite internal sources.",
    ],
    solution: {
      lead: "A retrieval-augmented assistant that combines search over approved documents with Claude, and is instructed to answer only from what it retrieves.",
      points: [
        {
          title: "Ingestion",
          body: "PDFs, Office files and wiki exports are parsed, split along their headings and embedded, with source and permission metadata kept on every chunk.",
        },
        {
          title: "Hybrid retrieval",
          body: "Vector search and Postgres full-text search run side by side and are re-ranked, so both loosely worded and exact-term questions find the right passages.",
        },
        {
          title: "Cited answers",
          body: "Answers stream with numbered citations that open the source passage. If the retrieved text doesn't support an answer, the assistant says so.",
        },
        {
          title: "Permission filtering",
          body: "Document access rules are applied as a filter at retrieval time, so restricted chunks are excluded before any text reaches the model.",
        },
      ],
    },
    architecture: {
      caption: "Request flow from document ingestion to cited answer",
      layers: [
        { label: "Sources", nodes: [{ name: "Document stores" }, { name: "Wikis & intranet" }, { name: "PDF & Office files" }] },
        { label: "Ingestion", nodes: [{ name: "Parser" }, { name: "Heading-aware chunker" }, { name: "Embedding worker", highlight: true }] },
        { label: "Knowledge layer", nodes: [{ name: "Vector index", note: "pgvector", highlight: true }, { name: "Full-text index" }, { name: "ACL metadata" }] },
        { label: "Reasoning", nodes: [{ name: "Hybrid retriever" }, { name: "Re-ranker" }, { name: "Claude with citations", highlight: true }] },
        { label: "Experience", nodes: [{ name: "Chat interface" }, { name: "Source viewer" }, { name: "Feedback capture" }] },
      ],
    },
    implementation: [
      {
        title: "Ingestion pipeline",
        body: "A Python worker pulls jobs from a Redis queue, parses each file, chunks it along headings and tables, and embeds chunks in batches. Re-ingestion compares file hashes, so only changed documents are reprocessed.",
      },
      {
        title: "Retrieval",
        body: "Each query runs against the pgvector index and Postgres full-text search. Results are merged with reciprocal rank fusion and re-ranked with Cohere Rerank, and the top passages are passed to the model.",
      },
      {
        title: "Answer generation",
        body: "The system prompt limits Claude to the supplied passages and asks for a citation per claim. Before display, each citation is checked against the passages that were actually retrieved.",
      },
      {
        title: "Evaluation",
        body: "A fixed question set with expected source documents runs on every change, checking whether the right documents were retrieved and whether answers stay within them.",
      },
    ],
    stack: [
      { group: "Interface", items: ["Next.js", "TypeScript", "Tailwind CSS"] },
      { group: "AI", items: ["Claude (Anthropic API)", "OpenAI text-embedding-3-small", "Cohere Rerank"] },
      { group: "Data", items: ["PostgreSQL", "pgvector", "Postgres full-text search"] },
      { group: "Platform", items: ["Python workers", "Redis", "Docker", "OpenTelemetry"] },
    ],
    capabilities: [
      { title: "Plain-language questions", body: "No query syntax; people type questions in their own words." },
      { title: "Source citations", body: "Each answer links to the passages it was drawn from." },
      { title: "Follow-up questions", body: "The conversation keeps context across turns." },
      { title: "Declines when unsure", body: "If the sources don't cover a question, it says so rather than guessing." },
      { title: "Permission filtering", body: "Retrieval respects document-level access rules." },
    ],
    functionality: {
      heading: "What the build does",
      intro: "These are the parts of the knowledge assistant that run end to end in the studio build.",
      items: [
        "Ingests a mixed collection of PDFs, Office files and wiki pages into one searchable index.",
        "Streams answers with numbered citations that open the source passage.",
        "Retrieves relevant passages for both conceptual and exact-term questions.",
        "Excludes documents a user isn't permitted to see from retrieval results.",
        "Runs a fixed evaluation question set against every change.",
      ],
    },
    services: ["ai-agentic-systems", "software-engineering", "ai-consulting-prototyping"],
  },
  {
    slug: "intelligent-service-desk-automation",
    title: "Intelligent Service Desk Automation",
    shortTitle: "Service Desk Automation",
    categories: ["ai", "automation"],
    featured: true,
    accent: "teal",
    summary: "AI-assisted ticket classification, knowledge retrieval, and resolution workflows.",
    tags: ["Classification", "Claude", "FastAPI", "Celery", "pgvector"],
    cardCrop: { x: 0, y: 12, zoom: 1.5 },
    overview:
      "A studio build of an AI layer for an IT or customer service desk. It reads incoming tickets, suggests a category, priority and team, pulls in related knowledge and drafts a reply for an agent to edit.",
    scenario:
      "The build is designed around an internal IT desk where most of each morning goes on reading and re-routing overnight tickets, and where the same few issues, such as VPN access and password resets, make up much of the queue.",
    problems: [
      "Tickets arrive with uneven detail and are often filed under the wrong category.",
      "Manual routing adds hand-offs before anyone starts on a fix.",
      "Agents search several places to find how a recurring issue was solved last time.",
      "Reply quality depends on who picks up the ticket.",
    ],
    solution: {
      lead: "A service that sits beside the existing ticketing system and adds suggestions at each stage, without changing where agents work.",
      points: [
        {
          title: "Classification with confidence",
          body: "Claude returns category, priority and team as structured output with a confidence score. Above a configurable threshold the ticket is routed; below it, it goes to a triage queue.",
        },
        {
          title: "Related knowledge",
          body: "Similar resolved tickets and knowledge-base articles are retrieved and attached to the ticket.",
        },
        {
          title: "Draft replies",
          body: "A suggested reply is drafted from the retrieved articles for the agent to edit and send.",
        },
      ],
    },
    architecture: {
      caption: "Ticket lifecycle with AI assistance at each stage",
      layers: [
        { label: "Intake", nodes: [{ name: "Email" }, { name: "Web portal" }, { name: "Ticketing API" }] },
        { label: "Understanding", nodes: [{ name: "PII redaction" }, { name: "Classifier", highlight: true }, { name: "Priority scoring" }] },
        { label: "Knowledge", nodes: [{ name: "Similar tickets" }, { name: "Knowledge base", highlight: true }, { name: "Runbooks" }] },
        { label: "Action", nodes: [{ name: "Router" }, { name: "Reply drafter", highlight: true }, { name: "Approval workflows" }] },
        { label: "People", nodes: [{ name: "Agent console" }, { name: "Approvals" }, { name: "Queue reports" }] },
      ],
    },
    implementation: [
      {
        title: "Webhook integration",
        body: "The ticketing platform sends a webhook for each new ticket. A FastAPI service queues the work in Celery and writes suggestions back through the platform's API, so agents see them in their usual view.",
      },
      {
        title: "Classification",
        body: "Personal data is redacted before the model call. Claude's structured output is validated against the allowed categories and teams, and simple rules catch cases the model shouldn't decide alone, such as security incidents.",
      },
      {
        title: "Gated workflows",
        body: "Repeatable requests such as access changes can trigger a predefined workflow, but only after an agent or manager approves it. Each action is written to an audit log.",
      },
    ],
    stack: [
      { group: "AI", items: ["Claude (structured outputs)", "OpenAI text-embedding-3-small"] },
      { group: "Backend", items: ["Python", "FastAPI", "Celery", "Webhooks"] },
      { group: "Data", items: ["PostgreSQL", "pgvector", "Redis"] },
      { group: "Interface", items: ["React", "TypeScript"] },
    ],
    capabilities: [
      { title: "Suggested routing", body: "Category, priority and team proposed on arrival, with a confidence score." },
      { title: "Triage queue", body: "Low-confidence tickets wait for a person instead of being routed." },
      { title: "Knowledge on the ticket", body: "Related articles and past tickets attached automatically." },
      { title: "Approval before action", body: "No workflow changes a system without sign-off." },
    ],
    functionality: {
      heading: "Working features",
      intro: "In the studio build, a new ticket passes through these steps without manual input until an agent reviews it.",
      items: [
        "Suggests category, priority and team for each new ticket, with a confidence score.",
        "Routes high-confidence tickets and holds the rest in a triage queue.",
        "Attaches similar past tickets and relevant knowledge articles.",
        "Drafts a reply the agent can edit before sending.",
        "Runs approval-gated workflows and logs each action.",
      ],
    },
    services: ["intelligent-automation", "ai-agentic-systems"],
  },
  {
    slug: "automated-financial-data-processing",
    title: "Automated Financial Data Processing",
    shortTitle: "Financial Data Processing",
    categories: ["data", "automation"],
    featured: true,
    accent: "teal",
    summary: "Enterprise data extraction, transformation, validation, and reporting pipeline.",
    tags: ["Airflow", "AWS Textract", "dbt", "Snowflake", "Python"],
    cardCrop: { x: 0, y: 8, zoom: 1.45 },
    overview:
      "A studio build of a pipeline that extracts figures from financial documents and system exports, maps them to one data model, checks them against reconciliation rules and publishes reporting tables.",
    scenario:
      "The build is designed around a finance team that closes the month by re-keying supplier invoices and bank statements into spreadsheets, then spends several days reconciling totals by hand.",
    problems: [
      "Invoices and statements arrive in many layouts, so extraction is manual.",
      "Re-keyed figures introduce errors that surface late in the close.",
      "There's no easy way to trace a reported number back to its source document.",
    ],
    solution: {
      lead: "An orchestrated pipeline in which every record keeps a link to the file it came from, from capture through to the reporting tables.",
      points: [
        {
          title: "Extraction",
          body: "AWS Textract reads header fields and line items from PDFs and scans. Connectors pull structured exports from the accounting system.",
        },
        {
          title: "Transformation",
          body: "dbt models map raw data to a common financial model, normalising currencies, dates and entity codes.",
        },
        {
          title: "Validation",
          body: "Checks flag totals that don't match their line items, duplicate invoices and out-of-range values, and send them to a review queue.",
        },
        {
          title: "Reporting tables",
          body: "Validated data is published to Snowflake tables that feed Metabase dashboards.",
        },
      ],
    },
    architecture: {
      caption: "From raw documents to validated reporting tables",
      layers: [
        { label: "Sources", nodes: [{ name: "Invoices & statements" }, { name: "Accounting exports" }, { name: "Bank files" }] },
        { label: "Extract", nodes: [{ name: "AWS Textract", highlight: true }, { name: "API connectors" }, { name: "File watchers" }] },
        { label: "Transform", nodes: [{ name: "Staging" }, { name: "dbt models", highlight: true }, { name: "Normalisation" }] },
        { label: "Validate", nodes: [{ name: "dbt tests", highlight: true }, { name: "Reconciliation" }, { name: "Review queue" }] },
        { label: "Deliver", nodes: [{ name: "Snowflake" }, { name: "Metabase" }, { name: "Scheduled reports" }] },
      ],
    },
    implementation: [
      {
        title: "Orchestration",
        body: "Airflow schedules each stage with retries and alerts, and supports backfills so a past period can be reprocessed.",
      },
      {
        title: "Confidence thresholds",
        body: "Textract returns a confidence score per field. Fields below the threshold go to a review screen instead of being accepted automatically. Claude is used only to normalise free-text fields such as supplier names.",
      },
      {
        title: "Tested models",
        body: "dbt schema tests cover uniqueness and referential integrity, and custom tests check that invoice totals equal the sum of their lines.",
      },
      {
        title: "Lineage",
        body: "Each row keeps the source file path and the Airflow run ID, so a reported figure can be traced to the document it came from.",
      },
    ],
    stack: [
      { group: "Orchestration", items: ["Apache Airflow", "Python", "Docker"] },
      { group: "Extraction", items: ["AWS Textract", "Claude (field normalisation)", "REST connectors"] },
      { group: "Transformation", items: ["dbt", "SQL", "dbt tests"] },
      { group: "Storage & BI", items: ["PostgreSQL (staging)", "Snowflake", "Metabase"] },
    ],
    functionality: {
      heading: "What runs today",
      intro: "The studio build processes a sample set of invoices and statements end to end.",
      items: [
        "Extracts header fields and line items from varied invoice layouts.",
        "Maps documents and exports to one documented financial model.",
        "Flags unreconciled totals and duplicate invoices for review.",
        "Keeps a link from every reported row back to its source file.",
      ],
    },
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
    tags: ["AI Agents", "LangGraph", "Claude", "TypeScript", "tRPC"],
    cardCrop: { x: 0, y: 10, zoom: 1.4 },
    overview:
      "A studio build of a platform where a planning agent breaks a business task into steps and hands each one to a specialised agent, with checkpoints where a person approves the work before it continues.",
    scenario:
      "The build is designed around a sales operations team preparing account briefs before renewal calls: pulling usage data, reading recent support tickets, summarising them and getting a manager's sign-off.",
    problems: [
      "The task spans several systems and takes an analyst a couple of hours per account.",
      "A single prompt can't reliably handle research, data lookups and writing in one pass.",
      "Managers need to see and correct what the AI did before anything goes to a customer.",
    ],
    solution: {
      lead: "A planner agent decomposes the task and delegates each step to an agent that has only the tools and data that step needs.",
      points: [
        {
          title: "Planner and specialists",
          body: "The planner assigns steps to research, data and writing agents, then to a reviewer agent that checks the draft against the source data.",
        },
        {
          title: "Scoped tool access",
          body: "Tools are defined in a registry with typed inputs. An agent can call only the tools it has been granted.",
        },
        {
          title: "Pause and resume",
          body: "Task state is stored in Postgres, so a workflow can stop for approval and pick up where it left off.",
        },
      ],
    },
    architecture: {
      caption: "Planner-led orchestration of specialised agents",
      layers: [
        { label: "Request", nodes: [{ name: "Task intake" }, { name: "Objective parser" }, { name: "Policy check" }] },
        { label: "Orchestration", nodes: [{ name: "Planner agent", highlight: true }, { name: "State graph" }, { name: "State store" }] },
        { label: "Specialists", nodes: [{ name: "Research agent" }, { name: "Data agent", highlight: true }, { name: "Writer & reviewer" }] },
        { label: "Tools", nodes: [{ name: "Business APIs" }, { name: "Knowledge search" }, { name: "Tool registry", highlight: true }] },
        { label: "Control", nodes: [{ name: "Approvals" }, { name: "Trace viewer" }, { name: "Audit log" }] },
      ],
    },
    implementation: [
      {
        title: "State graph",
        body: "Workflows are LangGraph state graphs, so branches, retries and human interrupts are explicit nodes that can be unit-tested, rather than instructions hidden in a prompt.",
      },
      {
        title: "Typed tools",
        body: "Each tool has a Zod schema, validated inputs and its own credentials. Calls outside an agent's grant are rejected before they run.",
      },
      {
        title: "Tracing",
        body: "Every agent step, tool call and model response is traced with OpenTelemetry and shown as a timeline in the operator view.",
      },
      {
        title: "Scenario replays",
        body: "A set of recorded tasks is replayed against each new version to catch regressions in task completion.",
      },
    ],
    stack: [
      { group: "Agents", items: ["LangGraph.js", "Claude (tool use)"] },
      { group: "Application", items: ["TypeScript", "Next.js", "Node.js", "tRPC", "Zod"] },
      { group: "State & data", items: ["PostgreSQL", "Redis", "pgvector"] },
      { group: "Operations", items: ["OpenTelemetry", "Docker"] },
    ],
    capabilities: [
      { title: "Task decomposition", body: "Objectives broken into ordered steps you can inspect." },
      { title: "Least-privilege tools", body: "Each agent sees only the systems its step needs." },
      { title: "Human checkpoints", body: "Approval before anything is sent or changed." },
      { title: "Step-by-step traces", body: "A timeline of every decision and tool call." },
      { title: "Long-running tasks", body: "Persisted state lets work pause and resume." },
      { title: "Regression replays", body: "Recorded tasks re-run against each release." },
    ],
    functionality: {
      heading: "What the build does",
      intro: "Running the account-brief scenario, the studio build:",
      items: [
        "Breaks the request into research, data, writing and review steps.",
        "Delegates each step to an agent with scoped tool access.",
        "Pauses for manager approval and resumes from stored state.",
        "Records a step-by-step trace of every run.",
      ],
    },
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
    tags: ["Snowflake", "dbt", "Airflow", "Metabase"],
    cardCrop: { x: 0, y: 0, zoom: 1.6 },
    overview:
      "A studio build of an analytics stack that loads data from CRM, support and product systems into Snowflake, defines each business metric once in dbt and serves it through Metabase dashboards.",
    scenario:
      "The build is designed around a company where sales, support and finance each report a different number for active customers, because each team exports and filters the data its own way.",
    problems: [
      "Operational data sits in separate SaaS tools and an internal database.",
      "Metric definitions differ from team to team.",
      "Analysts spend most of their time preparing data, and dashboards break when a source changes.",
    ],
    solution: {
      lead: "One warehouse, one modelling layer and one definition per metric, with tests that run on every load.",
      points: [
        { title: "Central ingestion", body: "Airflow loads each source into a raw schema in Snowflake on a schedule." },
        { title: "Modelled data", body: "Layered dbt models clean, join and document the core entities: customers, accounts, tickets and invoices." },
        { title: "Shared metrics", body: "Metrics such as active customers are defined once in the dbt Semantic Layer and reused by every dashboard." },
        { title: "Self-serve dashboards", body: "Teams filter and explore in Metabase without writing SQL." },
      ],
    },
    architecture: {
      caption: "Layered analytics architecture",
      layers: [
        { label: "Sources", nodes: [{ name: "CRM" }, { name: "Support desk" }, { name: "Product database" }] },
        { label: "Ingest", nodes: [{ name: "Connectors" }, { name: "Airflow", highlight: true }, { name: "Raw schema" }] },
        { label: "Model", nodes: [{ name: "Staging" }, { name: "dbt marts", highlight: true }, { name: "Tests" }] },
        { label: "Metrics", nodes: [{ name: "Semantic layer", highlight: true }, { name: "Definitions" }, { name: "Access rules" }] },
        { label: "Consume", nodes: [{ name: "Dashboards" }, { name: "Alerts" }, { name: "Exports" }] },
      ],
    },
    implementation: [
      { title: "Layered models", body: "Staging, intermediate and mart layers keep each transformation small enough to review and test on its own." },
      { title: "Freshness and schema checks", body: "dbt tests and source freshness checks run after each load and send an alert before a broken table reaches a dashboard." },
      { title: "Metrics in version control", body: "Metric definitions live in the same repository as the models, each with an owner and a description." },
    ],
    stack: [
      { group: "Ingestion", items: ["Apache Airflow", "Python"] },
      { group: "Warehouse", items: ["Snowflake", "dbt", "SQL"] },
      { group: "Analytics", items: ["dbt Semantic Layer", "Metabase"] },
    ],
    functionality: {
      heading: "In the build",
      intro: "Using sample CRM, support and product data, the studio build:",
      items: [
        "Loads three source systems into one Snowflake warehouse.",
        "Models customers, accounts, tickets and invoices as tested dbt marts.",
        "Serves centrally defined metrics to Metabase dashboards.",
        "Alerts when a source is late or a schema test fails.",
      ],
    },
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
    tags: ["Node.js", "OpenAPI", "RabbitMQ", "PostgreSQL"],
    cardCrop: { x: 0, y: 58, zoom: 1.55 },
    overview:
      "A studio build of an integration gateway that syncs customers, orders and invoices between an ERP, a CRM and operational apps, using versioned APIs and events instead of nightly file transfers.",
    scenario:
      "The build is designed around a distributor whose ERP and CRM are linked by nightly CSV exports, so a new order placed in the morning doesn't reach the warehouse app until the next day.",
    problems: [
      "Systems are linked by scripts and scheduled file transfers that fail silently.",
      "Each new integration repeats its own authentication, mapping and error handling.",
    ],
    solution: {
      lead: "One integration layer with shared conventions for APIs, events, mapping and monitoring.",
      points: [
        { title: "Versioned APIs", body: "Documented REST APIs expose customers, orders and invoices to internal apps and partners." },
        { title: "Event-driven sync", body: "A change in one system publishes an event to RabbitMQ, and subscribers update the other systems within seconds." },
        { title: "Shared connectors", body: "Connectors reuse common code for authentication, mapping, retries and rate limits." },
      ],
    },
    architecture: {
      caption: "Hub-and-spoke integration with event-driven synchronisation",
      layers: [
        { label: "Systems", nodes: [{ name: "ERP" }, { name: "CRM" }, { name: "Operations apps" }] },
        { label: "Connectors", nodes: [{ name: "Adapters" }, { name: "Mapping", highlight: true }, { name: "Secrets store" }] },
        { label: "Core", nodes: [{ name: "API gateway", highlight: true }, { name: "RabbitMQ" }, { name: "Workflow engine" }] },
        { label: "Reliability", nodes: [{ name: "Retry queues" }, { name: "Dead-letter queue", highlight: true }, { name: "Idempotency keys" }] },
        { label: "Consumers", nodes: [{ name: "Internal apps" }, { name: "Partner APIs" }, { name: "Grafana" }] },
      ],
    },
    implementation: [
      { title: "Contract-first APIs", body: "OpenAPI specs are written before the code and used to generate documentation, typed clients and contract tests." },
      { title: "Retries and dead-lettering", body: "Consumers use idempotency keys and retry with backoff. Messages that keep failing move to a dead-letter queue, where they can be inspected and replayed instead of being dropped." },
      { title: "Canonical model", body: "A shared model for customers, orders and products means each system needs one mapping, not one per partner system." },
      { title: "Correlation IDs", body: "A correlation ID follows each message across systems, so a failed sync can be traced in Grafana to the step where it broke." },
    ],
    stack: [
      { group: "Services", items: ["Node.js", "TypeScript", "OpenAPI"] },
      { group: "Messaging", items: ["RabbitMQ", "Webhooks"] },
      { group: "Data", items: ["PostgreSQL", "Redis"] },
      { group: "Operations", items: ["Docker", "OpenTelemetry", "Grafana"] },
    ],
    capabilities: [
      { title: "Near real-time sync", body: "Events replace nightly batch transfers." },
      { title: "Replayable failures", body: "Failed messages are held for inspection and replay." },
      { title: "One mapping per system", body: "A canonical model keeps integrations small." },
    ],
    functionality: {
      heading: "Working features",
      intro: "Between a sample ERP, CRM and warehouse app, the studio build:",
      items: [
        "Serves contract-first REST APIs with generated documentation.",
        "Syncs records between systems through RabbitMQ events.",
        "Moves repeatedly failing messages to a dead-letter queue for replay.",
        "Traces each message across systems by correlation ID.",
      ],
    },
    services: ["software-engineering", "intelligent-automation", "data-analytics"],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export const featuredProjects = projects.filter((p) => p.featured);
