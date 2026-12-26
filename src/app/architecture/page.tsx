import { Box, Page } from "@/components/ui";
export const metadata = { title: "Architecture | KajSetu" };
const Flow = ({ s }: { s: string[] }) => <ol className="flex flex-col gap-1 md:flex-row md:items-stretch">{s.map((x, i) => <li key={x} className="flex flex-1 flex-col items-center gap-1 md:flex-row"><span className="w-full flex-1 self-stretch rounded border-2 border-brand bg-paper p-3 text-center text-[15px]">{x}</span>{i < s.length - 1 && <span aria-hidden className="rotate-90 text-xl font-bold text-[#a86c14] md:rotate-0">&rarr;</span>}</li>)}</ol>;
export default function P() {
  return <Page title="How the parts fit together"><Box title="System"><Flow s={["Browser: pages, rules engine, localStorage", "Vercel: Next.js pages and 2 server routes", "/api/ai to Gemini, only with consent", "/api/research to Crossref and World Bank, cached 1 day"]} /></Box>
    <Box title="Agents, stopping at the first block"><Flow s={["A4 Guard: pass, warn or block", "A1 Reader: text to fields", "Person confirms the fields", "A2 Finder: records with IDs", "A3 Coach: top 3 with reasons"]} /><p className="mt-2">Only A1 can use the live model. A2, A3 and A4 run on fixed rules in this version.</p></Box>
    <Box title="Data flow"><Flow s={["Circular published", "Openings change", "Match, demand and coverage recompute", "Audit row saved"]} /></Box>
    <Box title="Approval"><Flow s={["Gap found", "Module proposed", "Coordinator approves, edits or rejects", "Coverage changes once", "Notice to students"]} /></Box>
    <Box title="Path to many regions"><ol className="list-decimal pl-5"><li>Local, now: Vercel and browser storage.</li><li>National, planned: managed Postgres, a circular queue, logs and alerts.</li><li>Global, planned: country partitions, read replicas, a cost cap and a budget alarm.</li></ol></Box></Page>;
}
