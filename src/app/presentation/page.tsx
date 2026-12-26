import { Deck } from "@/components/deck";
export const metadata = { title: "Presentation | KajSetu" };
export default function P() {
  return <Deck title="How KajSetu was built and tested" slides={[
    { h: "The task", b: <p>Show a young Bangladeshi how to start earning soon and what to learn next, and link that to employers and colleges.</p> },
    { h: "Two layers", b: <p>A rules engine in the browser always works. A live model can read free text, only with consent, through one server route.</p> },
    { h: "Ten features", b: <p>Ladder, coach, gap map, employer needs, demand, curriculum, approval, outcomes, research and the fake-offer check. Each one opens from /features.</p> },
    { h: "Fixed rules for money and safety", b: <p>Tk 13,000 x 10 months - Tk 2,000 = Tk 128,000. The model never does the sums, ranks paths or approves anything.</p> },
    { h: "People approve", b: <p>A coordinator approves MP-01 once. Coverage moves from 41% to 71%, one audit row is saved, and a second press changes nothing.</p> },
    { h: "How it was tested", b: <p>Script tests for rules and edge cases, then browser tests on the public site at 1280 and 390 px, then every route logged out. Results are on /audit.</p> },
    { h: "Fairness checks", b: <p>Same age, level, budget and months: P-102, P-103 and P-104 get identical paths, whatever the name or district.</p> },
    { h: "Limits", b: <p>Sample openings, unverified pay, no real login, and a word-based offer check. Next: a pilot with real circulars and a server database.</p> },
  ]} />;
}
