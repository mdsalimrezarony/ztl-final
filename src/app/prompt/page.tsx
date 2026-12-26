import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Page } from "@/components/ui";
export const dynamic = "force-static";
export const metadata = { title: "Prompt | KajSetu" };
export default function P() {
  return <Page title="The build prompt, word for word"><pre className="whitespace-pre-wrap rounded-md border border-line bg-white p-4 font-[inherit] text-[15px] [overflow-wrap:anywhere]">{readFileSync(join(process.cwd(), "docs/MASTER_PROMPT.md"), "utf8")}</pre></Page>;
}
