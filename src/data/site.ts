export const site = {
  name: "Ethan Cornwill",
  role: "Senior Software Engineer · Forward Deployed Engineer",
  email: "ethan@finneh.xyz",
  location: "Melbourne, Australia",
  availability: "Open to consulting and Staff / FDE roles",
  rate: "A$150",
  rateExGst: "A$150",
  rateIncGst: "A$165",
  responseTime: "two business days",
  github: "https://github.com/finneh4249",
  axionGithub: "https://github.com/Axion-AU",
  axionUrl: "https://axionventures.com.au",
  linkedin: "https://www.linkedin.com/in/ethancornwill/",
};

export const services = [
  {
    id: "custom-software",
    title: "Custom software and internal tools",
    summary:
      "Operational software built around real workflows, replacing brittle spreadsheets and awkward vendor workarounds.",
    youGet:
      "A working application, a database you own, authentication, the integrations that matter, deployment, and concise handover documentation.",
    typical: "3 to 8 weeks",
    proof: [
      { label: "Engage", href: "/work/engage/" },
      { label: "PoliCRM", href: "/work/policrm/" },
      { label: "Aometry", href: "/work/aometry/" },
    ],
  },
  {
    id: "ai-systems",
    title: "AI systems and agent harnesses",
    summary:
      "Model-agnostic tooling, editorial pipelines, and automated verification that hold up under real inputs and real budgets.",
    youGet:
      "Scoped orchestration, deterministic checks, review states, cost and latency boundaries, and explicit failure handling when a model gets it wrong.",
    typical: "2 to 6 weeks",
    proof: [
      { label: "SlopCheck", href: "/work/slopcheck/" },
      { label: "Beyond Inference", href: "/work/beyond-inference/" },
      { label: "Axion Autonomous Operations", href: "/work/axion-autonomous-operations/" },
      { label: "Signal", href: "/work/signal/" },
      { label: "Agent Quality Gate", href: "/work/agent-quality-gate/" },
    ],
  },
  {
    id: "integrations",
    title: "Integrations and data pipelines",
    summary:
      "Reliable boundaries between systems that need to share state, publish content, or reconcile external APIs cleanly.",
    youGet:
      "Versioned contracts, idempotent syncs, retries, observability, and clear failure logs so operators can see what broke and recover fast.",
    typical: "1 to 3 weeks",
    proof: [
      { label: "Horizon", href: "/work/horizon/" },
      { label: "PoliCRM", href: "/work/policrm/" },
    ],
  },
  {
    id: "modernisation",
    title: "Modernisation and rescue",
    summary:
      "Stabilising fragile codebases and fast-built prototypes so your team can ship safely without guessing.",
    youGet:
      "A direct technical assessment, a repair-or-rebuild recommendation grounded in the source, and a staged plan I can execute or hand over.",
    typical: "Audit in about a week, then a scoped build",
    proof: [
      { label: "SlopCheck", href: "/work/slopcheck/" },
      { label: "Transport Inequality Engine", href: "/work/transport-inequality-engine/" },
      { label: "Signal", href: "/work/signal/" },
    ],
  },
] as const;
