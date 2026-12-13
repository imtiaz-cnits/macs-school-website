"use client";

import { useState, type MouseEvent } from "react";
import { usePathname } from "next/navigation";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LiveVisitorCounter } from "./LiveVisitorCounter";
import { useSiteUI } from "@/context/SiteUIContext";
import { SITE_INFO, UI_LABELS, tText } from "@/data/siteData";
import { getCurrentYear } from "@/lib/dateUtils";

export function SiteFooter() {
  const pathname = usePathname();
  const { openInfoModal, language } = useSiteUI();
  const [torch, setTorch] = useState({ x: 700, y: 85, active: false });

  if (pathname === "/login" || pathname.startsWith("/portal")) return null;

  const currentYear = getCurrentYear();
  const isBn = language === "bn";
  const displayBrandName = isBn
    ? SITE_INFO.name.bn
    : SITE_INFO.name.en.toUpperCase();

  const handleTorchMove = (e: MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = ((e.clientX - rect.left) / rect.width) * 1400;
    const y = ((e.clientY - rect.top) / rect.height) * 175;
    setTorch({ x, y, active: true });
  };

  return (
    <footer
      id="footer-contact"
      className="print:hidden relative overflow-hidden scroll-mt-[114px] sm:scroll-mt-[110px] bg-slate-950 text-slate-300 pt-8 pb-0 sm:pt-14 sm:pb-0 border-t border-emerald-brand-900/60"
    >
      {/* Animated Ambient Gradient Glow Orbs & Subtle Grid Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden"
      >
        {/* Left Drifting Emerald-Indigo Luminous Glow */}
        <div className="absolute -top-28 -left-24 w-[420px] h-[420px] sm:w-[540px] sm:h-[540px] rounded-full bg-gradient-to-br from-emerald-brand-700/35 via-emerald-brand-500/20 to-transparent blur-3xl animate-footer-orb" />
        {/* Right Drifting Teal-Emerald Luminous Glow */}
        <div className="absolute top-12 -right-24 w-[380px] h-[380px] sm:w-[520px] sm:h-[520px] rounded-full bg-gradient-to-tl from-teal-500/30 via-emerald-brand-600/20 to-transparent blur-3xl animate-footer-orb-alt" />
        {/* Soft Center Warm Amber Accent Shimmer */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[340px] h-[220px] sm:w-[560px] sm:h-[260px] rounded-full bg-gradient-to-t from-amber-brand-500/15 via-emerald-brand-600/10 to-transparent blur-3xl animate-footer-orb [animation-delay:-6s]" />
        {/* Ultra-Faint Architectural Grid Lines */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.045]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="footerGridPattern"
              width="56"
              height="56"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 56 0 L 0 0 0 56"
                fill="none"
                stroke="#A7F3D0"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#footerGridPattern)" />
        </svg>
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 pb-7 sm:pb-10 border-b border-white/10">
          {/* Col 1: Campus Address & Live Google Map Embed */}
          <div className="space-y-3">
            <h4 className="font-heading text-white font-bold text-base">
              {tText(UI_LABELS.footer.locationHeading, language)}
            </h4>
            <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 p-3 space-y-3">
              <div className="h-36 rounded-xl overflow-hidden border border-emerald-brand-800/50 bg-slate-800">
                <iframe
                  title="MACS School & College, Jalalpur, Pabna Map"
                  src={SITE_INFO.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
              <a
                href={SITE_INFO.mapDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 px-3 rounded-xl bg-emerald-brand-800 hover:bg-emerald-brand-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>{tText(UI_LABELS.footer.openMapBtn, language)}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Col 2: যোগাযোগ / Contact */}
          <div className="space-y-3">
            <h4 className="font-heading text-white font-bold text-base">
              {tText(UI_LABELS.footer.contactHeading, language)}
            </h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-brand-400 shrink-0 mt-1" />
                <span>{tText(SITE_INFO.location, language)}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-brand-400 shrink-0" />
                <a
                  href={SITE_INFO.primaryPhoneHref}
                  className="hover:text-amber-brand-400 transition-colors"
                >
                  {tText(SITE_INFO.phones, language)}
                </a>
              </li>
              <li className="flex items-center gap-2.5 font-english-secondary">
                <Mail className="w-4 h-4 text-amber-brand-400 shrink-0" />
                <a
                  href={SITE_INFO.emailHref}
                  className="hover:text-amber-brand-400 transition-colors"
                >
                  {SITE_INFO.email}
                </a>
              </li>
            </ul>
            <div className="pt-1 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  openInfoModal({
                    title: isBn ? "অভিযোগ নিষ্পত্তি ডেস্ক" : "Grievance Redress Desk",
                    description: isBn
                      ? "শিক্ষার্থী, অভিভাবক ও দর্শনার্থীদের যেকোনো পরামর্শ বা অভিযোগ জানাতে সরাসরি ০১৮৯৬-২২০২৯৯ নম্বরে যোগাযোগ করুন অথবা macsschoolandcollege@gmail.com ঠিকানায় ইমেইল করুন।"
                      : "For any suggestion or grievance, please contact 01896-220299 directly or email macsschoolandcollege@gmail.com.",
                  })
                }
                className="text-xs px-2.5 py-1 rounded-lg bg-slate-900 text-amber-brand-400 hover:bg-slate-800 transition-colors cursor-pointer"
              >
                {tText(UI_LABELS.footer.complaintBtn, language)}
              </button>
              <button
                type="button"
                onClick={() =>
                  openInfoModal({
                    title: isBn ? "তথ্য সেবা ডেস্ক" : "Information Service Desk",
                    description: isBn
                      ? "ভর্তি, ফলাফল, প্রত্যয়নপত্র ও প্রশাসনিক তথ্য সহায়তার জন্য অফিস চলাকালীন সকাল ৯টা থেকে বিকাল ৪টা পর্যন্ত তথ্য সেবা ডেস্ক খোলা থাকে।"
                      : "The information service desk is open from 9:00 AM to 4:00 PM on working days for admission, result, and administrative inquiries.",
                  })
                }
                className="text-xs px-2.5 py-1 rounded-lg bg-slate-900 text-emerald-400 hover:bg-slate-800 transition-colors cursor-pointer"
              >
                {tText(UI_LABELS.footer.infoDeskBtn, language)}
              </button>
            </div>
          </div>

          {/* Col 3: প্রতিষ্ঠানের তথ্য / Institution Details */}
          <div className="space-y-3">
            <h4 className="font-heading text-white font-bold text-base">
              {tText(UI_LABELS.footer.instInfoHeading, language)}
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-center justify-between bg-slate-900/90 px-3 py-2 rounded-lg">
                <span>{tText(UI_LABELS.footer.estLabel, language)}</span>
                <span className="font-semibold text-white">
                  {tText(SITE_INFO.establishedYear, language)}
                </span>
              </li>
              <li className="flex items-center justify-between bg-slate-900/90 px-3 py-2 rounded-lg">
                <span>{tText(UI_LABELS.footer.codeLabel, language)}</span>
                <span className="font-english font-bold text-emerald-400">
                  {SITE_INFO.instituteCode}
                </span>
              </li>
              <li className="flex items-center justify-between bg-slate-900/90 px-3 py-2 rounded-lg">
                <span>{tText(UI_LABELS.footer.eiinLabel, language)}</span>
                <span className="font-english text-slate-300">-</span>
              </li>
              <li className="flex items-center justify-between bg-slate-900/90 px-3 py-2 rounded-lg">
                <span>
                  {tText(UI_LABELS.footer.schoolCollegeCodeLabel, language)}
                </span>
                <span className="font-english text-slate-300">- / -</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Live Dynamic Cross-Device Visitor Counter */}
          <div className="space-y-3">
            <h4 className="font-heading text-white font-bold text-base">
              {tText(UI_LABELS.footer.visitorHeading, language)}
            </h4>
            <LiveVisitorCounter />
          </div>
        </div>

        {/* Copyright Row ABOVE the Giant Brand Name */}
        <div className="py-5 border-b border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-3 text-xs text-slate-400 text-center sm:text-left">
          <p className="font-english-secondary text-center sm:text-left">
            Copyright © {currentYear} MACS School &amp; College. All Rights
            Reserved
          </p>
          <p className="font-english-secondary text-slate-400 text-center sm:text-right">
            Developed by{" "}
            <a
              href={SITE_INFO.developerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-english font-extrabold text-amber-brand-400 hover:text-amber-brand-300 underline decoration-amber-brand-400/60 underline-offset-4 transition-colors"
            >
              {SITE_INFO.developerName}
            </a>
          </p>
        </div>

        {/* Full-Width Stretched Subtle Dark Brand Name at Very Bottom with Torch-Light Hover Spotlight */}
        <div className="relative pt-3 sm:pt-5 pb-0 overflow-hidden select-none">
          <svg
            viewBox="0 0 1400 175"
            onMouseMove={handleTorchMove}
            onMouseEnter={handleTorchMove}
            onMouseLeave={() => setTorch((prev) => ({ ...prev, active: false }))}
            className="w-full h-auto block cursor-crosshair"
            role="img"
            aria-label={displayBrandName}
          >
            <defs>
              {/* Subtle Moody Dark Charcoal Gradient (Matches 1st reference image) */}
              <linearGradient id="footerBrandBaseGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#334155" stopOpacity="0.62" />
                <stop offset="52%" stopColor="#1E293B" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#020617" stopOpacity="0.06" />
              </linearGradient>

              {/* Torch-Illuminated Bright Text Gradient */}
              <linearGradient id="footerBrandLitGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
                <stop offset="58%" stopColor="#A7F3D0" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#FBBF24" stopOpacity="0.55" />
              </linearGradient>

              {/* Dynamic Radial Torch Beam Mask */}
              <radialGradient
                id="footerTorchMaskGrad"
                gradientUnits="userSpaceOnUse"
                cx={torch.x}
                cy={torch.y}
                r="245"
              >
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
                <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0.82" />
                <stop offset="78%" stopColor="#FFFFFF" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </radialGradient>

              {/* Soft Ambient Torch Glow Backdrop */}
              <radialGradient
                id="footerTorchAuraGrad"
                gradientUnits="userSpaceOnUse"
                cx={torch.x}
                cy={torch.y}
                r="260"
              >
                <stop offset="0%" stopColor="#10B981" stopOpacity="0.22" />
                <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#020617" stopOpacity="0" />
              </radialGradient>

              <mask id="footerTorchMask">
                <rect
                  x="0"
                  y="0"
                  width="1400"
                  height="175"
                  fill="url(#footerTorchMaskGrad)"
                />
              </mask>
            </defs>

            {/* Subtle Torch Glow Halo on Hover */}
            <rect
              x="0"
              y="0"
              width="1400"
              height="175"
              fill="url(#footerTorchAuraGrad)"
              className={`transition-opacity duration-300 pointer-events-none ${
                torch.active ? "opacity-100" : "opacity-0"
              }`}
            />

            {/* Layer 1: Always-Visible Subtle Dark Watermark Stretched Full Container Width */}
            <text
              x="700"
              y="142"
              textAnchor="middle"
              textLength="1392"
              lengthAdjust="spacingAndGlyphs"
              fill="url(#footerBrandBaseGrad)"
              fontSize={isBn ? "132" : "116"}
              fontWeight="900"
              letterSpacing={isBn ? "0" : "-2"}
              className={isBn ? "font-heading" : "font-english"}
            >
              {displayBrandName}
            </text>

            {/* Layer 2: Torch-Light Spotlight Revealed Text on Hover */}
            <g
              mask="url(#footerTorchMask)"
              className={`transition-opacity duration-300 pointer-events-none ${
                torch.active ? "opacity-100" : "opacity-0"
              }`}
            >
              <text
                x="700"
                y="142"
                textAnchor="middle"
                textLength="1392"
                lengthAdjust="spacingAndGlyphs"
                fill="url(#footerBrandLitGrad)"
                stroke="#34D399"
                strokeOpacity="0.35"
                strokeWidth="1.2"
                fontSize={isBn ? "132" : "116"}
                fontWeight="900"
                letterSpacing={isBn ? "0" : "-2"}
                className={isBn ? "font-heading" : "font-english"}
              >
                {displayBrandName}
              </text>
            </g>
          </svg>

          {/* Subtle Bottom Dark Fade Overlay Veil */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[36%] bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
        </div>
      </Container>
    </footer>
  );
}
