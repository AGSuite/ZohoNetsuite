const EXCLUDED_SEARCH_FIELDS = new Set([
  "image",
  "recipientEmail",
  "pdfUrl",
  "ctaEnabled",
  "showCaseStudyLabel",
]);

const normalizeSearchText = (value: unknown) =>
  String(value ?? "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .toLocaleLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

export function matchesCaseStudySearch<T extends object>(study: T, query: string) {
  const searchTerms = normalizeSearchText(query).split(/\s+/).filter(Boolean);

  if (searchTerms.length === 0) return true;

  const searchableText = normalizeSearchText(
    Object.entries(study as Record<string, unknown>)
      .flatMap(([key, value]) => {
        if (EXCLUDED_SEARCH_FIELDS.has(key) || typeof value === "boolean") return [];
        if (Array.isArray(value)) return value;
        if (typeof value === "string" || typeof value === "number") return [value];
        return [];
      })
      .join(" "),
  );

  return searchTerms.every((term) => searchableText.includes(term));
}
