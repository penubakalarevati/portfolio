export type Project = {
  slug: string;
  company: string;
  title: string;
  /** Featured project (shown first, slightly emphasized on index). */
  featured?: boolean;
  problem: string;
  solution: string[];
  impact: string[];
  skills: string[];
};

export const PROJECTS: Project[] = [
  {
    slug: "amazon",
    company: "Amazon",
    featured: true,
    title: "AI-Powered Security Insights Platform (Conversational UI)",
    problem:
      "On the Health Security team, engineers and analysts still jumped across dashboards and tools to analyze signals, spot anomalies, investigate vulnerabilities, and interpret risk. AI helped, but outputs were hard to trust at a glance — and nothing tied the question, retrieval, and model stages into one calm workflow.",
    solution: [
      "Built a production RAG path behind API Gateway and Lambda: security-tuned chunking, embedding search, re-ranking, and context assembly before Bedrock or SageMaker inference — answers stay grounded in retrieved telemetry, policies, and incident material",
      "Shipped a chat-first surface that replaces multi-step navigation while staying honest to backend timing (streaming, partials, low-confidence states) and CloudWatch-observable pipeline behavior",
      "Mapped raw model streams into structured UI (summaries, highlights, grouped insights) with types for retrieval metadata (chunk ids, scores, scopes) aligned to orchestration APIs",
      "Partnered on CDK-defined infrastructure and deployment-integrated model artifacts so API-driven workflows scale predictably; coordinated UI state with retrieval, model, and orchestration stages without fragile hacks",
    ],
    impact: [
      "Reduced fragmented analyst hops to a single conversational path from query to grounded insight",
      "Improved perceived responsiveness by ~30% while keeping RAG streams readable under load",
      "Made AI output scannable and traceable to retrieved context — not a wall of unattributed text",
      "Supported faster, more confident security decisions with clearer signal and retrieval transparency",
    ],
    skills: [
      "React",
      "TypeScript",
      "RAG Pipelines",
      "Vector Retrieval",
      "Embeddings",
      "API Gateway",
      "AWS Lambda",
      "Amazon Bedrock",
      "Amazon SageMaker",
      "AWS CDK",
      "Amazon CloudWatch",
      "AI UI Design",
      "LLM Integration",
      "Real-time UI",
      "Performance Optimization",
      "UX for AI Systems",
    ],
  },
  {
    slug: "mphasis",
    company: "Mphasis",
    title: "Conversational Banking Interface (Chat & Voice)",
    problem:
      "Retail banking tasks still lived in deep menu trees; customers had to hunt for balances, card servicing, and transaction history across disconnected screens.",
    solution: [
      "Built chat and voice surfaces where authenticated users complete flows in-thread instead of tabbing through legacy navigation",
      "Modeled intent-driven paths (balance, accounts, card actions) with quick-reply chips and branch-safe copy",
      "Handled variable backend latency with loading, confirmation, and retry states that stayed inside the conversation",
      "Standardized reusable conversational primitives (message shells, composer, voice status) for new intents",
    ],
    impact: [
      "Fewer handoffs between self-service channels for common servicing asks",
      "Clearer completion paths for balance and account-selection flows",
      "Faster rollout of new intents by reusing the same UI building blocks",
    ],
    skills: [
      "Conversational UI",
      "React",
      "UX Design",
      "Component Systems",
      "API Integration",
      "State Management",
    ],
  },
  {
    slug: "jp-morgan",
    company: "JP Morgan",
    title: "Credit Card Pricing & Data Platform (CCB)",
    problem:
      "Consumer & Community Banking processed enormous transaction and customer volumes for pricing, fraud monitoring, and account-activity workflows. Near-real-time events fed Kafka streams and Spring Boot microservices, but analyst dashboards still felt heavy—slow filters, brittle drill-downs, and UI that fought Postgres-backed REST as domains split from the monolith.",
    solution: [
      "Redesigned React dashboards that sat on REST read models from Spring Boot services—batched cohort queries, pagination, and lean DTOs so large financial datasets stayed navigable during Kafka-driven async processing",
      "Partnered on Spring Data JPA and PostgreSQL query paths (fetch plans, projections) to match the table and chart shapes the UI actually rendered—fewer over-fetches, more predictable p95 list calls",
      "Made filtering, cohort slicing, and in-panel drill-down usable without losing context—frontend state stayed aligned with asynchronous backend updates and service cutovers",
      "Hardened rendering for distributed timing: virtualized lists, memoized chart shells, skeletons, and guarded refetch when Kafka lag or slower upstream nodes surfaced",
    ],
    impact: [
      "Faster, calmer analyst paths on pricing and ops reviews after UI + API shape improvements",
      "Clearer surfaces for pricing outcomes, fraud signals, and billing exceptions at scale",
      "Less context switching when exploring cohorts—same REST snapshot semantics across KPIs, charts, and grids",
    ],
    skills: [
      "React",
      "Spring Boot",
      "Apache Kafka",
      "PostgreSQL",
      "Spring Data JPA",
      "REST APIs",
      "Microservices",
      "Data Visualization",
      "Performance Optimization",
      "UX Design for Data Systems",
    ],
  },
  {
    slug: "tcs",
    company: "TCS",
    title: "Insurance Quote Experience Platform (USAA)",
    problem:
      "Auto, home, and renters quoting started simple but unraveled into long, form-heavy paths—easy to lose place, hard to recover from validation issues, and expensive to extend when every screen invented new controls.",
    solution: [
      "Reshaped responsive, step-based quote flows so ZIP entry, bundle selection, and follow-up questions read as one continuous journey",
      "Standardized inputs, selection cards, primary actions, and inline feedback so validation and progression stayed predictable",
      "Wired UI state to API-driven rules—disabled actions, helper copy, and field-level messaging updated from real responses",
      "Tightened layout and component boundaries so teams could ship new quote branches without forked one-off screens",
    ],
    impact: [
      "Clearer sense of “where you are” across ZIP, bundle, and question steps",
      "Fewer dead-ends from unclear validation and disabled-next ambiguity",
      "Reusable patterns reduced drift between auto, home, and renters surfaces",
    ],
    skills: [
      "React",
      "TypeScript",
      "Multi-step Forms",
      "Validation UX",
      "Design Systems",
      "API Integration",
      "Responsive UI",
      "Accessibility-minded forms",
    ],
  },
  {
    slug: "university",
    company: "University",
    title: "AI-Powered Course Recommendation Platform",
    problem:
      "Course signals were scattered across sites and PDFs—students burned time reconciling unstructured search results instead of choosing with confidence.",
    solution: [
      "AI recommendation UI with visible progression—not a black-box response",
      "Structured cards: level, summary, and explicit “why this course” rationale",
      "Flows tuned for scanning, comparison, and calmer decision-making",
    ],
    impact: [
      "Clearer path from intent to defensible picks",
      "Less friction comparing options at a glance",
      "Reasoning alongside each result improved trust in suggestions",
    ],
    skills: ["React", "AI UX", "Structured output", "Information design", "Framer Motion"],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function projectsSortedForIndex(): Project[] {
  return [...PROJECTS].sort((a, b) => {
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return 0;
  });
}
