import { Box, Go, Page, Scroll } from "@/components/ui";
export const metadata = { title: "Launch | KajSetu" };
const ch = [["Class representatives", "Demo", "25", "Tk 0"], ["Facebook job groups", "Gap post", "20", "Tk 0"], ["Training centres", "QR poster", "15", "Tk 500"], ["Union digital centres", "Assisted session", "10", "Tk 1,000"]];
export default function P() {
  return <Page title="আগে আয়, তারপর আরও শেখা। Earn first, keep learning."><Go href="/app/coach?sample=T-1">Find my path</Go>
    <Box title="Launch post, English"><p>SSC or degree, still looking for work? KajSetu shows paths that fit your time and money, the skills employers ask for, and warns you before you pay a fake offer. Free.</p></Box>
    <Box title="Launch post, বাংলা"><p lang="bn">এসএসসি হোক বা ডিগ্রি, কাজ খুঁজছেন? KajSetu দেখায় আপনার সময় ও বাজেটে কোথা থেকে শুরু করবেন, চাকরি কোন দক্ষতা চায়, আর টাকা দেওয়ার আগে ভুয়া অফার ধরায়। বিনামূল্যে।</p></Box>
    <Box title="Weekly sign-ups by channel (assumptions)"><Scroll><table><thead><tr><th>Channel</th><th>How</th><th>Sign-ups</th><th>Cost</th></tr></thead><tbody>{ch.map((r) => <tr key={r[0]}>{r.map((c) => <td key={c}>{c}</td>)}</tr>)}</tbody></table></Scroll></Box>
    <Box title="First 100 users (plan)"><ol className="list-decimal pl-5"><li>Week 1: 15 from one college.</li><li>Week 2: 20 from a second college.</li><li>Week 3: 30 via a training centre and groups.</li><li>Week 4: 35 via referrals.</li></ol></Box></Page>;
}
