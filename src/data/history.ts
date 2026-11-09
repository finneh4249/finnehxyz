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
    category: "independent",
    roles: [
      {
        title: "Founder",
        period: "January 2020 to present",
        current: true,
        description:
          "Independent software studio. Built and operates Transport Score and Zetto, and maintains the SPARC prompt library. Self-funded; no venture capital.",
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
          "Built voice and chat agents for client intake and lead qualification. Worked on a white-label CRM and the SPARC development workflow.",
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
          "Reviewed and refactored AI-generated code, wrote evaluation tasks and tested agent reasoning in containerised environments. Built isolated Docker environments for repeatable evaluation.",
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
          "Runs high-volume retail shifts: inventory, cost control, staffing and compliance. Self-funds independent software work.",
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
          "Kept POS, network and store systems running across high-volume sites. Handled hardware, software and network faults during peak trade, and ran monthly technology audits.",
      },
      {
        title: "Assistant Business Manager",
        period: "August 2015 to March 2024",
        description:
          "Managed store P&L, logistics and team performance. Automated labour allocation and shift scheduling, and wrote operating procedures for new stores.",
      },
    ],
  },
  {
    company: "Aometry",
    period: "2021 to 2024",
    category: "independent",
    roles: [
      {
        title: "Maintainer",
        period: "January 2021 to March 2024",
        description:
          "Created and maintained an open-source modular Discord bot platform. Manifest-driven modules, hot reload, a remote dashboard and 46 GitHub stars.",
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
          "Ran daily operations at a high-volume location. Recruited and trained crew for two restaurant launches, and tightened inventory controls.",
      },
    ],
  },
  {
    company: "Independent open source and design research",
    period: "2013 to 2018",
    category: "independent",
    roles: [
      {
        title: "Open source and design research",
        period: "2013 to 2018",
        description:
          "Early open-source experiments and design work. The foundation for the independent projects that followed.",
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
    items: ["TypeScript", "Rust", "Python", "SQL", "Java", "JavaScript"],
  },
  {
    group: "Systems",
    items: ["Astro", "Node.js", "Django", "Wagtail", "Hono", "PostgreSQL", "SQLite", "Docker", "Cloudflare Workers"],
  },
  {
    group: "Practice",
    items: ["Architecture", "Integrations", "AI workflows", "Test-driven development", "Deployment", "Technical writing"],
  },
];
