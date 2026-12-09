"use client";

import { useMemo } from "react";
import {
  Atom,
  BookOpenCheck,
  Building2,
  Calendar,
  Clock,
  Maximize2,
  PlayCircle,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { TabList, type TabOption } from "@/components/ui/TabList";
import { useSiteUI } from "@/context/SiteUIContext";
import { GALLERY_ITEMS, UI_LABELS, tText } from "@/data/siteData";
import type { GalleryCategory, GalleryItem } from "@/types";

function GalleryWaterMarkIcon({ icon }: { icon: GalleryItem["icon"] }) {
  const iconClass =
    "w-24 h-24 text-white/10 absolute -right-3 -bottom-3 pointer-events-none group-hover:scale-110 transition-transform duration-300";

  switch (icon) {
    case "atom":
      return <Atom className={iconClass} />;
    case "book-open-check":
      return <BookOpenCheck className={iconClass} />;
    case "building-2":
      return <Building2 className={iconClass} />;
    case "play-circle":
      return <PlayCircle className={iconClass} />;
  }
}

export function GallerySection() {
  const {
    activeGalleryCat,
    setActiveGalleryCat,
    openGalleryModal,
    language,
    registerNavSection,
  } = useSiteUI();

  const galleryTabs: TabOption<GalleryCategory>[] = useMemo(
    () => [
      { key: "all", label: tText(UI_LABELS.gallery.tabAll, language) },
      { key: "photo", label: tText(UI_LABELS.gallery.tabPhoto, language) },
      { key: "video", label: tText(UI_LABELS.gallery.tabVideo, language) },
    ],
    [language],
  );

  const filteredItems = useMemo(() => {
    const withIndices = GALLERY_ITEMS.map((item, globalIndex) => ({
      item,
      globalIndex,
    }));
    if (activeGalleryCat === "all") return withIndices;
    return withIndices.filter(
      ({ item }) => item.category === activeGalleryCat,
    );
  }, [activeGalleryCat]);

  return (
    <section
      ref={(el) => registerNavSection("gallery", "gallery", el)}
      id="gallery-section"
      className="scroll-mt-[114px] sm:scroll-mt-[110px] py-7 sm:py-12 lg:py-16"
    >
      <Container>
        <ScrollReveal variant="up">
          <SectionHeader
            badge={tText(UI_LABELS.gallery.badge, language)}
            title={tText(UI_LABELS.gallery.heading, language)}
            className="mb-5 sm:mb-8"
            action={
              <TabList
                tabs={galleryTabs}
                activeTab={activeGalleryCat}
                onChange={setActiveGalleryCat}
                inactiveVariant="white"
              />
            }
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {filteredItems.map(({ item, globalIndex }, cardIdx) => (
            <ScrollReveal
              key={item.id}
              variant="up"
              delay={
                cardIdx === 0
                  ? 0
                  : cardIdx === 1
                    ? 75
                    : cardIdx === 2
                      ? 150
                      : 225
              }
            >
              <button
                type="button"
                onClick={() => openGalleryModal(globalIndex)}
                className={`w-full text-left cursor-pointer group rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-br ${item.bg} p-4 sm:p-6 text-white aspect-[16/10] sm:aspect-[16/11] flex flex-col justify-between relative shadow-card hover:shadow-xl hover:-translate-y-1 transition-all duration-300`}
              >
                <div className="flex items-center justify-between w-full z-10">
                  <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm text-xs font-semibold">
                    {tText(item.catName, language)}
                  </span>
                  <span className="w-9 h-9 rounded-full bg-white/15 group-hover:bg-amber-brand-500 group-hover:text-slate-950 flex items-center justify-center transition-colors">
                    {item.category === "video" ? (
                      <PlayCircle className="w-4 h-4" />
                    ) : (
                      <Maximize2 className="w-4 h-4" />
                    )}
                  </span>
                </div>

                <div className="z-10 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-emerald-200/95">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-amber-brand-300" />
                      <span>{tText(item.date, language)}</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3 text-amber-brand-300" />
                      <span>{tText(item.time, language)}</span>
                    </span>
                  </div>
                  <h3 className="font-heading text-base sm:text-lg font-bold leading-snug line-clamp-2">
                    {tText(item.title, language)}
                  </h3>
                </div>

                <GalleryWaterMarkIcon icon={item.icon} />
              </button>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
