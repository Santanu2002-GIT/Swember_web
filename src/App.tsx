import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { DynamicFeedPreview } from "./components/DynamicFeedPreview";
import { FeatureCarousel } from "./components/FeatureCarousel";
import { CrazyZoneSection } from "./components/CrazyZoneSection";
import { OfflineEventsSection } from "./components/OfflineEventsSection";
import { SuccessStoriesSection } from "./components/SuccessStoriesSection";
import { AboutSection } from "./components/AboutSection";
import { HelpSection } from "./components/HelpSection";
import { Footer } from "./components/Footer";
import { ScrollToTop } from "./components/ScrollToTop";

export default function App() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Header />
      <HeroSection />
      <DynamicFeedPreview />
      <FeatureCarousel />
      <CrazyZoneSection />
      <OfflineEventsSection />
      <SuccessStoriesSection />
      <AboutSection />
      <HelpSection />
      <Footer />
      <ScrollToTop />
    </div>
  );
}
