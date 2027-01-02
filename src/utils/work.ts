import type { CollectionEntry } from "astro:content";

export const NUMBER_WORDS: Record<number, string> = {
  1: "One",
  2: "Two",
  3: "Three",
  4: "Four",
  5: "Five",
  6: "Six",
  7: "Seven",
  8: "Eight",
  9: "Nine",
  10: "Ten",
  11: "Eleven",
  12: "Twelve",
};

export const DISCIPLINE_TO_SERVICE_ID: Record<string, string> = {
  Systems: "integrations",
  AI: "ai-systems",
  Integrations: "integrations",
  Product: "custom-software",
};

export const SERVICE_METADATA: Record<string, { label: string; href: string }> = {
  "custom-software": {
    label: "Custom software and internal tools",
    href: "/work-with-me/#consulting",
  },
  "ai-systems": {
    label: "AI systems and agent harnesses",
    href: "/work-with-me/#consulting",
  },
  integrations: {
    label: "Integrations and data pipelines",
    href: "/work-with-me/#consulting",
  },
  modernisation: {
    label: "Modernisation and rescue",
    href: "/work-with-me/#consulting",
  },
};

export const STATUS_LABELS: Record<string, string> = {
  live: "Live",
  development: "In development",
  "open-source": "Open source",
  research: "Research",
  maintained: "Maintained",
  internal: "Internal tooling",
  archived: "Archived",
};

export function getStatusLabel(status: string, overrideLabel?: string): string {
  return overrideLabel ?? STATUS_LABELS[status] ?? status;
}

/**
 * Stably sorts work entries.
 * Primary: explicit `order` (ascending, default 999).
 * Secondary: `year` (descending, newer first).
 * Tertiary: `title` (alphabetical ascending).
 *
 * This allows projects to have spaced orders (10, 20, 30) or floats (2.5),
 * or omitted orders without cascading edits across other entries.
 */
export function sortWork(items: CollectionEntry<"work">[]): CollectionEntry<"work">[] {
  return [...items].sort((a, b) => {
    const orderA = a.data.order ?? 999;
    const orderB = b.data.order ?? 999;
    if (orderA !== orderB) {
      return orderA - orderB;
    }
    const yearDiff = (b.data.year ?? 0) - (a.data.year ?? 0);
    if (yearDiff !== 0) {
      return yearDiff;
    }
    return a.data.title.localeCompare(b.data.title);
  });
}

/**
 * Returns featured work entries sorted stably.
 */
export function getFeaturedWork(
  items: CollectionEntry<"work">[],
  limit = 3
): CollectionEntry<"work">[] {
  return sortWork(items.filter((entry) => entry.data.featured)).slice(0, limit);
}

/**
 * Formats a count into a human-readable number word (e.g. 9 -> "Nine").
 */
export function formatWorkCount(count: number): {
  count: number;
  word: string;
  systemsPhrase: string;
  caseStudiesPhrase: string;
} {
  const word = NUMBER_WORDS[count] ?? String(count);
  return {
    count,
    word,
    systemsPhrase: `${word} systems`,
    caseStudiesPhrase: `${word} case studies`,
  };
}

/**
 * Resolves the related service for a case study.
 */
export function getRelatedService(
  discipline: string,
  explicitServiceId?: string
): { id: string; label: string; href: string } | undefined {
  const serviceId = explicitServiceId ?? DISCIPLINE_TO_SERVICE_ID[discipline];
  if (!serviceId || !SERVICE_METADATA[serviceId]) {
    return undefined;
  }
  return {
    id: serviceId,
    ...SERVICE_METADATA[serviceId],
  };
}

/**
 * Dynamically derives service proof links from the authoritative work collection.
 * If a service already specifies explicit proof items, those take precedence,
 * but missing or dynamic proofs are automatically resolved.
 */
export function resolveServiceProofs<
  T extends { id: string; proof?: readonly { label: string; href: string }[] },
>(services: readonly T[], workItems: CollectionEntry<"work">[]): (T & { proof: { label: string; href: string }[] })[] {
  const sorted = sortWork(workItems);

  return services.map((service) => {
    // If the service has existing static proof items, preserve them
    if (service.proof && service.proof.length > 0) {
      return {
        ...service,
        proof: [...service.proof],
      };
    }

    // Otherwise derive from work items matching the service
    const matching = sorted
      .filter((w) => {
        const entryServiceId = (w.data as any).service ?? DISCIPLINE_TO_SERVICE_ID[w.data.discipline];
        return entryServiceId === service.id;
      })
      .map((w) => ({
        label: w.data.title,
        href: `/work/${w.id}/`,
      }));

    return {
      ...service,
      proof: matching,
    };
  });
}
