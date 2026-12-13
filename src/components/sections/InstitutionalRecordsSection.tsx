"use client";

import { useMemo, useState } from "react";
import type { StaticImageData } from "next/image";
import { ArrowRight, BookOpen } from "lucide-react";
import principalPhoto from "@/assets/leadership/principal.jpg";
import ictPhoto from "@/assets/leadership/ict.jpg";
import { Container } from "@/components/ui/Container";
import { Modal } from "@/components/ui/Modal";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { TabList, type TabOption } from "@/components/ui/TabList";
import { LeadershipCardSceneBg } from "./LeadershipCardSceneBg";
import { useSiteUI } from "@/context/SiteUIContext";
import { LEADERSHIP_PROFILES, tText } from "@/data/siteData";
import type { MessageTabKey } from "@/types";

const LEADER_PHOTO_MAP: Record<MessageTabKey, StaticImageData> = {
  principal: principalPhoto,
  ict: ictPhoto,
};

export function InstitutionalRecordsSection() {
  const {
    language,
    activeMessageTab,
    setActiveMessageTab,
    registerNavSection,
  } = useSiteUI();

  const [isMessageModalOpen, setIsMessageModalOpen] = useState(false);
  const isBn = language === "bn";

  const messageTabs: TabOption<MessageTabKey>[] = useMemo(
    () =>
      LEADERSHIP_PROFILES.map((item) => ({
        key: item.key,
        label: tText(item.tabLabel, language),
      })),
    [language],
  );

  const activeLeader = useMemo(
    () =>
      LEADERSHIP_PROFILES.find((item) => item.key === activeMessageTab) ??
      LEADERSHIP_PROFILES[0],
    [activeMessageTab],
  );

  return (
    <section
      ref={(el) => registerNavSection("institutional-records", "info", el)}
      id="institutional-records"
      className="scroll-mt-[114px] sm:scroll-mt-[110px] py-7 sm:py-12 bg-white border-y border-slate-200/70"
    >
      <Container>
        {/* Leadership Messages (Principal & ICT Cell) */}
        <ScrollReveal variant="up">
          <div className="bg-slate-50 rounded-2xl sm:rounded-3xl border border-slate-200/80 overflow-hidden shadow-card">
            <div className="bg-white p-3 sm:p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
              <TabList
                tabs={messageTabs}
                activeTab={activeMessageTab}
                onChange={setActiveMessageTab}
              />
            </div>

            <div
              key={activeLeader.key}
              className="p-4 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-center animate-fade-in"
            >
              {/* Profile Card Box with Circular Portrait Photo & Subtle Animated Background */}
              <div
                className={`relative overflow-hidden lg:col-span-4 bg-gradient-to-br ${activeLeader.cardGradient} rounded-2xl p-5 sm:p-6 text-white text-center space-y-3 shadow-lg border border-emerald-brand-700/40`}
              >
                <LeadershipCardSceneBg />

                <div className="relative z-10 w-32 h-32 sm:w-40 sm:h-40 rounded-full p-1.5 mx-auto bg-gradient-to-tr from-amber-brand-400 via-amber-brand-300 to-emerald-300 shadow-xl shadow-emerald-brand-950/40 ring-4 ring-white/15">
                  <div className="relative w-full h-full rounded-full overflow-hidden bg-emerald-brand-50">
                    <OptimizedImage
                      src={
                        activeLeader.photoUrl ??
                        LEADER_PHOTO_MAP[activeLeader.key]
                      }
                      alt={tText(activeLeader.name, language)}
                      fill
                      placeholder={activeLeader.photoUrl ? undefined : "blur"}
                      sizes="160px"
                      className="object-cover object-center"
                    />
                  </div>
                </div>

                <div className="relative z-10">
                  <span className="inline-block px-3 py-0.5 rounded-full bg-amber-brand-500 text-slate-950 font-heading text-xs font-bold shadow-sm">
                    {tText(activeLeader.badge, language)}
                  </span>
                  <h3 className="font-heading text-xl font-bold mt-2 drop-shadow-xs">
                    {tText(activeLeader.name, language)}
                  </h3>
                  <p className="text-xs text-emerald-100/95 mt-0.5">
                    {tText(activeLeader.qualification, language)}
                  </p>
                  <p className="text-xs text-emerald-200/90 mt-0.5">
                    {tText(activeLeader.institution, language)}
                  </p>
                </div>
              </div>

              {/* Message Content */}
              <div className="lg:col-span-8 space-y-3.5 text-slate-700 text-sm sm:text-[15px] leading-relaxed">
                <h4 className="font-heading text-xl font-bold text-emerald-brand-900">
                  {tText(activeLeader.heading, language)}
                </h4>
                <p>{tText(activeLeader.quote, language)}</p>

                {activeLeader.fullMessage &&
                  activeLeader.fullMessage.length > 0 && (
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => setIsMessageModalOpen(true)}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white font-heading text-xs sm:text-sm font-bold shadow-sm hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                      >
                        <BookOpen className="w-4 h-4 text-amber-brand-300" />
                        <span>{isBn ? "বিস্তারিত পড়ুন" : "Read More"}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                <p className="text-xs text-slate-500 pt-2.5 border-t border-slate-200">
                  {tText(activeLeader.signature, language)}
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </Container>

      {/* Simple Full Message Modal (Read More) */}
      {activeLeader.fullMessage && activeLeader.fullMessage.length > 0 && (
        <Modal
          isOpen={isMessageModalOpen}
          onClose={() => setIsMessageModalOpen(false)}
          title={tText(activeLeader.heading, language)}
          subtitle={`${tText(activeLeader.name, language)} · ${tText(activeLeader.badge, language)}`}
          icon={<BookOpen className="w-5 h-5 text-amber-brand-400" />}
          maxWidth="2xl"
          footer={
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs text-slate-500 truncate">
                {tText(activeLeader.institution, language)}
              </span>
              <button
                type="button"
                onClick={() => setIsMessageModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white font-heading font-bold text-xs sm:text-sm transition-colors cursor-pointer shrink-0"
              >
                {isBn ? "বন্ধ করুন" : "Close"}
              </button>
            </div>
          }
        >
          <div className="p-5 sm:p-6 max-h-[72vh] overflow-y-auto space-y-4">
            <div className="flex items-center gap-3.5 pb-4 border-b border-slate-200">
              <div className="relative w-14 h-14 rounded-full overflow-hidden ring-2 ring-emerald-brand-600/30 shrink-0 bg-emerald-brand-50">
                <OptimizedImage
                  src={
                    activeLeader.photoUrl ?? LEADER_PHOTO_MAP[activeLeader.key]
                  }
                  alt={tText(activeLeader.name, language)}
                  fill
                  placeholder={activeLeader.photoUrl ? undefined : "blur"}
                  sizes="56px"
                  className="object-cover object-center"
                />
              </div>
              <div className="min-w-0">
                <h4 className="font-heading text-base font-bold text-slate-900 truncate">
                  {tText(activeLeader.name, language)}
                </h4>
                <p className="text-xs text-slate-600 truncate">
                  {tText(activeLeader.qualification, language)}
                </p>
              </div>
            </div>

            <div className="space-y-3.5 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
              {activeLeader.fullMessage.map((para, idx) => (
                <p key={idx}>{tText(para, language)}</p>
              ))}
            </div>

            <p className="text-xs font-medium text-slate-500 pt-3 border-t border-slate-200">
              {tText(activeLeader.signature, language)}
            </p>
          </div>
        </Modal>
      )}
    </section>
  );
}
