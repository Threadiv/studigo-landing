import React, { lazy } from "react";

export interface AppRouteConfig {
  key: string;
  paths: string[];
  exact: boolean;
  component: React.LazyExoticComponent<React.FC>;
}

const HomePage = lazy(() => import("../../pages/home/HomePage"));
const FeaturesPage = lazy(() => import("../../pages/features/FeaturesPage"));
const StudioPage = lazy(() => import("../../pages/studio/StudioPage"));
const InstitutionsPage = lazy(
  () => import("../../pages/institutions/InstitutionsPage")
);
const PilotPage = lazy(() => import("../../pages/pilot/PilotPage"));
const ContactPage = lazy(() => import("../../pages/contact/ContactPage"));
const PrivacyPolicyPage = lazy(
  () => import("../../pages/privacy/PrivacyPolicyPage")
);

export const APP_ROUTES: AppRouteConfig[] = [
  { key: "home", paths: ["/", "/home"], exact: true, component: HomePage },
  { key: "features", paths: ["/features"], exact: true, component: FeaturesPage },
  { key: "studio", paths: ["/studio"], exact: true, component: StudioPage },
  {
    key: "institutions",
    paths: ["/institutions"],
    exact: true,
    component: InstitutionsPage,
  },
  { key: "pilot", paths: ["/pilot"], exact: true, component: PilotPage },
  { key: "contact", paths: ["/contact"], exact: true, component: ContactPage },
  {
    key: "privacy",
    paths: ["/privacy-policy", "/privacy"],
    exact: true,
    component: PrivacyPolicyPage,
  },
];
