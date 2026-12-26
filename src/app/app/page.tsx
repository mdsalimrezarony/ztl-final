import { Box, Go, Page } from "@/components/ui";
export const metadata = { title: "Start | KajSetu" };
export default function P() {
  return <Page title="What do you need today?"><Box title="I need to earn soon"><p className="mb-3">See paths that fit your study level, time and money.</p><Go href="/app/ladder?person=P-102">I need to earn soon</Go></Box>
    <Box title="I study or hire"><div className="flex flex-wrap gap-2"><Go q href="/app/skills?person=P-101">I study: map my gap</Go><Go q href="/app/employer?sample=JP-09">I hire: publish a need</Go><Go q href="/app/curriculum?programme=PR-01">I run a programme</Go><Go q href="/app/shield?sample=T-2">Check an offer</Go></div></Box></Page>;
}
