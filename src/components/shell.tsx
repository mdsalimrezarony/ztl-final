"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { set, useStore, useT } from "@/lib/store";
const NAV: [string, string, string][] = [["/", "Home", "হোম"], ["/app/coach", "Coach", "কোচ"], ["/app/demand", "Demand", "চাহিদা"], ["/app/curriculum", "Colleges", "কলেজ"], ["/app/employer", "Employers", "নিয়োগদাতা"], ["/app/research", "Research", "গবেষণা"]];
const MORE: [string, string][] = [["/app", "Start"], ["/app/ladder", "Earn-first ladder"], ["/app/skills", "Skills gap"], ["/app/shield", "Fake-offer check"], ["/app/outcomes", "Graduate outcomes"], ["/features", "Features"], ["/demo-user", "Demo: job seeker"], ["/demo-admin", "Demo: admin"], ["/admin", "Admin"], ["/data", "Data"], ["/security", "Security"], ["/architecture", "Architecture"], ["/presentation", "Presentation"], ["/pitchdeck", "Pitch deck"], ["/audit", "Audit"], ["/launch", "Launch"], ["/docs", "Docs"], ["/prompt", "Prompt"]];
export function Shell({ children }: { children: React.ReactNode }) {
  const { lang } = useStore(), t = useT(), path = usePathname();
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const c = "inline-flex min-h-11 items-center px-2 font-bold ";
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-1 px-3 py-1">
          <Link href="/" className="mr-auto inline-flex min-h-11 items-center gap-2 text-xl font-bold text-brand"><svg width="22" height="26" viewBox="0 0 22 26" aria-hidden><path d="M4 1v24M18 1v24M4 7h14M4 13h14M4 19h14" stroke="#E9A23B" strokeWidth="3" /></svg>KajSetu</Link>
          <button type="button" className={c + "order-2 text-brand sm:order-4"} onClick={() => set((s) => ({ lang: s.lang === "en" ? "bn" : "en" }))}>{lang === "en" ? "বাংলা" : "English"}</button>
          <nav aria-label="Main" className="order-3 flex w-full items-center overflow-x-auto text-[15px] sm:w-auto sm:overflow-visible">
            {NAV.map(([h, en, bn]) => <Link key={h} href={h} prefetch={false} aria-current={path === h ? "page" : undefined} className={c + (path === h ? "text-brand underline decoration-gold decoration-4 underline-offset-8" : "text-ink")}>{t(en, bn)}</Link>)}
            <a href="#more" className={c}>{t("More", "আরও")}</a>
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer id="more" className="mt-8 border-t border-line bg-white"><div className="mx-auto max-w-5xl px-4 py-5">
        <p className="font-bold">{t("All pages", "সব পাতা")}</p>
        <div className="grid grid-cols-2 sm:grid-cols-4">{[...NAV.map(([h, e]) => [h, e]), ...MORE].map(([h, e]) => <Link key={h} href={h} prefetch={false} className="inline-flex min-h-11 items-center text-brand underline">{e}</Link>)}</div>
        <p className="mt-3 text-sm text-mute">Sample, assumption: people, employers, pay, cost and openings are fictional demo data. No job is guaranteed.</p>
      </div></footer>
    </>
  );
}
