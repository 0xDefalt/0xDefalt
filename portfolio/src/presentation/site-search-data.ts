export type SearchEntry = {
  title: string;
  href: string;
  description?: string;
  keywords?: readonly string[];
};

function normalize(value: string) {
  return value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

export function filterSearchEntries(entries: readonly SearchEntry[], query: string) {
  const terms = normalize(query).trim().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return entries;

  return entries.filter(({ title, description, keywords = [] }) => {
    const text = normalize([title, description, ...keywords].join(" "));
    return terms.every((term) => text.includes(term));
  });
}
