import { NoticeTicker } from "@/components/sections/NoticeTicker";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { NewsAndNoticeSection } from "@/components/sections/NewsAndNoticeSection";
import { ResultSearchSection } from "@/components/sections/ResultSearchSection";
import { SscSuccessSection } from "@/components/sections/SscSuccessSection";
import { InstitutionalRecordsSection } from "@/components/sections/InstitutionalRecordsSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { DownloadsLinksSection } from "@/components/sections/DownloadsLinksSection";

export default function HomePage() {
  return (
    <>
      <NoticeTicker />
      <HeroSection />
      <AboutSection />
      <NewsAndNoticeSection />
      <ResultSearchSection />
      <SscSuccessSection />
      <InstitutionalRecordsSection />
      <GallerySection />
      <DownloadsLinksSection />
    </>
  );
}
