export type TeacherTab = "home" | "attendance" | "leave" | "chat" | "profile";
export type StudentTab = "home" | "fees" | "chat" | "profile";
export type AdminInstKey = "school" | "college" | "kg" | "madrasa";

export interface TeacherNotice {
  title: string;
  org: string;
  date: string;
  tag: string;
}

export interface MeghnaStudent {
  id: number;
  roll: string;
  name: string;
  present: boolean;
}

export interface GuardianTeacherContact {
  id: string;
  name: string;
  sub: string;
  time: string;
  bg: string;
  role: "class" | "subject";
}

export interface ChatMessage {
  from: "me" | "them";
  text: string;
  time: string;
}
