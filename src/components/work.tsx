"use client";
import Link from "next/link";
import { useState } from "react";
import { DISTRICTS, JP09_TEXT, NOTES, OUTCOMES, PATHS, PEOPLE, POSTINGS, PROGRAMMES, ROLES, RULES, SKILLS } from "@/lib/data";
import type { OutcomeStatus, Posting } from "@/lib/data";
import { aiChecks, checkPosting, coverage, openingsNow, placement, readPosting, skillName } from "@/lib/rules";
import { decide, download, log, publish, restore, saveOutcome, set, unpublish, useParam, useStore, useT } from "@/lib/store";
import type { State } from "@/lib/store";
import results from "@/lib/results.json";
import { Bar, Box, Btn, Go, Page, Scroll, Tag, Why, main } from "./ui";

const when = (iso: string) => new Date(iso).toLocaleString("en-GB");

export function Demand() {
  const s = useStore(), t = useT(), o = openingsNow(s.postings);
  const [sel, setSel] = useState<string | null>(null);
  const rows = SKILLS.map((k) => ({ ...k, now: o[k.id] })).sort((a, b) => b.now - a.now), max = rows[0].now;
  const list = [...rows.slice(0, 5), ...rows.filter((r, i) => i >= 5 && r.id === "SK06")], rest = rows.filter((r) => !list.includes(r));
  const swap = rows.find((r) => r.id === "SK05")!;
  const Row = ({ r }: { r: (typeof rows)[number] }) => (
    <li className="grid grid-cols-[1fr_auto] items-center gap-x-3 border-b border-line py-2">
      <div><b>{r.id} {t(r.nameEn, r.nameBn)}</b>: {r.now}<Bar v={r.now} max={max} /></div>
      <Btn q={r.id !== "SK06"} aria-label={`AI impact ${r.id}`} onClick={() => setSel(r.id)}>{t("AI impact", "এআই প্রভাব")}</Btn>
      {sel === r.id && <p role="status" className="col-span-2 mt-2 rounded bg-[#f6e3bf] p-3 font-bold">{r.aiExposure === "high" ? `High AI exposure: clerical (S5). Learn next: SK05, ${swap.now} openings (${swap.nameEn}).` : `${r.aiExposure === "medium" ? "Medium" : "Low"} AI exposure (assumption). ${r.aiExposure === "medium" ? "Add checking and AI tools (SK05) to stay useful." : "Hands-on or people work. Keep building it."}`}</p>}
    </li>);
  return (
    <Page title={t("Skills employers ask for now", "এখন যে দক্ষতা চাওয়া হচ্ছে")} lead={t("Openings by skill: top 5, then typing, where AI changes the work most.", "দক্ষতা অনুযায়ী খালি পদ: সেরা ৫, তারপর টাইপিং।")}>
      <Box><ol>{list.map((r) => <Row key={r.id} r={r} />)}</ol><details><summary>{t("Show the other skills", "বাকি দক্ষতা")}</summary><ol>{rest.map((r) => <Row key={r.id} r={r} />)}</ol></details></Box>
      <Why>30-day sample snapshot of 1 Dec 2026 (sample, assumption) plus vacancies of circulars published here (R5). No job site is scraped.</Why>
      <Go q href="/app/skills?person=P-101">{t("Next: map a skills gap", "এরপর: দক্ষতার ঘাটতি")}</Go>
    </Page>
  );
}

export function Employer() {
  const id = useParam("sample"), s = useStore(), t = useT();
  const target = POSTINGS.find((p) => p.id === id && p.status === "draft") ?? POSTINGS[8];
  const [text, setText] = useState(JP09_TEXT), [f, setF] = useState<Partial<Posting>>(() => readPosting(JP09_TEXT)), [errs, setErrs] = useState<Record<string, string>>({}), [done, setDone] = useState<ReturnType<typeof publish>>(null);
  const live = s.postings.find((p) => p.id === target.id)?.status === "published";
  const up = (x: Partial<Posting>) => setF({ ...f, ...x });
  const E = ({ k }: { k: string }) => (errs[k] ? <em role="alert" className="text-sm font-bold not-italic text-brick">{errs[k]}</em> : null);
  return (
    <Page title={t("Publish what you need", "আপনার চাহিদা প্রকাশ করুন")} lead={t("We read your circular into fields. You check them, then publish.", "বিজ্ঞপ্তি পড়ে ঘরে বসানো হয়েছে। দেখে প্রকাশ করুন।")}>
      <Box>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <label className="col-span-2"><span>Employer</span><input type="text" maxLength={80} value={f.employer ?? ""} onChange={(e) => up({ employer: e.target.value })} /><E k="employer" /></label>
          <label><span>District</span><select value={f.district ?? ""} onChange={(e) => up({ district: e.target.value })}><option value="">-</option>{DISTRICTS.map(([d]) => <option key={d}>{d}</option>)}</select><E k="district" /></label>
          <label><span>Vacancies</span><input type="number" min={1} max={500} value={f.vacancies ?? ""} onChange={(e) => up({ vacancies: e.target.value ? Number(e.target.value) : undefined })} /><E k="vacancies" /></label>
          <label className="col-span-2"><span>Salary range</span><input type="text" maxLength={60} value={f.salaryRange ?? ""} onChange={(e) => up({ salaryRange: e.target.value })} /><E k="salaryRange" /></label>
          <div className="col-span-2"><b className="text-[.95rem]">Skills</b><p>{f.skillIds?.map((x) => <button type="button" key={x} aria-label={`Remove ${x}`} className="mr-2 min-h-11 rounded border border-line px-2" onClick={() => up({ skillIds: f.skillIds!.filter((y) => y !== x) })}>{x} {skillName(x)} ×</button>)}</p><E k="skillIds" /></div>
        </div>
        <E k="feeAsked" />
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Btn disabled={live} onClick={() => { const e = checkPosting(f); setErrs(e); if (Object.keys(e).length) { if (e.feeAsked) log({ actor: "A4 Guard", action: "Reject circular", after: "asks a fee", why: "R6", recordIds: [target.id], human: "" }); return; } setDone(publish({ ...target, ...f, text } as Posting)); }}>{t("Publish JP-09", "JP-09 প্রকাশ করো")}</Btn>
          {live && <><Tag>Published</Tag><Btn q onClick={() => { unpublish(target.id); setDone(null); }}>{t("Undo", "ফেরত")}</Btn></>}
        </div>
      </Box>
      {done && <div aria-live="polite"><Box title="Demand moved"><ul>{done.changes.map((c) => <li key={c.id} className="text-lg"><b>{c.id} {skillName(c.id)}:</b> {c.before} to {c.after} (+{c.after - c.before})</li>)}</ul><p className="text-mute">Published {when(done.at)}</p><Go q href="/app/demand">Next: see the demand board</Go></Box></div>}
      <Box title="Circular text"><label><span>Paste another circular</span><textarea rows={4} maxLength={1200} value={text} onChange={(e) => setText(e.target.value)} /></label><Btn q className="mt-2" onClick={() => { const n = readPosting(text); setF(n); setErrs(checkPosting(n)); }}>Read into fields</Btn></Box>
      <Why>A circular needs employer, district, 1 to 500 vacancies, a skill and a salary range. One that asks applicants to pay is rejected (R6). Drafts count 0 (R5). Read by: Backup rules.</Why>
    </Page>
  );
}

export function Curriculum() {
  const id = useParam("programme"), s = useStore(), t = useT();
  const [pick, setPick] = useState<string | null>(null), [open, setOpen] = useState(false);
  const pr = PROGRAMMES.find((p) => p.id === (pick ?? id)) ?? PROGRAMMES[0], o = openingsNow(s.postings), c = coverage(pr, s.proposals, o);
  const mp = s.proposals.find((m) => m.programmeId === pr.id);
  return (
    <Page title={t("Does the programme teach what employers ask for?", "কলেজ কি চাকরির দক্ষতা শেখাচ্ছে?")}>
      <Box><label><span>Programme</span><select value={pr.id} onChange={(e) => { setPick(e.target.value); setOpen(false); }}>{PROGRAMMES.map((p) => <option key={p.id} value={p.id}>{p.id} {p.name}</option>)}</select></label>
        <Btn className="mt-3" onClick={() => { setOpen(true); log({ actor: "A2 Finder", action: "Analyse programme", after: `${c.pct}%`, why: "C3", recordIds: [pr.id] }); }}>{t("Analyse programme", "বিশ্লেষণ করো")}</Btn></Box>
      {open && <div aria-live="polite" className="space-y-5"><Box>
        <p className="text-3xl font-bold text-brand">{c.pct}% coverage</p><Bar v={c.pct} max={100} />
        <p className="mt-1">{c.pct}% = {c.have.toLocaleString("en-US")} of {c.all.toLocaleString("en-US")} openings</p>
        <p className="text-mute">Taught: {c.taught.map((x) => `${x} ${skillName(x)} ${o[x]}`).join(", ")}</p>
        <h2 className="mt-3">Missing, most openings first</h2>{c.missing.length ? <ol>{c.missing.map((m) => <li key={m.id}><b>{m.id} {skillName(m.id)}</b> {m.openings}</li>)}</ol> : <p>Every target skill is taught.</p>}
      </Box>{mp && <Go q href={`/admin?proposal=${mp.id}`}>Next: review module {mp.id}</Go>}</div>}
      <Why>Coverage = openings of target skills taught / openings of all target skills (C3). Openings are sample, assumption. Coverage changes only after a coordinator approves a module (R7).</Why>
    </Page>
  );
}

const ST: [OutcomeStatus, string][] = [["employed_in_field", "Employed in field"], ["employed_other", "Employed, other work"], ["studying", "Studying"], ["seeking", "Looking for work"], ["not_reached", "Not reached"]];
export function Outcomes() {
  const s = useStore(), t = useT(), p = placement(s.outcomes);
  const [g, setG] = useState("G-40"), [st, setSt] = useState<OutcomeStatus | "">(""), [done, setDone] = useState<ReturnType<typeof saveOutcome>>(null), [msg, setMsg] = useState("");
  const now = s.outcomes.find((o) => o.graduateId === g)!.status;
  return (
    <Page title={t("What happened after graduation", "পাস করার পর কী হলো")} lead="Cohort CH-2025: 40 graduates of PR-01, 6 months later (sample, assumption).">
      <Box><p className="text-3xl font-bold text-brand">{p.placementPct}% placement <span className="text-lg">({p.employed}/{p.base})</span></p><p className="text-lg">{p.fieldPct}% in field ({p.field}/{p.base})</p><p><b>{p.notReached} not reached</b>, {p.studying} still studying. Both are outside the sum.</p>
        {done && <p role="status" className="mt-2 rounded bg-[#f6e3bf] p-3 font-bold">Placement {done.a.placementPct}% ({done.a.employed}/{done.a.base}) to {done.b.placementPct}% ({done.b.employed}/{done.b.base}). In field {done.a.fieldPct}% to {done.b.fieldPct}%.</p>}</Box>
      <Box><div className="grid gap-3 sm:grid-cols-2"><label><span>Graduate</span><select value={g} onChange={(e) => { setG(e.target.value); setSt(""); }}>{OUTCOMES.map((o) => <option key={o.graduateId}>{o.graduateId}</option>)}</select></label>
        <label><span>Status after 6 months</span><select value={st || now} onChange={(e) => setSt(e.target.value as OutcomeStatus)}>{ST.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label></div>
        <div className="mt-3 flex flex-wrap gap-2"><Btn onClick={() => { const r = saveOutcome(g, st || now); setDone(r); setMsg(r ? "" : "Choose a new status first. Nothing changed."); }}>{t("Save outcome", "ফল সেভ করো")}</Btn>{done && <Btn q onClick={() => { saveOutcome(g, done.old); setDone(null); setSt(""); }}>{t("Undo", "ফেরত")}</Btn>}</div>
        {msg && <p role="alert" className="mt-2 font-bold text-brick">{msg}</p>}</Box>
      <Why>Placement = (employed in field + employed other) / (reached - studying) (R9). Leaving out people not reached can hide bad news, so their number is always shown.</Why>
      <Go q href="/audit">Next: see the audit log</Go>
    </Page>
  );
}

export function Admin() {
  const q = useParam("proposal"), s = useStore(), t = useT();
  const [pick, setPick] = useState<string | null>(null), [why, setWhy] = useState(""), [hours, setHours] = useState<number | null>(null), [msg, setMsg] = useState(""), [find, setFind] = useState("");
  const m = s.proposals.find((p) => p.id === (pick ?? q)) ?? s.proposals[0], pr = PROGRAMMES.find((p) => p.id === m.programmeId)!, o = openingsNow(s.postings);
  const c = coverage(pr, s.proposals, o), after = coverage(pr, s.proposals.map((p) => (p.id === m.id ? { ...p, status: "approved" as const } : p)), o), before = coverage(pr, s.proposals.map((p) => (p.id === m.id ? { ...p, status: "proposed" as const } : p)), o);
  const checks = aiChecks(), rate = Math.round((100 * checks.filter((x) => x.pass).length) / checks.length);
  const rowsFor = s.audit.filter((a) => a.recordIds.includes(m.id));
  const act = (st: "approved" | "rejected" | "proposed") => {
    if (st !== "approved" && !why.trim()) { setMsg("Write a short reason first."); return; }
    setMsg(decide(m.id, st, why.trim() || m.reason, hours ?? m.hours) ? (st === "approved" ? m.programmeId === "PR-01" ? "Approved. A notice is now on Nusrat's page." : "Approved." : "Saved in the audit log.") : "Already decided. Nothing changed."); setWhy("");
  };
  const all = [...SKILLS.map((x) => [x.id, x.nameEn]), ...ROLES.map((x) => [x.id, x.title]), ...PATHS.map((x) => [x.id, x.title]), ...PEOPLE.map((x) => [x.id, x.name]), ...s.postings.map((x) => [x.id, `${x.employer}, ${x.status}`]), ...PROGRAMMES.map((x) => [x.id, x.name]), ...s.proposals.map((x) => [x.id, `${skillName(x.skillId)}, ${x.status}`]), ...s.outcomes.map((x) => [x.graduateId, x.status]), ...NOTES.map((x) => [x.id, x.text])];
  const hit = find.trim() ? all.filter((r) => r.join(" ").toLowerCase().includes(find.trim().toLowerCase())).slice(0, 12) : [];
  return (
    <Page title={t("Approve changes to programmes", "কোর্সের পরিবর্তন অনুমোদন")}>
      {rate < 90 && <Box><p className="font-bold text-brick">AI needs review: {rate}% of checks pass.</p></Box>}
      <Box>
        <div className="flex flex-wrap gap-2">{s.proposals.map((p) => <button type="button" key={p.id} aria-pressed={p.id === m.id} className={"min-h-11 rounded border px-3 " + (p.id === m.id ? "border-brand bg-[#eef5f2] font-bold" : "border-line")} onClick={() => { setPick(p.id); setMsg(""); setHours(null); }}>{p.id}: {p.status}</button>)}</div>
        <h2 className="mt-3">{m.id}: add {m.skillId} {skillName(m.skillId)}, {m.hours} hours</h2><p>{pr.id} {pr.name}. {m.reason}</p>
        <p aria-live="polite" className="mt-2 text-2xl font-bold text-brand">{m.status === "approved" ? `Coverage ${before.pct}% to ${c.pct}%` : `Coverage now ${c.pct}%`} <span className="text-lg">({c.have.toLocaleString("en-US")} of {c.all.toLocaleString("en-US")})</span></p>
        {m.status !== "approved" && <p className="text-mute">If approved: {after.pct}% ({after.have.toLocaleString("en-US")} of {after.all.toLocaleString("en-US")})</p>}
        <div className="mt-3 flex flex-wrap items-center gap-2"><Btn onClick={() => act("approved")}>{t("Approve module", "মডিউল অনুমোদন")}</Btn>{m.status !== "rejected" && <Btn q onClick={() => act("rejected")}>Reject</Btn>}{m.status !== "proposed" && <Btn q onClick={() => act("proposed")}>Undo decision</Btn>}</div>
        {msg && <p role="status" className="mt-2 font-bold">{msg}</p>}
        <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_8rem]"><label><span>Reason (needed to reject, undo or override)</span><input type="text" maxLength={200} value={why} onChange={(e) => setWhy(e.target.value)} /></label><label><span>Hours</span><input type="number" min={1} max={200} value={hours ?? m.hours} onChange={(e) => setHours(Math.min(200, Math.max(1, Number(e.target.value))))} /></label></div>
        <p className="mt-2">{rowsFor.length} audit row{rowsFor.length === 1 ? "" : "s"} for {m.id}. <Link href="/audit" className="font-bold text-brand underline">Open audit</Link></p>
      </Box>
      <Box title="Rules that change ranking">{["R2", "R3", "R4"].map((r) => <label key={r} className="flex min-h-11 items-center gap-3"><input type="checkbox" className="size-5 shrink-0" checked={s.on[r]} onChange={(e) => { const v = e.target.checked; set((x) => ({ on: { ...x.on, [r]: v } })); log({ actor: "Admin (demo)", action: "Switch rule", before: `${r} ${v ? "off" : "on"}`, after: `${r} ${v ? "on" : "off"}`, why: "Admin choice", recordIds: [r], human: "changed" }); }} /><b className="font-normal">{r}: {RULES[r]}</b></label>)}</Box>
      <Box title="Find a record"><label><span>ID or word</span><input type="text" maxLength={60} value={find} onChange={(e) => setFind(e.target.value)} /></label>{find.trim() && (hit.length ? <ul className="mt-2">{hit.map((r) => <li key={r[0]}><b>{r[0]}</b> {r[1]}</li>)}</ul> : <p className="mt-2">Not sure. No record matches.</p>)}</Box>
      <Box title="AI checks"><p>{rate}% pass ({checks.filter((x) => x.pass).length} of {checks.length}). <Link href="/audit" className="font-bold text-brand underline">See each check</Link></p></Box>
    </Page>
  );
}

export function AuditPage() {
  const s = useStore(), [run, setRun] = useState<ReturnType<typeof aiChecks> | null>(null), [f, setF] = useState("");
  const rows = s.audit.filter((a) => JSON.stringify(a).toLowerCase().includes(f.toLowerCase())), routes = Object.entries(results.routes as Record<string, string>);
  return (
    <Page title="Audit: who did what, and why">
      <Box title="AI checks"><p>12 stored tests, 4 of them hard. Fixed rules only; live model answers are not graded here.</p><Btn className="mt-2" onClick={() => setRun(aiChecks())}>Run checks</Btn>
        {run && <div aria-live="polite"><p className="mt-3 text-2xl font-bold text-brand">{run.filter((x) => x.pass).length} of 12 pass ({Math.round((100 * run.filter((x) => x.pass).length) / 12)}%)</p><Scroll><table><thead><tr><th>Test</th><th>Expected</th><th>Actual</th><th>Result</th></tr></thead><tbody>{run.map((x) => <tr key={x.name}><td>{x.name} {x.hard && <Tag>hard</Tag>}</td><td>{x.expected}</td><td>{x.actual}</td><td><Tag bad={!x.pass}>{x.pass ? "Pass" : "Fail"}</Tag></td></tr>)}</tbody></table></Scroll></div>}</Box>
      <Box title="Log in this browser"><div className="flex flex-wrap items-end gap-2"><label className="grow"><span>Filter</span><input type="text" maxLength={60} value={f} onChange={(e) => setF(e.target.value)} /></label><Btn q onClick={() => download("kajsetu-audit.json", JSON.stringify(rows, null, 2))}>Export</Btn></div>
        {rows.length ? <Scroll><table className="min-w-[760px]"><thead><tr><th>When</th><th>Who</th><th>What</th><th>Before</th><th>After</th><th>Why</th><th>Layer, records</th><th>Human</th></tr></thead><tbody>{rows.map((a) => <tr key={a.id}><td>{a.id}<br />{when(a.at)}</td><td>{a.actor}</td><td>{a.action}</td><td>{a.before || "-"}</td><td>{a.after || "-"}</td><td>{a.why || "-"}</td><td>{a.layer}, {a.confidence}<br />{a.recordIds.join(", ")}</td><td>{a.human || "none"}</td></tr>)}</tbody></table></Scroll> : <p className="mt-2">No rows yet. Approve a module or map a gap, then come back.</p>}</Box>
      <Box title="Build test results">{results.checkedAt ? <><p>Checked {results.checkedAt} on {results.url}. {results.rules}</p><Scroll><table><tbody>{Object.entries(results.claims as Record<string, string>).map(([k, v]) => <tr key={k}><td>{k}</td><td>{v}</td></tr>)}{routes.map(([k, v]) => <tr key={k}><td>{k}</td><td>{v}</td></tr>)}</tbody></table></Scroll></> : <p>Public URL tests have not been recorded yet.</p>}</Box>
    </Page>
  );
}

const F: [string, string, string, string, (keyof State)[]][] = [
  ["F1", "Earn-first ladder", "/app/ladder?person=P-102", "Show my paths", ["on", "hidden", "saved"]],
  ["F2", "Coach reads plain Bangla", "/app/coach?sample=T-1", "Understand me", ["me", "useAi"]],
  ["F3", "Skills gap map", "/app/skills?person=P-101", "Map my gap", ["postings", "proposals"]],
  ["F4", "Employer requirement moves demand", "/app/employer?sample=JP-09", "Publish JP-09", ["postings"]],
  ["F5", "Demand board and AI impact", "/app/demand", "AI impact on SK06", ["postings"]],
  ["F6", "Curriculum analytics", "/app/curriculum?programme=PR-01", "Analyse programme", ["postings", "proposals"]],
  ["F7", "Alignment with approval", "/admin?proposal=MP-01", "Approve module", ["postings", "proposals", "audit"]],
  ["F8", "Graduate outcomes", "/app/outcomes?cohort=CH-2025", "Save outcome", ["outcomes"]],
  ["F9", "Research radar for Bangladesh", "/app/research?note=K3", "What can we do?", []],
  ["F10", "Fake-offer shield", "/app/shield?sample=T-2", "Check this offer", []],
];
export function Features() {
  const claims = results.claims as Record<string, string>;
  return (
    <Page title="Features you can try" lead="Each link loads the sample and puts its starting values back.">
      <ul className="divide-y divide-line">{F.map(([id, name, href, press, keys]) => <li key={id} className="flex flex-wrap items-center justify-between gap-2 py-3"><div><b>{id}. {name}</b><p className="text-mute">Press &ldquo;{press}&rdquo;. Status: {claims[id] ?? "Built, public test not recorded yet"}</p></div><Link href={href} onClick={() => restore(keys)} className={main}>Try it</Link></li>)}</ul>
    </Page>
  );
}

export function DemoEntry({ admin }: { admin?: boolean }) {
  const steps: [string, string][] = admin ? [["/app/curriculum?programme=PR-01", "Analyse PR-01: 41%"], ["/admin?proposal=MP-01", "Approve MP-01: 71%"], ["/app/employer?sample=JP-09", "Publish JP-09: +40"], ["/app/outcomes?cohort=CH-2025", "Save G-40: 70.0%"], ["/audit", "See every change"]] : [["/app/coach?sample=T-1", "Coach reads T-1"], ["/app/ladder?person=P-102", "Top path Tk 128,000"], ["/app/skills?person=P-101", "Skills match 40%"], ["/app/shield?sample=T-2", "Block fake offer T-2"], ["/app/research?note=K3", "3 actions from research"]];
  return (
    <Page title={admin ? "Demo: college and admin" : "Demo: job seeker"} lead="One click, no login. Sample data returns to its starting values.">
      <Link href={steps[0][0]} className={main} onClick={() => restore(["on", "hidden", "saved", "me", "postings", "proposals", "outcomes", "audit"])}>{admin ? "Start as coordinator" : "Start as job seeker"}</Link>
      <Box title="The journey"><ol className="list-decimal pl-5">{steps.map(([h, l]) => <li key={h}><Link href={h} className="inline-flex min-h-11 items-center text-brand underline">{l}</Link></li>)}</ol></Box>
    </Page>
  );
}
