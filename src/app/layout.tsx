import type { Metadata } from "next";
import { Hind_Siliguri } from "next/font/google";
import "./globals.css";
import { Shell } from "@/components/shell";

const hind = Hind_Siliguri({ variable: "--font-hind", weight: ["400", "700"], subsets: ["bengali", "latin"], display: "swap" });
export const metadata: Metadata = {
  title: "KajSetu | Earn first, keep learning",
  description: "KajSetu shows paths to work that fit your time and money, the skills employers ask for, and warns you before you pay a fake offer.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={hind.variable}>
      <body><Shell>{children}</Shell></body>
    </html>
  );
}
