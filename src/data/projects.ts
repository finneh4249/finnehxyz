export interface ProjectDirectoryItem {
  name: string;
  kind: "Open source" | "Prototype" | "Research" | "Creative engineering" | "Internal tooling";
  year: string;
  summary: string;
  stack: string[];
  href?: string;
  linkLabel?: string;
}

export const projectDirectory: ProjectDirectoryItem[] = [
  {
    name: "QuarantineCheck",
    kind: "Open source",
    year: "2026",
    summary:
      "MIT-licensed Python CLI and GitHub Action that flags flaky tests from same-commit JUnit pass/fail evidence and enforces an owner, reason, and expiry date on every quarantined failure.",
    stack: ["Python", "GitHub Actions", "JUnit XML"],
    href: "https://github.com/Axion-AU/quarantinecheck",
    linkLabel: "GitHub",
  },
  {
    name: "After the Cut",
    kind: "Open source",
    year: "2026",
    summary:
      "Plain-English margin calculator for Australian restaurants selling through delivery apps, modelling commission on GST-inclusive menu prices and GST charged on commission.",
    stack: ["TypeScript", "Web"],
    href: "https://github.com/finneh4249/after-the-cut",
    linkLabel: "GitHub",
  },
  {
    name: "Bloodscape Navigator",
    kind: "Research",
    year: "2026",
    summary:
      "Early ground-up native browser and static HTML/DOM engine written in Blood (v0.0.28) with zero Chromium, WebKit, or WebView dependency, targeting desktop and headless agent use.",
    stack: ["Blood", "DOM", "wgpu"],
    href: "https://github.com/Axion-AU/Bloodscape",
    linkLabel: "GitHub",
  },
  {
    name: "Axion Sites & Previews",
    kind: "Internal tooling",
    year: "2026",
    summary:
      "Zero-dependency Cloudflare Worker (D1 and R2) powering preview hosting, Stripe checkout, and fulfilment for multi-pass small-business website builds.",
    stack: ["Cloudflare Workers", "D1", "R2", "Stripe"],
  },
  {
    name: "Axion Artefact Review",
    kind: "Internal tooling",
    year: "2026",
    summary:
      "Mobile-first Cloudflare Worker (D1, R2, WebAuthn passkeys) built as a swipe review desk to approve, reject, or record refinement notes on agent-generated deliverables.",
    stack: ["Cloudflare Workers", "D1", "R2", "WebAuthn"],
  },
  {
    name: "Life at Axion / Content Studio",
    kind: "Creative engineering",
    year: "2026",
    summary:
      "Local-first animated production pipeline for a workplace sitcom about building software with AI, combining deterministic Blender assets, dialogue timing compilation, and a local Voicebox REST adapter.",
    stack: ["Blender", "Python", "Voicebox"],
    href: "https://axionventures.com.au/life-at-axion",
    linkLabel: "Axion",
  },
  {
    name: "Encore",
    kind: "Prototype",
    year: "2026",
    summary:
      "Rust orchestration daemon and Jellyfin companion layer coordinating Sonarr, Radarr, Prowlarr, qBittorrent, and SABnzbd behind a single control plane.",
    stack: ["Rust", "Jellyfin"],
  },
  {
    name: "Forge",
    kind: "Prototype",
    year: "2026",
    summary:
      "Local-first adaptive strength training application that maintains one evolving programme and adjusts prescriptions from logged lifting performance.",
    stack: ["Next.js", "React", "TypeScript", "SQLite"],
  },
  {
    name: "Zetto",
    kind: "Prototype",
    year: "2025–2026",
    summary:
      "Voice-first Japanese practice client built with Expo, React Native, Supabase authentication, and a persistent Gemini Live WebSocket.",
    stack: ["Expo", "React Native", "TypeScript", "Gemini Live"],
    href: "https://github.com/Axion-AU/zetto",
    linkLabel: "GitHub",
  },
  {
    name: "Nexus",
    kind: "Prototype",
    year: "2025–2026",
    summary:
      "Shared financial planning and progressive bucket-allocation workspace for individuals and couples, rebuilt in React 19, TypeScript, Vite, and Tailwind CSS 4.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    href: "https://axionventures.com.au/ventures/nexus",
    linkLabel: "Axion",
  },
  {
    name: "Greenery",
    kind: "Open source",
    year: "2027",
    summary:
      "Deterministic commit and developer-fortune generator satirising GitHub contribution-graph vanity metrics.",
    stack: ["CLI", "Git"],
    href: "https://github.com/finneh4249/greenery",
    linkLabel: "GitHub",
  },
];
