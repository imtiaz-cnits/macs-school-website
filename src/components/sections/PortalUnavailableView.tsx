"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowLeft, RefreshCw } from "lucide-react";
import { BrandEmblem } from "@/components/layout/BrandEmblem";
import { Container } from "@/components/ui/Container";
import { StudentPortalSceneBg } from "./StudentPortalSceneBg";
import { useSiteUI } from "@/context/SiteUIContext";

export function PortalUnavailableView() {
  const router = useRouter();
  const { language } = useSiteUI();
  const isBn = language === "bn";

  return (
    <section className="relative min-h-screen bg-slate-50 flex items-center justify-center py-12">
      <StudentPortalSceneBg />
      <Container className="relative z-10 w-full">
        <div className="max-w-lg mx-auto bg-white/95 backdrop-blur-md rounded-3xl border border-emerald-brand-200/80 shadow-card p-6 sm:p-8 text-center space-y-5">
          <div className="flex justify-center">
            <BrandEmblem sizeClass="w-12 h-12" />
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-brand-50 border border-amber-brand-300/80 text-amber-brand-800 text-xs font-bold">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>
              {isBn ? "সংযোগ সাময়িকভাবে বিচ্ছিন্ন" : "Temporarily Unavailable"}
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="font-heading text-xl sm:text-2xl font-extrabold text-slate-900">
              {isBn
                ? "শিক্ষার্থী পোর্টাল লোড করা যাচ্ছে না"
                : "Unable to Load Student Portal"}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {isBn
                ? "বিদ্যালয়ের পোর্টাল সার্ভারের সাথে সংযোগ স্থাপনে সাময়িক সমস্যা হচ্ছে। আপনার সেশন নিরাপদ রয়েছে — অনুগ্রহ করে কয়েক মুহূর্ত পর পুনরায় চেষ্টা করুন।"
                : "We are experiencing a brief connection issue with the school portal service. Your session remains safe — please try again in a moment."}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => router.refresh()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white font-heading font-bold text-xs sm:text-sm shadow-sm transition cursor-pointer"
            >
              <RefreshCw className="w-4 h-4 text-amber-brand-300" />
              <span>{isBn ? "পুনরায় চেষ্টা করুন" : "Try Again"}</span>
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-emerald-brand-50 text-emerald-brand-900 border border-slate-200 font-heading font-bold text-xs sm:text-sm transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{isBn ? "ওয়েবসাইটে ফিরে যান" : "Back to Website"}</span>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
