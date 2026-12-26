"use client";
import { useSyncExternalStore } from "react";
import { OUTCOMES, PEOPLE, POSTINGS, PROGRAMMES, PROPOSALS } from "./data";
import type { Outcome, OutcomeStatus, Person, Posting, Proposal } from "./data";
import { checkPosting, coverage, openingsNow, placement } from "./rules";

export type Audit = { id: string; at: string; actor: string; action: string; before: string; after: string; why: string; layer: string; recordIds: string[]; confidence: string; human: string };
export type State = { lang: "en" | "bn"; useAi: boolean; memory: boolean; me: Person; postings: Posting[]; proposals: Proposal[]; outcomes: Outcome[]; audit: Audit[]; on: Record<string, boolean>; saved: string[]; hidden: string[] };
const me0: Person = { ...PEOPLE[1], id: "ME", name: "Me" };
export const seed = (): State => ({ lang: "en", useAi: false, memory: true, me: me0, postings: POSTINGS, proposals: PROPOSALS, outcomes: OUTCOMES, audit: [], on: { R2: true, R3: true, R4: true }, saved: [], hidden: [] });
const KEY = "kajsetu-v1";
const server = seed();
let state: State | null = null;
const subs = new Set<() => void>();
function get(): State {
  if (!state) { try { state = { ...seed(), ...JSON.parse(localStorage.getItem(KEY) ?? "{}") }; } catch { state = seed(); } }
  return state!;
}
export function set(f: (s: State) => Partial<State>) {
  const s = get(); state = { ...s, ...f(s) };
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage full or blocked: keep in memory */ }
  subs.forEach((x) => x());
}
const sub = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };
export const useStore = () => useSyncExternalStore(sub, get, () => server);
export const useT = () => { const { lang } = useStore(); return (en: string, bn: string) => (lang === "bn" ? bn : en); };
const none = () => () => {};
export const useParam = (k: string) => useSyncExternalStore(none, () => new URLSearchParams(location.search).get(k), () => null);

const row = (s: State, a: Partial<Audit> & { actor: string; action: string }): Audit[] => [{ id: "A-" + String(s.audit.length + 1).padStart(3, "0"), at: new Date().toISOString(), before: "", after: "", why: "", layer: "Rules", recordIds: [], confidence: "high", human: "", ...a }, ...s.audit];
export const log = (a: Partial<Audit> & { actor: string; action: string }) => set((s) => ({ audit: row(s, a) }));

const covText = (s: State, id: string) => { const pr = PROGRAMMES.find((p) => p.id === id)!; const c = coverage(pr, s.proposals, openingsNow(s.postings)); return `${c.pct}% (${c.have.toLocaleString("en-US")} of ${c.all.toLocaleString("en-US")})`; };
export function decide(id: string, status: Proposal["status"], why: string, hours?: number) {
  const s = get(), m = s.proposals.find((p) => p.id === id);
  if (!m || m.status === status) return false; // E8: a second press changes nothing
  const next = { ...s, proposals: s.proposals.map((p) => (p.id === id ? { ...p, status, hours: hours ?? p.hours } : p)) };
  set(() => ({ proposals: next.proposals, audit: row(s, { actor: "Coordinator (demo)", action: status === "approved" ? "Approve module" : status === "rejected" ? "Reject module" : "Undo module decision", before: "coverage " + covText(s, m.programmeId), after: "coverage " + covText(next, m.programmeId), why, recordIds: [id, m.programmeId, m.skillId], human: status }) }));
  return true;
}
export function publish(p: Posting) {
  const s = get(), old = s.postings.find((x) => x.id === p.id);
  if (Object.keys(checkPosting(p)).length || old?.status === "published") return null;
  const at = new Date().toISOString(), a = openingsNow(s.postings);
  const postings = [...s.postings.filter((x) => x.id !== p.id), { ...p, status: "published" as const, at }];
  const b = openingsNow(postings), changes = p.skillIds.map((id) => ({ id, before: a[id], after: b[id] }));
  set(() => ({ postings, audit: row(s, { actor: "Employer (demo)", action: "Publish circular", before: changes.map((c) => c.id + " " + c.before).join(", "), after: changes.map((c) => c.id + " " + c.after).join(", "), why: "Employer checked the fields (R5, R6)", recordIds: [p.id, ...p.skillIds], human: "published" }) }));
  return { changes, at };
}
export function unpublish(id: string) {
  set((s) => ({ postings: s.postings.map((p) => (p.id === id ? { ...p, status: "draft" } : p)), audit: row(s, { actor: "Employer (demo)", action: "Undo publish", why: "Employer pressed Undo", recordIds: [id], human: "draft" }) }));
}
export function saveOutcome(g: string, status: OutcomeStatus) {
  const s = get(), old = s.outcomes.find((o) => o.graduateId === g);
  if (!old || old.status === status) return null;
  const outcomes = s.outcomes.map((o) => (o.graduateId === g ? { ...o, status } : o));
  const a = placement(s.outcomes), b = placement(outcomes);
  set(() => ({ outcomes, audit: row(s, { actor: "Coordinator (demo)", action: "Save outcome", before: `${g} ${old.status}, placement ${a.placementPct}%`, after: `${g} ${status}, placement ${b.placementPct}%`, why: "Coordinator confirmed with the graduate (R9)", recordIds: [g, "CH-2025"], human: "saved" }) }));
  return { a, b, old: old.status };
}
export function restore(keys: (keyof State)[]) { const d = seed(); set(() => Object.fromEntries(keys.map((k) => [k, d[k]])) as Partial<State>); }
export function wipe() { state = seed(); try { localStorage.removeItem(KEY); } catch { /* nothing stored */ } subs.forEach((x) => x()); }
export const exportMe = () => { const s = get(); return JSON.stringify({ profile: s.me, saved: s.saved, hidden: s.hidden, language: s.lang, liveAi: s.useAi }, null, 2); };
export function download(name: string, text: string) { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: "application/json" })); a.download = name; a.click(); URL.revokeObjectURL(a.href); }
