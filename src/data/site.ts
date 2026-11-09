export const site = {
  name: "Ethan Cornwill",
  role: "Senior Software Engineer / Forward Deployed Engineer",
  email: "ethan@finneh.xyz",
  location: "Melbourne, Australia",
  availability: "Available for projects and senior roles",
  rate: "A$150",
  responseTime: "two business days",
  github: "https://github.com/finneh4249",
  linkedin: "https://www.linkedin.com/in/ethancornwill/",
};

export const services = [
  {
    id: "custom-software",
    title: "Custom software and internal tools",
    summary:
      "For the process that lives in a spreadsheet, or the vendor system everyone works around.",
    youGet:
      "A working application, a database you own, authentication, the integrations that matter, deployment and a short handover document.",
    typical: "3 to 8 weeks",
    proof: [
      { label: "PoliCRM", href: "/work/policrm/" },
      { label: "Aometry", href: "/work/aometry/" },
    ],
  },
  {
    id: "ai-systems",
    title: "AI systems and agentic workflows",
    summary:
      "For the AI idea that needs to survive real inputs, real reviewers and a real budget.",
    youGet:
      "A scoped workflow, retrieval or tool use where it earns its place, review states, cost and latency limits, an evaluation set and a fallback when the model is wrong.",
    typical: "2 to 6 weeks",
    proof: [
      { label: "Signal", href: "/work/signal/" },
      { label: "Agent Quality Gate", href: "/work/agent-quality-gate/" },
      { label: "Zetto", href: "/work/zetto/" },
    ],
  },
  {
    id: "integrations",
    title: "Integrations and data plumbing",
    summary: "For the systems that should already talk to each other.",
    youGet:
      "An integration with retries, logging, idempotency and a way to see what failed. Imports, exports, sync and reporting.",
    typical: "1 to 3 weeks",
    proof: [
      { label: "PoliCRM", href: "/work/policrm/" },
      { label: "Horizon", href: "/work/horizon/" },
    ],
  },
  {
    id: "modernisation",
    title: "Modernisation and rescue",
    summary: "For the codebase nobody wants to touch.",
    youGet:
      "A written assessment, a repair-or-rebuild recommendation with costs, and a phased plan. I can carry out the work or hand it to your team.",
    typical: "Audit in about a week, then a scoped build",
    proof: [
      { label: "Transport Inequality Engine", href: "/work/transport-inequality-engine/" },
      { label: "Signal", href: "/work/signal/" },
    ],
  },
] as const;
