"use client";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Btn } from "./ui";
export function Deck({ title, slides }: { title: string; slides: { h: string; b: ReactNode }[] }) {
  const [i, setI] = useState(0), n = slides.length;
  useEffect(() => { const f = (e: KeyboardEvent) => { if (e.key === "ArrowRight") setI((x) => Math.min(n - 1, x + 1)); if (e.key === "ArrowLeft") setI((x) => Math.max(0, x - 1)); }; addEventListener("keydown", f); return () => removeEventListener("keydown", f); }, [n]);
  return (
    <div className="mx-auto max-w-5xl px-4 py-5"><h1 className="!text-xl">{title}</h1>
      <section aria-live="polite" className="mt-3 min-h-[400px] rounded-md border border-line border-t-8 border-t-gold bg-white p-5 sm:p-10"><h2 className="!text-3xl">{slides[i].h}</h2><div className="mt-4 space-y-3 text-lg">{slides[i].b}</div></section>
      <div className="mt-3 flex items-center gap-3"><Btn q disabled={i === 0} onClick={() => setI(i - 1)}>Back</Btn><Btn disabled={i === n - 1} onClick={() => setI(i + 1)}>Next</Btn><span>{i + 1} of {n}. Arrow keys work.</span></div></div>
  );
}
