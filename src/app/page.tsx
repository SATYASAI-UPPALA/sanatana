import HeroSection from "@/components/home/HeroSection";
import TodaysPanchangam from "@/components/home/TodaysPanchangam";
import ExploreCategories from "@/components/home/ExploreCategories";
import FeaturedSection from "@/components/home/FeaturedSection";
import OmDivider from "@/components/ui/OmDivider";

export default function HomePage() {
  return (
    <>
      {/* Hero sits inside a wrapper that removes the pt-[88px] from layout */}
      <div className="-mt-[88px]">
        <HeroSection />
      </div>
      <TodaysPanchangam />
      <OmDivider />
      <ExploreCategories />
      <FeaturedSection />
    </>
  );
}
