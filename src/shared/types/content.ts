export type Lang = "bn" | "en";

export type InstitutionId = "school" | "college" | "kindergarten" | "madrasa";

export type RoleKey = "admin" | "teacher" | "student";

export type PhoneAppMode = "teacher" | "student" | "admin";

export type RoutePath =
  | "/"
  | "/features"
  | "/studio"
  | "/institutions"
  | "/pilot"
  | "/contact"
  | "/privacy-policy";

export interface InstitutionItem {
  id: InstitutionId;
  name: string;
  role: string;
  tagline: string;
  desc: string;
  points: string[];
}

export interface RoleFeatureCard {
  title: string;
  desc: string;
}

export interface StepItem {
  num: string;
  title: string;
  desc: string;
}

export interface FeatureGroup {
  title: string;
  tag: string;
  items: string[];
}

export interface SecurityItem {
  title: string;
  desc: string;
}

export interface StudioGuideItem {
  app: PhoneAppMode;
  screen: string;
  title: string;
  desc: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface NavItemConfig {
  key: string;
  path: RoutePath;
  labelKey: string;
}
