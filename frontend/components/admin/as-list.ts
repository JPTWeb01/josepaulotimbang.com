/** AI-written data sometimes has one item where a list is expected: always get a list back. */
export function asList<T>(v: T[] | T | null | undefined): T[] {
  if (Array.isArray(v)) return v;
  return v == null || v === "" ? [] : [v];
}

/** Text to render; anything that isn't text (an object the AI returned by mistake) becomes "". */
export function asText(v: unknown): string {
  return typeof v === "string" || typeof v === "number" ? String(v) : "";
}
