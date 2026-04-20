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
      "Security analysts had to navigate multiple dashboards and tools to understand system insights. The process was slow, fragmented, and required manual effort to interpret AI-generated outputs.",
    solution: [
      "Designed a chat-based interface to replace multi-step navigation",
      "Converted raw LLM outputs into structured UI (summaries, highlights, grouped insights)",
      "Implemented streaming responses for real-time feedback",
      "Built UI handling for delayed responses, partial outputs, and low-confidence results",
      "Integrated frontend with backend AI pipelines for real-time insights",
    ],
    impact: [
      "Reduced multi-step workflows to a single conversational flow",
      "Improved UI responsiveness by ~30%",
      "Increased usability of AI outputs (more readable and actionable)",
      "Helped analysts make faster security decisions",
    ],
    skills: [
      "React",
      "TypeScript",
      "AI UI Design",
      "LLM Integration",
      "RAG",
      "API Integration",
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
    title: "Credit Card Pricing & Data Platform",
    problem:
      "Large customer and transaction volumes had to flow through pricing logic (rates, fees, billing rules) while analysts and ops worked from heavy, slow interfaces.",
    solution: [
      "Built and redesigned data-heavy dashboards on the migration path from monolith to microservices",
      "Made filtering and drill-down usable without constant screen changes",
      "Reduced render and fetch cost for large tabular and chart workloads",
    ],
    impact: [
      "Lower latency on primary analyst paths after frontend changes",
      "Clearer surfaces for pricing outcomes and operational exceptions",
      "Less context switching when exploring cohorts and accounts",
    ],
    skills: [
      "React",
      "Data Visualization",
      "Performance Optimization",
      "API Handling",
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
