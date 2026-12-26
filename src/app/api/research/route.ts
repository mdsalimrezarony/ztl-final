const opt = { next: { revalidate: 86400 } };
export async function GET() {
  const [c, w] = await Promise.allSettled([
    fetch("https://api.crossref.org/works?query=skills+mismatch+generative+AI&filter=from-pub-date:2025-01-01&rows=5", { ...opt, signal: AbortSignal.timeout(7000) }).then((r) => (r.ok ? r.json() : Promise.reject())),
    fetch("https://api.worldbank.org/v2/country/BGD/indicator/SL.UEM.1524.ZS?format=json&mrnev=1", { ...opt, signal: AbortSignal.timeout(7000) }).then((r) => (r.ok ? r.json() : Promise.reject())),
  ]);
  const items = c.status === "fulfilled" ? (c.value?.message?.items ?? []).filter((i: { title?: string[] }) => !/exam dumps/i.test(i.title?.[0] ?? "")).map((i: { title?: string[]; DOI?: string; issued?: { "date-parts"?: number[][] } }) => ({ title: String(i.title?.[0] ?? "Untitled").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/<[^>]+>/g, "").slice(0, 220), doi: String(i.DOI ?? ""), date: (i.issued?.["date-parts"]?.[0] ?? []).join("-") })) : [];
  const v = w.status === "fulfilled" ? w.value?.[1]?.[0] : null;
  return Response.json({ items, rate: v ? { value: Math.round(v.value * 10) / 10, year: v.date } : null });
}
