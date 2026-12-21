import HeroSection from "@/components/home/HeroSection";
import SanatanaIntro from "@/components/home/SanatanaIntro";
import TodaysPanchangam from "@/components/home/TodaysPanchangam";
import InteractiveFeaturesHub from "@/components/home/InteractiveFeaturesHub";
import SacredHeritageSections from "@/components/home/SacredHeritageSections";
import WisdomAndGallerySections from "@/components/home/WisdomAndGallerySections";
import ExploreCategories from "@/components/home/ExploreCategories";
import FeaturedSection from "@/components/home/FeaturedSection";
import OmDivider from "@/components/ui/OmDivider";

export default function HomePage() {
  return (
    <>
      {/* Hero sits inside a wrapper that removes the pt-[100px] from layout */}
      <div className="-mt-[100px]">
        <HeroSection />
      </div>
      <SanatanaIntro />
      <OmDivider />
      <TodaysPanchangam />
      <OmDivider />
      <InteractiveFeaturesHub />
      <OmDivider />
      <SacredHeritageSections />
      <OmDivider />
      <WisdomAndGallerySections />
      <OmDivider />
      <ExploreCategories />
      <FeaturedSection />
    </>
  );
}
