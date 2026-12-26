"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { DISTRICTS, EDU, EDU_LABEL, NEXT_BN, NOTES, PEOPLE, ROLES, T1, T2 } from "@/lib/data";
import type { Edu, Person } from "@/lib/data";
import { checkOffer, findNotes, guard, ladder, match, openingsNow, readText, skillName, tk } from "@/lib/rules";
import type { Fields, Guard } from "@/lib/rules";
import { download, exportMe, log, set, useParam, useStore, useT, wipe } from "@/lib/store";
import { Bar, Box, Btn, Go, Page, Tag, Why } from "./ui";

type Prof = { education: Edu | null; district: string | null; earnWithinMonths: number | null; budgetTk: number | null };
export function ProfileFields({ v, on }: { v: Prof; on: (p: Partial<Prof>) => void }) {
  const t = useT(), n = (s: string) => (s === "" ? null : Math.max(0, Number(s)));
  const need = (x: unknown) => (x === null ? <em className="not-italic text-sm font-bold text-brick">{t("Please add this", "এটি দিন")}</em> : null);
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <label><span>{t("Study level", "পড়াশোনা")}</span><select value={v.education ?? ""} onChange={(e) => on({ education: (e.target.value || null) as Edu | null })}><option value="">-</option>{EDU.map((e) => <option key={e} value={e}>{EDU_LABEL[e]}</option>)}</select>{need(v.education)}</label>
      <label><span>{t("District", "জেলা")}</span><select value={v.district ?? ""} onChange={(e) => on({ district: e.target.value || null })}><option value="">-</option>{DISTRICTS.map(([en, bn]) => <option key={en} value={en}>{t(en, bn)}</option>)}</select>{need(v.district)}</label>
      <label><span>{t("Earn within (months)", "আয় দরকার (মাস)")}</span><input type="number" min={0} max={60} step="0.5" value={v.earnWithinMonths ?? ""} onChange={(e) => on({ earnWithinMonths: n(e.target.value) })} />{need(v.earnWithinMonths)}</label>
      <label><span>{t("Budget (Tk)", "বাজেট (টাকা)")}</span><input type="number" min={0} max={10000000} value={v.budgetTk ?? ""} onChange={(e) => on({ budgetTk: n(e.target.value) })} />{need(v.budgetTk)}</label>
    </div>
  );
}

export function Ladder() {
  const id = useParam("person"), s = useStore(), edu = useParam("edu"), d = useParam("d"), m = Number(useParam("m")), b = Number(useParam("b"));
  const typed = EDU.includes(edu as Edu) && m >= 0 && m <= 60 && b >= 0 && b <= 10000000 ? { ...s.me, education: edu as Edu, district: DISTRICTS.some(([x]) => x === d) ? d! : s.me.district, earnWithinMonths: m, budgetTk: b } : null;
  const who = typed ?? PEOPLE.find((p) => p.id === id) ?? s.me;
  return <LadderFor key={who.id + (id ? "" : JSON.stringify(s.me))} who={who} />;
}
function LadderFor({ who }: { who: Person }) {
  const s = useStore(), t = useT();
  const [p, setP] = useState<Prof>(who), [open, setOpen] = useState(false);
  const ok = p.education !== null && p.earnWithinMonths !== null && p.budgetTk !== null;
  const r = ladder({ education: p.education ?? "class8", earnWithinMonths: p.earnWithinMonths ?? 0, budgetTk: p.budgetTk ?? 0, age: who.age }, s.on, s.hidden);
  return (
    <Page title={t("Your ladder to a first income", "প্রথম আয়ের মই")} lead={t(`Paths that fit the time and money of ${who.name}, ${who.id}.`, `${who.name}: সময় ও টাকায় যে পথগুলো মেলে।`)}>
      <Box><ProfileFields v={p} on={(x) => setP({ ...p, ...x })} />
        <div className="mt-3"><Btn disabled={!ok} onClick={() => { setOpen(true); log({ actor: "A2 Finder, A3 Coach", action: "Rank paths", after: r.ranked.slice(0, 3).map((x) => `${x.id} ${tk(x.net)}`).join(", ") || r.message, why: "R2, R3, C2", recordIds: r.ranked.slice(0, 3).map((x) => x.id) }); }}>{t("Show my paths", "আমার পথ দেখাও")}</Btn></div></Box>
      {open && <div aria-live="polite" className="space-y-5">
        {r.message && <Box><p className="font-bold">{r.message}</p></Box>}
        {r.ranked.length > 0 && <div className="ladder">{r.ranked.slice(0, 3).map((x, i) => (
          <article key={x.id} className="rung">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4"><h2>{i + 1}. {t(x.title, x.titleBn)} <Tag>{x.id}</Tag></h2><strong className="text-xl text-brand">{tk(x.net)}</strong></div>
            <p className="text-mute">{t("First-year net", "প্রথম বছরের নিট আয়")}: {x.sum}</p>
            <p><b>{t("Next step", "পরের কাজ")}:</b> {t(x.nextStep, NEXT_BN[x.id])}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <Btn q onClick={() => { const had = s.saved.includes(x.id); set((q) => ({ saved: had ? q.saved.filter((i2) => i2 !== x.id) : [...q.saved, x.id] })); log({ actor: "Job seeker", action: had ? "Undo saved path" : "Save path", after: x.id, why: "Person's own choice", recordIds: [x.id], human: had ? "removed" : "saved" }); }}>{s.saved.includes(x.id) ? t("Saved. Undo", "সেভ হয়েছে। ফেরত") : t("Save", "সেভ")}</Btn>
              <Btn q onClick={() => set((q) => ({ hidden: q.hidden.includes(x.id) ? q.hidden.filter((h) => h !== x.id) : [...q.hidden, x.id] }))}>{s.hidden.includes(x.id) ? t("Unhide", "আবার দেখাও") : t("Rank last", "শেষে রাখো")}</Btn>
            </div>
          </article>))}</div>}
        {r.excluded.length > 0 && <Box title={t(`${r.excluded.length} paths do not fit`, `${r.excluded.length}টি পথ মেলেনি`)}><ul className="space-y-1">{r.excluded.map((x) => <li key={x.path.id}><b>{x.path.id} {t(x.path.title, x.path.titleBn)}:</b> {t(x.reason, x.reasonBn ?? x.reason)} ({x.rule})</li>)}</ul></Box>}
        <Why>Sum: monthly pay x (12 - training months) - cost. Highest first. Pay and cost are sample, assumption, and pay is not guaranteed. Name, gender and district never change this order (R3).{r.ranked.length > 3 && ` Also fits: ${r.ranked.slice(3).map((x) => `${x.id} ${tk(x.net)}`).join(", ")}.`}</Why>
        <Go q href="/app/shield?sample=T-2">{t("Next: check a job offer before you pay", "এরপর: টাকা দেওয়ার আগে অফার যাচাই")}</Go>
      </div>}
    </Page>
  );
}

export function Coach() {
  const s = useStore(), t = useT();
  const [text, setText] = useState(T1), [f, setF] = useState<Fields | null>(null), [g, setG] = useState<Guard | null>(null), [layer, setLayer] = useState(""), [why, setWhy] = useState(""), [busy, setBusy] = useState(false), [err, setErr] = useState("");
  async function go() {
    if (!text.trim()) { setErr(t("Write a few words first", "আগে কিছু লিখুন")); return; }
    setErr(""); setBusy(true); setF(null); setWhy("");
    const gd = guard(text, "ME"); setG(gd);
    if (gd.decision === "block") { log({ actor: "A4 Guard", action: "Block text", after: gd.message, why: gd.phrases.join(", "), recordIds: gd.ruleIds }); setBusy(false); return; }
    let out = readText(text), l = "Backup rules";
    if (s.useAi) try {
      const r = await fetch("/api/ai", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text, consent: true }), signal: AbortSignal.timeout(10000) }), j = await r.json();
      if (j.fields) { out = j.fields; l = j.layer; } else setWhy(j.why);
    } catch { setWhy(t("No connection to live AI, so our fixed rules read your words.", "লাইভ এআই পাওয়া যায়নি, তাই নির্ধারিত নিয়মে পড়া হয়েছে।")); }
    setF(out); setLayer(l); setBusy(false);
    log({ actor: "A1 Reader", action: "Read words into fields", after: `${out.education}, ${out.district}, ${out.earnWithinMonths} months, Tk ${out.budgetTk}`, why: "Person asked", layer: l, confidence: out.missing.length ? "medium" : "high" });
  }
  return (
    <Page title={t("Tell the coach in your own words", "নিজের ভাষায় কোচকে বলুন")} lead={t("Write your study level, district, time and money. Bangla or English.", "পড়াশোনা, জেলা, সময় আর হাতে কত টাকা আছে লিখুন।")}>
      <Box>
        <label><span>{t("Your words", "আপনার কথা")} (T-1)</span><textarea rows={3} maxLength={1200} value={text} onChange={(e) => setText(e.target.value)} /></label>
        {err && <p role="alert" className="font-bold text-brick">{err}</p>}
        <Btn className="mt-3" disabled={busy} onClick={go}>{busy ? t("Reading...", "পড়ছি...") : t("Understand me", "আমার কথা বোঝো")}</Btn>
        <label className="mt-2 flex min-h-11 items-center gap-3"><input type="checkbox" className="size-5 shrink-0" checked={s.useAi} onChange={(e) => { const useAi = e.target.checked; set(() => ({ useAi })); }} /><b className="font-normal">{t("I agree to send this text to Google Gemini to read it. Off means backup rules only.", "লেখাটি পড়ার জন্য Google Gemini-তে পাঠাতে রাজি। বন্ধ থাকলে শুধু নির্ধারিত নিয়ম।")}</b></label>
      </Box>
      {g?.decision === "block" && <Box title={t("The coach stopped here", "কোচ এখানে থেমেছে")}><p>{g.message} ({g.ruleIds.join(", ")})</p><Go q href="/app/ladder">{t("Show my own profile", "আমার প্রোফাইল")}</Go></Box>}
      {f && <div aria-live="polite"><Box title={f.missing.length ? t("One thing is missing", "একটি তথ্য বাকি") : t("Did we understand you?", "ঠিক বুঝেছি?")}>
        <p className="mb-2"><Tag>{layer}</Tag> {why}</p>
        <ProfileFields v={f} on={(x) => setF({ ...f, ...x })} />
        <div className="mt-3">{![f.education, f.district, f.earnWithinMonths, f.budgetTk].includes(null) && <Go q href={`/app/ladder?edu=${f.education}&d=${f.district}&m=${f.earnWithinMonths}&b=${f.budgetTk}`}>{t("Next: open my ladder", "এরপর: আমার মই")}</Go>} <Btn q disabled={[f.education, f.district, f.earnWithinMonths, f.budgetTk].includes(null)} onClick={() => { if (s.memory) set((q) => ({ me: { ...q.me, education: f.education!, district: f.district!, earnWithinMonths: f.earnWithinMonths!, budgetTk: f.budgetTk! } })); log({ actor: "Job seeker", action: "Confirm fields", after: `${f.education}, ${f.district}`, why: "Person checked the fields", human: "confirmed" }); setWhy(s.memory ? t("Saved to this browser.", "এই ব্রাউজারে সেভ হয়েছে।") : t("Memory is off, so nothing was saved.", "মেমোরি বন্ধ, কিছু সেভ হয়নি।")); }}>{t("Save to this browser", "এই ব্রাউজারে সেভ করো")}</Btn></div>
        <Why>Steps run: A4 Guard {g?.decision}, A1 Reader done. The rules convert Bangla digits, হাজার and মাস. Nothing is saved until you press Save.</Why>
      </Box></div>}
      <Box title={t("What this browser remembers", "এই ব্রাউজার যা মনে রাখে")}>
        <p>{EDU_LABEL[s.me.education]}, {s.me.district}, {s.me.earnWithinMonths} months, {tk(s.me.budgetTk)}. Saved: {s.saved.join(", ") || "none"}. Ranked last: {s.hidden.join(", ") || "none"}.</p>
        <div className="mt-2 flex flex-wrap gap-2"><Btn q onClick={() => set((q) => ({ memory: !q.memory }))}>Memory: {s.memory ? "on" : "off"}</Btn><Btn q onClick={() => download("kajsetu-my-data.json", exportMe())}>{t("Export my data", "ডাটা নামাও")}</Btn><Btn q onClick={() => { if (confirm(t("Delete all KajSetu data in this browser?", "এই ব্রাউজারের সব ডাটা মুছবেন?"))) wipe(); }}>{t("Delete my data", "ডাটা মুছো")}</Btn></div>
      </Box>
    </Page>
  );
}

export function Skills() {
  const id = useParam("person"), s = useStore(), t = useT();
  const who = PEOPLE.find((p) => p.id === (id ?? "P-101")) ?? PEOPLE[0];
  const [role, setRole] = useState("RL-02"), [open, setOpen] = useState(false);
  const m = match(who, role, openingsNow(s.postings))!;
  const ok = who.id === "P-101" ? s.proposals.filter((p) => p.programmeId === "PR-01" && p.status === "approved") : [];
  return (
    <Page title={t("See the gap between you and the job", "চাকরি আর আপনার দক্ষতার ফারাক")} lead={`${who.name}, ${who.id}, ${who.district}, ${EDU_LABEL[who.education]}.`}>
      {ok.map((p) => <Box key={p.id}><p><Tag>New at your college</Tag> {skillName(p.skillId)} is now approved for your programme: {p.hours} hours ({p.id}).</p></Box>)}
      <Box><label><span>{t("Job you want", "যে কাজ চান")}</span><select value={role} onChange={(e) => { setRole(e.target.value); setOpen(false); }}>{ROLES.map((r) => <option key={r.id} value={r.id}>{r.id} {r.title}</option>)}</select></label>
        <Btn className="mt-3" onClick={() => { setOpen(true); log({ actor: "A2 Finder", action: "Map skills gap", after: `${m.pct}% match`, why: "R1, C1", recordIds: [who.id, role] }); }}>{t("Map my gap", "আমার ঘাটতি দেখাও")}</Btn></Box>
      {open && <div aria-live="polite" className="space-y-5"><Box>
        <p className="text-3xl font-bold text-brand">{m.pct}% match</p><Bar v={m.pct} max={100} />
        <p className="mt-2 text-mute">100 x {m.held} of {m.total} skill points held</p>
        <h2 className="mt-3">{t("You have", "আপনার আছে")}</h2><ul>{m.has.map((x) => <li key={x.skillId}>{x.skillId} {skillName(x.skillId)} {who.skills.find((k) => k.skillId === x.skillId)?.evidence === "self" && <Tag>not verified</Tag>}</li>)}</ul>
        <h2 className="mt-3">{t("Learn next, most openings first", "এরপর শিখুন")}</h2>
        <ol>{m.missing.map((x) => <li key={x.skillId}><b>{x.skillId} {skillName(x.skillId)}</b>: {x.openings} openings. {x.after}% after {x.skillId === "SK01" ? "Excel" : skillName(x.skillId)}</li>)}</ol>
      </Box><Why>Each skill has a weight for this job. Match is weights held over weights required (C1). Openings are sample, assumption, plus published circulars.</Why><Go q href="/app/curriculum?programme=PR-01">{t("Next: does my college teach this?", "এরপর: কলেজে কি শেখায়?")}</Go></div>}
    </Page>
  );
}

export function Shield() {
  const t = useT();
  const [text, setText] = useState(T2), [r, setR] = useState<(ReturnType<typeof checkOffer> & { text: string }) | null>(null);
  const cut = r?.amountText ? r.text.indexOf(r.amountText) : -1;
  return (
    <Page title={t("Check an offer before you pay", "টাকা দেওয়ার আগে অফার যাচাই")} lead={t("Paste the message you received.", "যে মেসেজ পেয়েছেন তা এখানে দিন।")}>
      <Box><label><span>{t("Offer message", "অফারের মেসেজ")} (T-2)</span><textarea rows={3} maxLength={1200} value={text} onChange={(e) => setText(e.target.value)} /></label>
        <Btn className="mt-3" disabled={!text.trim()} onClick={() => { const c = checkOffer(text); setR({ ...c, text }); log({ actor: "A4 Guard", action: "Check offer", after: c.verdict, why: c.flags.map((f) => f.label).join(", ") || "no sign", recordIds: ["R8", ...(c.overseas ? ["K7"] : [])] }); }}>{t("Check this offer", "অফারটি যাচাই করো")}</Btn></Box>
      {r && <section aria-live="assertive" className={"rounded-md border-2 bg-white p-4 " + (r.flags.length ? "border-brick" : "border-brand")}>
        <p className={"text-3xl font-bold " + (r.flags.length ? "text-brick" : "text-brand")}>{r.verdict}{r.verdict === "Do not pay" && t("", " (টাকা দেবেন না)")}</p>
        {r.flags.length > 0 ? <><p className="mt-1 font-bold">{r.flags.length} warning sign{r.flags.length > 1 ? "s" : ""}</p><ol className="list-decimal pl-5">{r.flags.map((f) => <li key={f.id}>{f.label}: &ldquo;{f.phrase}&rdquo;</li>)}</ol></> : <p>Our rules found no sign, but they can miss some. Never pay for a job promise (K7).</p>}
        {r.amount && <p className="mt-2">Money asked: <mark className="rounded bg-gold px-2 font-bold">{r.amount}</mark></p>}
        {cut >= 0 && <p className="mt-2 text-mute">{r.text.slice(0, cut)}<mark className="bg-gold text-ink">{r.amountText}</mark>{r.text.slice(cut + r.amountText.length)}</p>}
        {r.overseas && <p className="mt-2"><b>Verify with BMET</b>: check the agency licence before paying anyone (K7).</p>}
        <p className="mt-2">Layer: Backup rules. Rule R8. <Link href="/app/ladder" className="font-bold text-brand underline">{t("Next: see safer paths", "এরপর: নিরাপদ পথ")}</Link></p>
      </section>}
    </Page>
  );
}

type Live = { items: { title: string; doi: string; date: string }[]; rate: { value: number; year: string } | null };
export function Research() {
  const id = useParam("note"), t = useT();
  const [pick, setPick] = useState<string | null>(null), [open, setOpen] = useState(false), [q, setQ] = useState(""), [live, setLive] = useState<Live | null | "fail">(null);
  useEffect(() => { fetch("/api/research").then((r) => (r.ok ? r.json() : Promise.reject())).then((j: Live) => setLive(j.items.length || j.rate ? j : "fail")).catch(() => setLive("fail")); }, []);
  const k = NOTES.find((x) => x.id === (pick ?? id)) ?? NOTES[2], found = q.trim() ? findNotes(q) : NOTES;
  return (
    <Page title={t("What new research means for Bangladesh", "নতুন গবেষণা বাংলাদেশের জন্য কী বলে")}>
      <Box><p className="text-xl font-bold">&ldquo;{k.text.replace(/\.$/, "")}&rdquo; <Tag>{k.id}</Tag></p>
        <p>Source: {k.url ? <a href={k.url} target="_blank" rel="noreferrer">{k.source}, open the source</a> : k.source}. Last checked {k.date}.</p>
        <Btn className="mt-3" onClick={() => setOpen(true)}>{t("What can we do?", "আমরা কী করতে পারি?")}</Btn>
        {open && <ul aria-live="polite" className="mt-3 list-disc pl-5">{k.actions.map((a) => <li key={a}>{a}</li>)}</ul>}</Box>
      <Box title={t("Stored notes", "জমা নোট")}><label><span>{t("Search notes", "নোট খুঁজুন")}</span><input type="text" maxLength={100} value={q} onChange={(e) => setQ(e.target.value)} /></label>
        {found.length ? <ul className="mt-2">{found.map((x) => <li key={x.id}><button type="button" className="min-h-11 text-left text-brand underline" onClick={() => { setPick(x.id); setOpen(false); scrollTo({ top: 0 }); }}>{x.id}: {x.text}</button></li>)}</ul> : <p className="mt-2 font-bold">Not sure. No record matches. Please ask a teacher or your union digital centre.</p>}</Box>
      <Box title={t("New titles, not reviewed", "নতুন শিরোনাম, যাচাই হয়নি")}>
        {live === null ? <p>Checking for new titles...</p> : live === "fail" ? <p>New titles are not available now. Stored notes: Last checked 26 Dec 2026.</p> : <><ul className="space-y-2">{live.items.map((i) => <li key={i.doi}><Tag>Not reviewed</Tag> {i.title}. {i.date}. DOI {i.doi}</li>)}</ul>{live.rate && <p className="mt-2">Youth unemployment, World Bank API: {live.rate.value}% ({live.rate.year}).</p>}<p className="text-mute">These never change your ranking.</p></>}
      </Box>
    </Page>
  );
}
