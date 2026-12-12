import HeroSection from "@/components/darkneo/HeroSection";
import JourneySection from "@/components/darkneo/JourneySection";
import CompanySections from "@/components/darkneo/CompanySections";
import SiteFrame from "@/components/darkneo/SiteFrame";

export default function SiteContent() {
  return (
    <SiteFrame>
      <HeroSection />
      <JourneySection />
      <CompanySections />
    </SiteFrame>
  );
}
