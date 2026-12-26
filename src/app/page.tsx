"use client";
import { Box, Go, Page, Tag } from "@/components/ui";
import { PEOPLE } from "@/lib/data";
import { ladder, tk } from "@/lib/rules";
import { useT } from "@/lib/store";
import results from "@/lib/results.json";
export default function Home() {
  const t = useT(), top = ladder(PEOPLE[1]).ranked.slice(0, 3), c = Object.values(results.claims as Record<string, string>);
  return (
    <div className="mx-auto max-w-5xl px-4 py-6">
      <div className="grid items-start gap-6 md:grid-cols-2">
        <div><h1>{t("Earn first, keep learning.", "আগে আয়, তারপর আরও শেখা।")}</h1>
          <p className="my-4 max-w-prose text-lg">{t("SSC or degree, find paths that fit your time and money, the skills employers ask for, and a warning before you pay a fake offer. Free.", "এসএসসি হোক বা ডিগ্রি, আপনার সময় ও বাজেটে কোথা থেকে শুরু করবেন তা দেখুন, আর টাকা দেওয়ার আগে ভুয়া অফার ধরুন। বিনামূল্যে।")}</p>
          <Go href="/app/coach?sample=T-1">{t("Find my path", "আমার পথ খুঁজি")}</Go></div>
        <div><p className="mb-2 text-mute">{t("Example: Rakib (demo), SSC, Rangpur, 3 months, Tk 5,000", "উদাহরণ: রাকিব (ডেমো), এসএসসি, রংপুর, ৩ মাস, ৫,০০০ টাকা")}</p>
          <div className="ladder">{top.map((x) => <div key={x.id} className="rung"><b>{t(x.title, x.titleBn)}</b> <Tag>{x.id}</Tag><p className="text-xl font-bold text-brand">{tk(x.net)}</p></div>)}</div>
          <p className="text-sm text-mute">{t("First-year net. Sample, assumption. Pay is not guaranteed.", "প্রথম বছরের নিট আয়। নমুনা, অনুমান। আয় নিশ্চিত নয়।")}</p></div>
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        <Box title={t("How it works", "যেভাবে কাজ করে")}><ol className="list-decimal pl-5"><li>{t("Say it in your own words.", "নিজের ভাষায় বলুন।")}</li><li>{t("See 3 paths with the sums.", "হিসাবসহ ৩টি পথ দেখুন।")}</li><li>{t("Check any offer before you pay.", "টাকা দেওয়ার আগে অফার যাচাই করুন।")}</li></ol></Box>
        <Box title={t("Our own test results", "আমাদের পরীক্ষার ফল")}><p>{c.length ? `${c.filter((x) => x.startsWith("Pass")).length} of 10 features passed on the public site.` : "Public tests are not recorded yet."} See <a href="/audit">the audit page</a>.</p></Box>
        <Box title={t("For colleges", "কলেজের জন্য")}><p>US$600 a year (projection): programme coverage, module approval and graduate outcomes. Free for job seekers. <a href="/app/curriculum?programme=PR-01">See a sample college</a>.</p></Box>
      </div>
    </div>
  );
}
