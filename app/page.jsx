import AboutSection from "@/components/home/AboutSection";
import AppSection from "@/components/home/AppSection";
import ContactUsSection from "@/components/home/ContactUsSection";
import Hero from "@/components/home/Hero";
import HowItWorksSection from "@/components/home/HowItWorksSection";
import HybridWorkingSection from "@/components/home/HybridWorkingSection";
import LatestListings from "@/components/home/LatestListings";
import Pricing from "@/components/home/Pricing";
import RecentArticlesSection from "@/components/home/RecentArticlesSection";
import TrustedCompaniesSection from "@/components/home/TrustedCompaniesSection";
import WorkspaceSection from "@/components/home/WorkSpaceSection";

export default function Home() {
  return (
    <div>
      <Hero />
      <AboutSection />
      <LatestListings />
      <WorkspaceSection />
      <HowItWorksSection />
      <HybridWorkingSection />
      <AppSection />
      <Pricing />
      <RecentArticlesSection />
      <ContactUsSection />
      <TrustedCompaniesSection />
    </div>
  );
}
