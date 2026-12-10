import { NoticeTicker } from "@/components/sections/NoticeTicker";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { NewsAndNoticeSection } from "@/components/sections/NewsAndNoticeSection";
import { ResultSearchSection } from "@/components/sections/ResultSearchSection";
import { SscSuccessSection } from "@/components/sections/SscSuccessSection";
import { InstitutionalRecordsSection } from "@/components/sections/InstitutionalRecordsSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { DownloadsLinksSection } from "@/components/sections/DownloadsLinksSection";
import {
  getPublicEvents,
  getPublicNotices,
} from "@/lib/server/websiteContent";

export const revalidate = 300;

export default async function HomePage() {
  const [notices, events] = await Promise.all([
    getPublicNotices(),
    getPublicEvents(),
  ]);

  return (
    <>
      <NoticeTicker />
      <HeroSection />
      <AboutSection />
      <NewsAndNoticeSection notices={notices} events={events} />
      <ResultSearchSection />
      <SscSuccessSection />
      <InstitutionalRecordsSection />
      <GallerySection />
      <DownloadsLinksSection />
    </>
  );
}
