import React from "react";
import { HeroSection } from "./sections/HeroSection";
import { InstitutionsSection } from "./sections/InstitutionsSection";
import { RolesSection } from "./sections/RolesSection";
import { StepsSection } from "./sections/StepsSection";

const HomePage: React.FC = () => (
  <div className="flex flex-col gap-20 sm:gap-24 pb-20">
    <HeroSection />
    <InstitutionsSection />
    <RolesSection />
    <StepsSection />
  </div>
);

export default HomePage;
