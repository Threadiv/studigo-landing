import {
  AdminInstKey,
  ChatMessage,
  GuardianTeacherContact,
  MeghnaStudent,
  TeacherNotice,
} from "../model/types";

export const TEACHER_NOTICES: TeacherNotice[] = [
  {
    title: "Mid-Term Exam Schedule & Duty Roster",
    org: "Academic Directorate",
    date: "12 Oct",
    tag: "ACADEMIC",
  },
  {
    title: "Parent-Teacher Meeting & Progress Review",
    org: "Principal Office",
    date: "18 Oct",
    tag: "MEETING",
  },
  {
    title: "Annual Science Fair Project Submission",
    org: "Science Club",
    date: "25 Oct",
    tag: "EVENT",
  },
];

export const INITIAL_MEGHNA_STUDENTS: MeghnaStudent[] = [
  { id: 1, roll: "01", name: "Ayaan Karim", present: true },
  { id: 2, roll: "02", name: "Nusrat Jahan", present: true },
  { id: 3, roll: "03", name: "Tahmid Hasan", present: false },
  { id: 4, roll: "04", name: "Marium Akter", present: true },
  { id: 5, roll: "05", name: "Sajid Islam", present: true },
];

export const INITIAL_TEACHER_MESSAGES: ChatMessage[] = [
  {
    from: "them",
    text: "Assalamu Alaikum Farhana apa, Class 9-A Physics lab sheet ready?",
    time: "3:51 PM",
  },
];

export const GUARDIAN_TEACHERS: GuardianTeacherContact[] = [
  {
    id: "DR",
    name: "Prof. Dilip Roy (Class Teacher)",
    sub: "Regarding Ayesha's mid-term exam...",
    time: "10:42 AM",
    bg: "bg-[#2E7CF6]",
    role: "class",
  },
  {
    id: "NJ",
    name: "Nusrat Jahan (ICT & Digital Li...)",
    sub: "Ayesha has submitted the lab report...",
    time: "Yesterday",
    bg: "bg-[#0891B2]",
    role: "subject",
  },
  {
    id: "SJ",
    name: "Dr. Sarah Jenkins (English)",
    sub: "Please ensure Ayesha reads chapter...",
    time: "Oct 16",
    bg: "bg-[#D97706]",
    role: "subject",
  },
  {
    id: "TI",
    name: "Tariqul Islam (Mathematics)",
    sub: "Leave application for next Thursday...",
    time: "Oct 15",
    bg: "bg-[#6366F1]",
    role: "subject",
  },
  {
    id: "FA",
    name: "Farhana Ahmed (Social Studies)",
    sub: "Class test rescheduled to Wednesda...",
    time: "Sep 28",
    bg: "bg-[#E11D48]",
    role: "subject",
  },
  {
    id: "FY",
    name: "Farzana Yasmin (Chemistry)",
    sub: "Chemistry practical notebook has b...",
    time: "Sep 24",
    bg: "bg-[#0284C7]",
    role: "subject",
  },
];

export const INITIAL_GUARDIAN_MESSAGES: Record<string, ChatMessage[]> = {
  DR: [
    {
      from: "them",
      text: "Regarding Ayesha's mid-term exam preparation, she is doing very well.",
      time: "10:42 AM",
    },
  ],
  NJ: [
    {
      from: "them",
      text: "Ayesha has submitted the ICT lab report on time.",
      time: "Yesterday",
    },
  ],
};

export const ADMIN_ATTENDANCE_BY_INST: Record<AdminInstKey, string> = {
  school: "95.4%",
  college: "93.8%",
  kg: "96.0%",
  madrasa: "97.2%",
};
