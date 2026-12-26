import Link from "next/link";
import type { ReactNode, ButtonHTMLAttributes } from "react";
const base = "inline-flex min-h-11 items-center justify-center rounded-md px-5 py-2 font-bold no-underline ";
export const main = base + "bg-brand text-white hover:bg-[#0a4236] disabled:opacity-60";
export const quiet = base + "border border-brand bg-white text-brand hover:bg-[#eef5f2] disabled:opacity-60";
export const Btn = ({ q, className = "", ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { q?: boolean }) => <button type="button" className={(q ? quiet : main) + " " + className} {...p} />;
export const Go = ({ href, q, children }: { href: string; q?: boolean; children: ReactNode }) => <Link href={href} className={q ? quiet : main}>{children}</Link>;
export const Page = ({ title, lead, children }: { title: string; lead?: string; children: ReactNode }) => (
  <div className="mx-auto max-w-5xl px-4 py-5 sm:py-8"><h1>{title}</h1>{lead && <p className="mt-2 max-w-prose text-mute">{lead}</p>}<div className="mt-4 space-y-5">{children}</div></div>
);
export const Box = ({ title, children }: { title?: string; children: ReactNode }) => <section className="rounded-md border border-line bg-white p-4">{title && <h2>{title}</h2>}{children}</section>;
export const Tag = ({ children, bad }: { children: ReactNode; bad?: boolean }) => <span className={"inline-block rounded px-2 text-sm font-bold " + (bad ? "bg-brick text-white" : "bg-[#f6e3bf] text-ink")}>{children}</span>;
export const Why = ({ children }: { children: ReactNode }) => <details><summary>Why this?</summary><div className="pb-2 text-mute">{children}</div></details>;
export const Bar = ({ v, max }: { v: number; max: number }) => <span aria-hidden className="block h-3 rounded-sm bg-[#efe8d8]"><span className="block h-3 rounded-sm bg-gold" style={{ width: Math.min(100, (100 * v) / max) + "%" }} /></span>;
export const Scroll = ({ children }: { children: ReactNode }) => <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Table">{children}</div>;
