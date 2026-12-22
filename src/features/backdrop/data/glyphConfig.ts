import { FloatingGlyphType } from "../../../shared/icons/glyphIcons";

export interface GlyphItemConfig {
  type: FloatingGlyphType;
  bn: string;
  en: string;
  top: string;
  left?: string;
  right?: string;
  rot: number;
  driftClass: string;
  delay: string;
  dur: string;
  depth: number;
  cardClass: string;
  hideSm?: boolean;
}

export const FLOATING_GLYPHS: GlyphItemConfig[] = [
  { type: "books", bn: "NCTB বই", en: "NCTB Book", top: "9%", left: "4%", rot: -6, driftClass: "floating-drift-a", delay: "-3s", dur: "34s", depth: 1.0, cardClass: "bg-[#FFF7ED]/90 border-orange-200/70 text-orange-700" },
  { type: "globe", bn: "ভূগোল", en: "Geography", top: "8%", left: "24%", rot: 5, driftClass: "floating-drift-b", delay: "-11s", dur: "38s", depth: 0.8, cardClass: "bg-[#F0F9FF]/90 border-sky-200/70 text-sky-700", hideSm: true },
  { type: "bell", bn: "নোটিশ", en: "Notice", top: "7%", right: "26%", rot: -5, driftClass: "floating-drift-c", delay: "-7s", dur: "36s", depth: 0.9, cardClass: "bg-[#FFFBEB]/90 border-amber-200/70 text-amber-700", hideSm: true },
  { type: "chat", bn: "মেসেজ", en: "Chat", top: "10%", right: "5%", rot: 6, driftClass: "floating-drift-d", delay: "-15s", dur: "32s", depth: 1.2, cardClass: "bg-[#ECFDF5]/90 border-emerald-200/70 text-emerald-700" },
  { type: "routine", bn: "রুটিন", en: "Routine", top: "28%", right: "4%", rot: -7, driftClass: "floating-drift-b", delay: "-5s", dur: "40s", depth: 1.1, cardClass: "bg-[#F0FDFA]/90 border-teal-200/70 text-teal-700" },
  { type: "syllabus", bn: "সিলেবাস", en: "Syllabus", top: "29%", left: "4%", rot: 6, driftClass: "floating-drift-c", delay: "-19s", dur: "37s", depth: 1.1, cardClass: "bg-[#F5F3FF]/90 border-violet-200/70 text-violet-700" },
  { type: "attendance", bn: "উপস্থিতি", en: "Attendance", top: "36%", left: "28%", rot: -4, driftClass: "floating-drift-d", delay: "-9s", dur: "42s", depth: 0.7, cardClass: "bg-[#ECFDF5]/90 border-emerald-200/70 text-emerald-700", hideSm: true },
  { type: "exam", bn: "পরীক্ষা", en: "Exam A+", top: "45%", right: "14%", rot: 7, driftClass: "floating-drift-a", delay: "-21s", dur: "35s", depth: 1.1, cardClass: "bg-[#EEF2FF]/90 border-indigo-200/70 text-indigo-700", hideSm: true },
  { type: "homework", bn: "হোমওয়ার্ক", en: "Homework", top: "52%", left: "6%", rot: -7, driftClass: "floating-drift-d", delay: "-13s", dur: "36s", depth: 1.2, cardClass: "bg-[#FFFBEB]/90 border-amber-200/70 text-amber-700" },
  { type: "abacus", bn: "গণিত", en: "Math", top: "62%", left: "20%", rot: 6, driftClass: "floating-drift-a", delay: "-4s", dur: "39s", depth: 0.9, cardClass: "bg-[#EFF6FF]/90 border-blue-200/70 text-blue-700", hideSm: true },
  { type: "science", bn: "বিজ্ঞান", en: "Science", top: "63%", right: "6%", rot: -6, driftClass: "floating-drift-c", delay: "-17s", dur: "37s", depth: 1.2, cardClass: "bg-[#F0FDFA]/90 border-teal-200/70 text-teal-700" },
  { type: "gradcap", bn: "শিক্ষা", en: "Education", top: "20%", left: "46%", rot: -5, driftClass: "floating-drift-b", delay: "-24s", dur: "44s", depth: 0.7, cardClass: "bg-[#F5F3FF]/90 border-purple-200/70 text-purple-700", hideSm: true },
  { type: "phone", bn: "যোগাযোগ", en: "Call", top: "75%", left: "5%", rot: 5, driftClass: "floating-drift-c", delay: "-8s", dur: "34s", depth: 1.1, cardClass: "bg-[#EEF2FF]/90 border-indigo-200/70 text-indigo-700" },
  { type: "backpack", bn: "স্কুল ব্যাগ", en: "School Bag", top: "80%", right: "12%", rot: -6, driftClass: "floating-drift-a", delay: "-14s", dur: "38s", depth: 1.0, cardClass: "bg-[#FFF1F2]/90 border-rose-200/70 text-rose-700" },
  { type: "trophy", bn: "ফলাফল", en: "Results", top: "82%", left: "30%", rot: 5, driftClass: "floating-drift-d", delay: "-20s", dur: "41s", depth: 0.9, cardClass: "bg-[#FFF7ED]/90 border-orange-200/70 text-orange-700", hideSm: true },
  { type: "lightbulb", bn: "স্মার্ট শিক্ষা", en: "Smart Study", top: "70%", right: "30%", rot: 6, driftClass: "floating-drift-b", delay: "-12s", dur: "40s", depth: 0.8, cardClass: "bg-[#F0F9FF]/90 border-sky-200/70 text-sky-700", hideSm: true },
];
