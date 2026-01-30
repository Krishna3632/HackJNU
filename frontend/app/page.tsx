import { HeroSection } from "@/components/sections/hero-section";
import { ProblemSection } from "@/components/sections/problem-section";
import { CoreIdeaSection } from "@/components/sections/core-idea-section";
import { FeaturesSection } from "@/components/sections/features-section";
import { RoleValueSection } from "@/components/sections/role-value-section";
import { AuthoritySection } from "@/components/sections/authority-section";
import { FinalCTASection } from "@/components/sections/final-cta-section";

export default function Page() {
  return (
    <main className="min-h-screen bg-black">
      <HeroSection />
      <ProblemSection />
      <CoreIdeaSection />
      <FeaturesSection />
      <RoleValueSection />
      <AuthoritySection />
      <FinalCTASection />
    </main>
  );
}