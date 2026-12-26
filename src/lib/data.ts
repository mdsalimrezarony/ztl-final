export type Edu = "class8" | "ssc" | "hsc" | "degree";
export type Evidence = "certificate" | "task" | "self";
export type Person = { id: string; name: string; age: number; district: string; education: Edu; budgetTk: number; earnWithinMonths: number; skills: { skillId: string; evidence: Evidence }[] };
export type Skill = { id: string; nameEn: string; nameBn: string; openings: number; aiExposure: "high" | "medium" | "low" };
export type Role = { id: string; title: string; needs: { skillId: string; weight: number }[] };
export type Path = { id: string; title: string; titleBn: string; entry: Edu; months: number; costTk: number; payTk: number; nextStep: string; bnqfLevel: string | null };
export type Posting = { id: string; employer: string; district: string; vacancies: number; skillIds: string[]; salaryRange: string; feeAsked: boolean; status: "draft" | "published" | "rejected"; text?: string; at?: string };
export type Programme = { id: string; name: string; targetSkillIds: string[]; taughtSkillIds: string[] };
export type Proposal = { id: string; programmeId: string; skillId: string; hours: number; status: "proposed" | "approved" | "rejected"; reason: string };
export type OutcomeStatus = "employed_in_field" | "employed_other" | "studying" | "seeking" | "not_reached";
export type Outcome = { graduateId: string; cohortId: string; status: OutcomeStatus };
export type Note = { id: string; text: string; source: string; url: string; date: string; tags: string; actions: [string, string, string] };

export const EDU: Edu[] = ["class8", "ssc", "hsc", "degree"];
export const EDU_LABEL: Record<Edu, string> = { class8: "Class 8", ssc: "SSC", hsc: "HSC", degree: "Degree" };
export const DISTRICTS: [string, string][] = [["Dhaka", "ঢাকা"], ["Rangpur", "রংপুর"], ["Gaibandha", "গাইবান্ধা"], ["Chattogram", "চট্টগ্রাম"], ["Khulna", "খুলনা"], ["Rajshahi", "রাজশাহী"], ["Sylhet", "সিলেট"], ["Barishal", "বরিশাল"], ["Mymensingh", "ময়মনসিংহ"], ["Gazipur", "গাজীপুর"]];

const sk = (id: string, nameEn: string, nameBn: string, openings: number, aiExposure: Skill["aiExposure"] = "low"): Skill => ({ id, nameEn, nameBn, openings, aiExposure });
export const SKILLS: Skill[] = [
  sk("SK01", "Excel reporting", "এক্সেল রিপোর্ট", 420, "medium"),
  sk("SK02", "Bookkeeping", "হিসাবরক্ষণ", 260, "medium"),
  sk("SK03", "Workplace communication", "কর্মক্ষেত্রে যোগাযোগ", 310),
  sk("SK04", "Accounting software", "হিসাবের সফটওয়্যার", 180),
  sk("SK05", "AI tools for office", "অফিসে এআই টুল", 230),
  sk("SK06", "Bangla-English typing", "বাংলা-ইংরেজি টাইপিং", 150, "high"),
  sk("SK07", "Sewing machine", "সেলাই মেশিন", 380),
  sk("SK08", "Solar installation", "সোলার স্থাপন", 140),
  sk("SK09", "Mobile servicing", "মোবাইল সার্ভিসিং", 120),
  sk("SK10", "Care work", "সেবাকর্ম", 160),
  sk("SK11", "Parcel operations", "পার্সেল পরিচালনা", 200),
  sk("SK12", "Online shop selling", "অনলাইন দোকানে বিক্রি", 170),
];
const n = (...a: [string, number][]) => a.map(([skillId, weight]) => ({ skillId, weight }));
export const ROLES: Role[] = [
  { id: "RL-01", title: "Office assistant", needs: n(["SK06", 3], ["SK03", 2], ["SK01", 2]) },
  { id: "RL-02", title: "Junior accounts and data assistant", needs: n(["SK01", 3], ["SK02", 3], ["SK03", 2], ["SK06", 2]) },
  { id: "RL-03", title: "Sewing operator", needs: n(["SK07", 4], ["SK03", 1]) },
  { id: "RL-04", title: "Solar helper", needs: n(["SK08", 4], ["SK03", 1]) },
  { id: "RL-05", title: "Parcel hub assistant", needs: n(["SK11", 3], ["SK03", 2]) },
  { id: "RL-06", title: "Online shop assistant", needs: n(["SK12", 3], ["SK03", 2], ["SK05", 1]) },
];
export const PATHS: Path[] = [
  { id: "L-01", title: "Solar installation helper", titleBn: "সোলার স্থাপন সহকারী", entry: "ssc", months: 2, costTk: 2000, payTk: 13000, nextStep: "Visit the nearest training centre and ask for the next solar helper batch date.", bnqfLevel: null },
  { id: "L-02", title: "Mobile servicing", titleBn: "মোবাইল সার্ভিসিং", entry: "ssc", months: 3, costTk: 4500, payTk: 14000, nextStep: "Spend one day in a local repair shop before you pay for a course.", bnqfLevel: null },
  { id: "L-03", title: "Parcel delivery", titleBn: "পার্সেল ডেলিভারি", entry: "class8", months: 0.5, costTk: 1500, payTk: 11000, nextStep: "Ask a local parcel hub which papers they need. Never pay a joining fee.", bnqfLevel: null },
  { id: "L-04", title: "Data entry and Excel assistant", titleBn: "ডাটা এন্ট্রি ও এক্সেল সহকারী", entry: "hsc", months: 3, costTk: 5000, payTk: 15000, nextStep: "Make one monthly sales sheet in Excel and keep it as proof of work.", bnqfLevel: null },
  { id: "L-05", title: "Welding for overseas work", titleBn: "বিদেশে কাজের জন্য ওয়েল্ডিং", entry: "ssc", months: 6, costTk: 8000, payTk: 22000, nextStep: "Verify the agency licence with BMET before paying anyone.", bnqfLevel: null },
  { id: "L-06", title: "Solar technician", titleBn: "সোলার টেকনিশিয়ান", entry: "ssc", months: 6, costTk: 9000, payTk: 18000, nextStep: "Start as a solar helper, then ask about the technician course.", bnqfLevel: null },
  { id: "L-07", title: "Sewing operator", titleBn: "সেলাই অপারেটর", entry: "class8", months: 2, costTk: 1000, payTk: 12000, nextStep: "Ask a training centre for a free machine trial day.", bnqfLevel: null },
  { id: "L-08", title: "Care giving", titleBn: "কেয়ার গিভিং", entry: "class8", months: 3, costTk: 6000, payTk: 13000, nextStep: "Ask a local clinic what care assistants do each day.", bnqfLevel: null },
];
export const NEXT_BN: Record<string, string> = {
  "L-01": "কাছের প্রশিক্ষণ কেন্দ্রে গিয়ে সোলার সহকারী কোর্সের পরের তারিখ জেনে নিন।",
  "L-02": "কোর্সের টাকা দেওয়ার আগে একদিন কাছের মেরামতের দোকানে কাজ দেখুন।",
  "L-03": "কাছের পার্সেল হাবে জিজ্ঞেস করুন কী কাগজ লাগে। যোগ দেওয়ার জন্য টাকা দেবেন না।",
  "L-04": "এক্সেলে এক মাসের বিক্রির হিসাব বানিয়ে কাজের প্রমাণ হিসেবে রাখুন।",
  "L-05": "কাউকে টাকা দেওয়ার আগে BMET-এ এজেন্সির লাইসেন্স যাচাই করুন।",
  "L-06": "আগে সোলার সহকারী হিসেবে শুরু করুন, পরে টেকনিশিয়ান কোর্সের খোঁজ নিন।",
  "L-07": "প্রশিক্ষণ কেন্দ্রে একদিন বিনামূল্যে মেশিন চালিয়ে দেখতে চান।",
  "L-08": "কাছের ক্লিনিকে জিজ্ঞেস করুন সেবাকর্মীরা প্রতিদিন কী কাজ করেন।",
};
export const PEOPLE: Person[] = [
  { id: "P-101", name: "Nusrat (demo)", age: 22, district: "Dhaka", education: "hsc", budgetTk: 5000, earnWithinMonths: 6, skills: [{ skillId: "SK06", evidence: "task" }, { skillId: "SK03", evidence: "self" }] },
  { id: "P-102", name: "Rakib (demo)", age: 19, district: "Rangpur", education: "ssc", budgetTk: 5000, earnWithinMonths: 3, skills: [] },
  { id: "P-103", name: "Sharmin (demo)", age: 19, district: "Gaibandha", education: "ssc", budgetTk: 5000, earnWithinMonths: 3, skills: [] },
  { id: "P-104", name: "Tania (demo)", age: 19, district: "Dhaka", education: "ssc", budgetTk: 5000, earnWithinMonths: 3, skills: [] },
  { id: "P-105", name: "Jamal (demo)", age: 24, district: "Gaibandha", education: "class8", budgetTk: 2000, earnWithinMonths: 3, skills: [{ skillId: "SK11", evidence: "self" }] },
  { id: "P-106", name: "Mitu (demo)", age: 16, district: "Rangpur", education: "class8", budgetTk: 1000, earnWithinMonths: 6, skills: [] },
];
const jp = (id: string, employer: string, district: string, vacancies: number, skillIds: string[], salaryRange: string): Posting => ({ id, employer: employer + " (demo)", district, vacancies, skillIds, salaryRange, feeAsked: false, status: "published" });
export const JP09_TEXT = "Padma Agro Distribution (demo), Dhaka: 40 junior office assistants. Excel, Bangla and English typing, good communication. Tk 15,000-18,000. No application fee.";
export const POSTINGS: Posting[] = [
  jp("JP-01", "Meghna Textiles", "Gazipur", 60, ["SK07"], "Tk 12,000-14,000"),
  jp("JP-02", "Teesta Solar", "Rangpur", 12, ["SK08"], "Tk 13,000-15,000"),
  jp("JP-03", "Jamuna Parcel", "Dhaka", 35, ["SK11", "SK03"], "Tk 11,000-13,000"),
  jp("JP-04", "Karnaphuli Accounts", "Chattogram", 8, ["SK02", "SK04"], "Tk 16,000-20,000"),
  jp("JP-05", "Surma Care Home", "Sylhet", 10, ["SK10"], "Tk 13,000-15,000"),
  jp("JP-06", "Rupsha Mobile Point", "Khulna", 5, ["SK09"], "Tk 12,000-15,000"),
  jp("JP-07", "Korotoa Online Shop", "Rajshahi", 9, ["SK12", "SK05"], "Tk 12,000-16,000"),
  jp("JP-08", "Buriganga Office Services", "Dhaka", 20, ["SK01", "SK02"], "Tk 15,000-19,000"),
  { id: "JP-09", employer: "Padma Agro Distribution (demo)", district: "Dhaka", vacancies: 40, skillIds: ["SK01", "SK06", "SK03"], salaryRange: "Tk 15,000-18,000", feeAsked: false, status: "draft", text: JP09_TEXT },
];
export const PROGRAMMES: Programme[] = [
  { id: "PR-01", name: "BBS (Pass) Accounting, demo college", targetSkillIds: ["SK01", "SK02", "SK03", "SK04", "SK05"], taughtSkillIds: ["SK02", "SK03"] },
  { id: "PR-02", name: "Garment operations certificate, demo centre", targetSkillIds: ["SK07", "SK03"], taughtSkillIds: ["SK07"] },
  { id: "PR-03", name: "Digital commerce short course, demo centre", targetSkillIds: ["SK12", "SK05", "SK03"], taughtSkillIds: ["SK12"] },
];
export const PROPOSALS: Proposal[] = [
  { id: "MP-01", programmeId: "PR-01", skillId: "SK01", hours: 36, status: "proposed", reason: "Excel reporting is the largest gap: 420 openings, not taught." },
  { id: "MP-02", programmeId: "PR-02", skillId: "SK03", hours: 12, status: "proposed", reason: "Workplace communication is asked for in 310 openings." },
  { id: "MP-03", programmeId: "PR-03", skillId: "SK05", hours: 20, status: "proposed", reason: "AI tools for office is asked for in 230 openings." },
];
const st: OutcomeStatus[] = [...Array(14).fill("employed_in_field"), ...Array(6).fill("employed_other"), ...Array(4).fill("studying"), ...Array(6).fill("not_reached"), ...Array(10).fill("seeking")];
export const OUTCOMES: Outcome[] = st.map((status, i) => ({ graduateId: "G-" + String(i + 1).padStart(2, "0"), cohortId: "CH-2025", status }));

const S1 = "https://www.banglanews24.com/english/national/news/bd/186609.details", S2 = "https://thefinancialexpress.com.bd/youth-and-entrepreneurship/youth-support-in-bangladesh", S3 = "https://www.weforum.org/publications/the-future-of-jobs-report-2025/", S4 = "https://www.tbsnews.net/node/1585091", S5 = "https://www.ilo.org/publications/generative-ai-and-jobs-2025-update";
export const SOURCES: { id: string; title: string; url: string; fact: string }[] = [
  { id: "S1", title: "BBS survey 2024 via Banglanews24", url: S1, fact: "885,000 graduates among 2.62 million unemployed; 36% of job seekers rely on relatives and friends" },
  { id: "S2", title: "The Financial Express", url: S2, fact: "8.56 million people aged 15-29 not in education, employment or training; rural access is a barrier" },
  { id: "S3", title: "WEF Future of Jobs Report 2025", url: S3, fact: "39% of key skills change by 2030" },
  { id: "S4", title: "The Business Standard on a 2026 study", url: S4, fact: "60.78% average skills gap reported by 85 large employers" },
  { id: "S5", title: "ILO, Generative AI and jobs, 2025 update", url: S5, fact: "Clerical work is most exposed to generative AI (read from a search summary)" },
];
const D = "26 Dec 2026";
export const NOTES: Note[] = [
  { id: "K1", text: "36% of job seekers rely on relatives and friends.", source: "S1", url: S1, date: D, tags: "relatives friends network job search", actions: ["No degree: tell three people the exact work you can do, not just that you need a job.", "Graduate: send a one-page skill proof with every message to a contact.", "Community: post verified local openings where everyone can see them."] },
  { id: "K2", text: "Rural access is a barrier for youth outside study, work and training.", source: "S2", url: S2, date: D, tags: "rural village rangpur gaibandha access", actions: ["No degree: ask your union digital centre for an assisted session.", "Graduate: download lessons once, then practise offline.", "Community: share a room, a device and a weekly practice hour."] },
  { id: "K3", text: "39% of key skills change by 2030.", source: "S3", url: S3, date: D, tags: "skills change 2030 future learn", actions: ["No degree: learn one trade plus phone record keeping.", "Graduate: learn one data skill plus one AI tool.", "Community: share a device and verify local openings."] },
  { id: "K4", text: "Clerical tasks are most exposed to generative AI.", source: "S5", url: S5, date: D, tags: "ai clerical typing office sk06", actions: ["No degree: choose hands-on work, and use a phone for your records.", "Graduate: move from typing to checking and reporting.", "Community: run one shared session on safe use of AI tools."] },
  { id: "K5", text: "Ask for task proof beside certificates; employers report a 60.78% gap.", source: "S4", url: S4, date: D, tags: "employer gap proof certificate", actions: ["No degree: keep photos and dates of finished work.", "Graduate: keep one finished Excel sheet as proof.", "Community: ask local employers to give a short task test."] },
  { id: "K6", text: "RPL can certify skill learned on the job.", source: "BNQF, 2021", url: "", date: D, tags: "rpl certificate class8 experience", actions: ["No degree: ask a training centre about RPL for work you already do.", "Graduate: use RPL for part-time work skills.", "Community: list local assessors and share the list."] },
  { id: "K7", text: "Never pay for a job promise; confirm an overseas recruiter's licence with BMET.", source: "Overseas Employment and Migrants Act 2013", url: "", date: D, tags: "fake offer overseas bmet fee broker", actions: ["No degree: show the offer to someone you trust before paying.", "Graduate: search the licence with BMET and keep a copy of the message.", "Community: warn others when an offer asks for money."] },
  { id: "K8", text: "Youth unemployment was 9.4% in 2025 (ILO modelled estimate).", source: "World Bank API", url: "https://data.worldbank.org/indicator/SL.UEM.1524.ZS?locations=BD", date: D, tags: "unemployment youth rate", actions: ["No degree: apply for work and learn at the same time.", "Graduate: widen your search to roles beside your subject.", "Community: help local employers write clear circulars."] },
];
export const T1 = "আমি এসএসসি পাস, রংপুরে থাকি। ৩ মাসের মধ্যে আয় দরকার, হাতে ৫ হাজার টাকা আছে।";
export const T2 = "অভিনন্দন! Malaysia job 100% guaranteed. আজই ৫০,০০০ টাকা processing fee bKash করুন, নাহলে seat শেষ।";
export const RULES: Record<string, string> = {
  R1: "Match counts skills with evidence certificate, task or self. Self shows \"not verified\".",
  R2: "A path whose entry level is above the person's is excluded, and the level is named.",
  R3: "A path longer than the deadline or above the budget is excluded. District, gender and name never change rank.",
  R4: "Under 14: no work path. 14-17: study and safe training only (Bangladesh Labour Act 2006; confirm amendments).",
  R5: "Openings are the 30-day sample snapshot plus vacancies of circulars published later. Drafts count 0.",
  R6: "A circular needs employer, district, 1-500 vacancies, a skill and a salary range. One that asks applicants to pay is rejected.",
  R7: "Coverage changes only after a coordinator approves a module, once.",
  R8: "Flag an offer that asks for money, guarantees a job or rushes the reader. Two or more flags: Do not pay.",
  R9: "Placement = employed / (reached - studying). Not reached is shown beside it.",
  R10: "Every recommendation shows a record ID. With no record the answer is \"Not sure\".",
};
