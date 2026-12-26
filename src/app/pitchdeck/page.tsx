import { Deck } from "@/components/deck";
import { Scroll } from "@/components/ui";
export const metadata = { title: "Pitch deck | KajSetu" };
const Y: [string, [string, string][], string][] = [
  ["Y1, Dhaka", [["Colleges", "20 x US$600 = US$12,000"], ["Training providers", "30 x US$300 = US$9,000"], ["Employers", "100 x US$120 = US$12,000"]], "US$33,000"],
  ["Y2, Bangladesh", [["Colleges", "150 x US$600 = US$90,000"], ["Training providers", "250 x US$300 = US$75,000"], ["Employers", "1,500 x US$120 = US$180,000"]], "US$345,000"],
  ["Y3, South Asia", [["Institutions", "700 x US$1,500 = US$1,050,000"], ["Training providers", "900 x US$600 = US$540,000"], ["Employers", "6,000 x US$300 = US$1,800,000"]], "US$3,390,000"],
  ["Y4, Asia and Africa", [["Institutions", "2,500 x US$3,000 = US$7,500,000"], ["Training providers", "2,500 x US$1,200 = US$3,000,000"], ["Employers", "15,000 x US$900 = US$13,500,000"], ["Programme licences", "30 x US$200,000 = US$6,000,000"]], "US$30,000,000"],
  ["Y5, global", [["Institutions", "7,000 x US$4,000 = US$28,000,000"], ["Training providers", "6,000 x US$2,000 = US$12,000,000"], ["Employers", "32,000 x US$1,200 = US$38,400,000"], ["Programme licences", "100 x US$250,000 = US$25,000,000"]], "US$103,400,000"]];
export default function P() {
  return <Deck title="KajSetu pitch" slides={[
    { h: "Young people cannot see the way to a first income", b: <p>Nusrat (demo) sends bio-data and gets no reply. Circulars ask for Excel. Nobody told her, and nobody taught it.</p> },
    { h: "The evidence", b: <ul className="list-disc pl-5"><li>885,000 graduates were among 2.62 million unemployed in 2024 (S1).</li><li>8.56 million people aged 15-29 were outside study, work and training (S2).</li><li>85 large employers reported a 60.78% average skills gap (S4).</li></ul> },
    { h: "The gap", b: <p>Job sites list openings. They do not say what to learn first, what it costs, or whether an offer is fake. Too few jobs is also a cause, so we never promise one.</p> },
    { h: "The product", b: <p>One set of records links a person&apos;s time and money, employer needs, college programmes and graduate outcomes. A person approves each change.</p> },
    { h: "Who uses it", b: <p>Job seekers aged 18-26, college coordinators, training providers and small employers. Bangla first, on a low-cost phone.</p> },
    { h: "Who pays", b: <><p>Colleges, training providers and employers pay a yearly fee. Public programmes join from year 4. Free for job seekers.</p><p>Projection: about US$0.002 cost to serve per session plus hosting and support (assumption); 75% gross margin in year 5.</p></> },
    { h: "Projections: ambitious, not a forecast", b: <><Scroll><table className="min-w-[560px]"><thead><tr><th>Year</th><th>Projection</th><th>Total (projection)</th></tr></thead><tbody>{Y.map(([y, l, t]) => <tr key={y}><td>{y}</td><td>{l.map(([a, b]) => <div key={a}>{a}: {b}</div>)}</td><td><b>{t}</b></td></tr>)}</tbody></table></Scroll><p>Valid only if these 90-day tests pass: 3 paid college pilots at US$600; 200 circulars from 40 employers; 40 of 100 users start a path. Market: about 2,257 National University colleges.</p></> },
    { h: "Local to global", b: <><p>Dhaka first: approach 3 degree colleges, 2 training centres and 20 small employers (none signed). Then Rangpur and Gaibandha via union digital centres, with bKash invoices (not built) and Bangla phone support.</p><Scroll><table className="min-w-[640px]"><tbody><tr><td>India</td><td>Hindi, English; INR</td><td>Digital Personal Data Protection Act 2023; India cloud region</td><td>NSQF levels, local job sources</td></tr><tr><td>Indonesia</td><td>Indonesian; IDR</td><td>Personal Data Protection Law 2022; region after legal check</td><td>National competency standards</td></tr><tr><td>Nigeria</td><td>English, Hausa; NGN</td><td>Nigeria Data Protection Act 2023; region after legal check</td><td>Offline use, local trade certificates</td></tr></tbody></table></Scroll></> },
    { h: "Competition and its gaps", b: <p>Bdjobs and newspaper circulars list openings. Relatives and friends help 36% of job seekers (S1). Neither shows what to learn first, the full cost, or programme gaps.</p> },
    { h: "Next step", b: <p>Run one 90-day college pilot at US$600 (projection), collect real circulars and measure 6-month placement. The sample cohort is at 66.7%; the target is 80% (assumption).</p> },
  ]} />;
}
