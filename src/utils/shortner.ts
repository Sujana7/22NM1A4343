export function generateSlug(len = 6) {
  const chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let s = "";
  for (let i = 0; i < len; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return s;
}

export function getAllMappings(): Record<string, string> {
  try {
    const raw = localStorage.getItem("shortener:mappings");
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveMapping(slug: string, url: string) {
  const m = getAllMappings();
  m[slug] = url;
  localStorage.setItem("shortener:mappings", JSON.stringify(m));
}

export function getMapping(slug: string) {
  return getAllMappings()[slug] ?? null;
}
