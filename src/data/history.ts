export interface HistoryRole {
  title: string;
  period: string;
  description: string;
  current?: boolean;
}

export interface HistoryEntry {
  company: string;
  employer?: string;
  period: string;
  category: "engineering" | "operations" | "independent";
  roles: HistoryRole[];
}

export const history: HistoryEntry[] = [
  {
    company: "Axion Ventures",
    period: "2020 to present",
    category: "engineering",
    roles: [
      {
        title: "Founder",
        period: "January 2020 to present",
        current: true,
        description:
          "Founded and operates an independent Melbourne software studio and code verification practice. Built and shipped SlopCheck, Transport Inequality Engine, Beyond Inference, and civic governance and publishing systems (Signal, Engage, Horizon). Designed Axion's multi-agent operating protocol with explicit claim-and-yield coordination, verification gates, and human decision authority.",
      },
    ],
  },
  {
    company: "MagnetLab",
    period: "2025",
    category: "engineering",
    roles: [
      {
        title: "Senior Software Engineer",
        period: "March 2025 to September 2025",
        description:
          "Built voice and chat agents for client intake and lead qualification, contributed to a white-label CRM, and authored the SPARC structured engineering workflow.",
      },
    ],
  },
  {
    company: "DataAnnotation",
    period: "2024 to 2026",
    category: "engineering",
    roles: [
      {
        title: "AI Code Analyst and Evaluator",
        period: "May 2024 to May 2026",
        description:
          "Reviewed and refactored AI-generated code, authored technical evaluation benchmarks, and built containerised Docker harnesses for repeatable agent reasoning evaluation.",
      },
    ],
  },
  {
    company: "Aometry",
    period: "2021 to 2024",
    category: "independent",
    roles: [
      {
        title: "Creator and Maintainer",
        period: "January 2021 to March 2024",
        description:
          "Built and maintained an open-source modular Discord bot platform with manifest-driven repository installs and a token-authenticated remote dashboard (46 GitHub stars, external contributors).",
      },
    ],
  },
  {
    company: "Independent open source and software engineering",
    period: "2013 to 2018",
    category: "independent",
    roles: [
      {
        title: "Open source and product experiments",
        period: "2013 to 2018",
        description:
          "Early open-source software, tooling, and interface experiments that laid the groundwork for Axion Ventures.",
      },
    ],
  },
  {
    company: "ALDI Stores Australia",
    period: "2025 to present",
    category: "operations",
    roles: [
      {
        title: "Operations Shift Manager",
        period: "October 2025 to present",
        current: true,
        description:
          "Leads high-volume retail shifts across inventory accuracy, labour cost control, team execution, and compliance. Direct frontline grounding in operational friction and commercial constraints.",
      },
    ],
  },
  {
    company: "McDonald's",
    employer: "DirectWest Pty Ltd",
    period: "2015 to 2025",
    category: "operations",
    roles: [
      {
        title: "Operations Technology Platform Manager",
        period: "March 2024 to October 2025",
        description:
          "Maintained POS, network, and store systems across approximately 11 high-volume restaurant sites, resolving peak-trade faults and running monthly technology audits.",
      },
      {
        title: "Assistant Business Manager",
        period: "August 2015 to March 2024",
        description:
          "Managed store P&L, logistics, team performance, shift scheduling workflows, and operating procedures for new store openings.",
      },
    ],
  },
  {
    company: "Taco Bell Australia",
    period: "2020 to 2022",
    category: "operations",
    roles: [
      {
        title: "Assistant Restaurant Manager",
        period: "June 2020 to June 2022",
        description:
          "Ran daily operations at a high-volume restaurant, tightened inventory controls, and recruited and trained crew across two launches.",
      },
    ],
  },
];

export const education = {
  institution: "Coder Academy",
  program: "Diploma of Information Technology",
  year: "2024",
  detail: "GPA 6.75 / 7.0",
};

export const skills = [
  {
    group: "Languages",
    items: ["TypeScript", "Rust", "Python", "Blood", "SQL", "JavaScript", "Java"],
  },
  {
    group: "Systems",
    items: [
      "Astro",
      "Node.js",
      "Bun",
      "Django",
      "Wagtail",
      "Hono",
      "PostgreSQL",
      "MongoDB",
      "SQLite",
      "Docker",
      "Cloudflare Workers",
    ],
  },
  {
    group: "Practice",
    items: [
      "Forward deployed engineering",
      "AI & agent harnesses",
      "Code verification & CI",
      "Systems architecture",
      "Integrations",
      "Technical writing",
    ],
  },
];
