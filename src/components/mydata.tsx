"use client";
import { useState } from "react";
import { exportMe, download, useStore, wipe } from "@/lib/store";
import { Box, Btn } from "./ui";
export function MyData() {
  useStore(); const [done, setDone] = useState(false), [show, setShow] = useState(false);
  return <Box title="View, export or delete"><div className="flex flex-wrap gap-2"><Btn onClick={() => download("kajsetu-my-data.json", exportMe())}>Export my data</Btn><Btn q onClick={() => setShow(!show)}>View my data</Btn><Btn q onClick={() => { if (confirm("Delete all KajSetu data in this browser?")) { wipe(); setDone(true); } }}>Delete my data</Btn></div>{show && <pre className="mt-2 overflow-x-auto text-sm">{exportMe()}</pre>}{done && <p role="status" className="mt-2 font-bold">Deleted. This browser is back to the sample data.</p>}</Box>;
}
