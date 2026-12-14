"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Copy,
  ExternalLink,
  FilePenLine,
  Headphones,
  HelpCircle,
  Home,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  PhoneCall,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SearchableSelect } from "@/components/ui/SearchableSelect";
import { ModernDatePicker } from "@/components/ui/ModernDatePicker";
import { ContactHeroSceneBg } from "./ContactHeroSceneBg";
import { useSiteUI } from "@/context/SiteUIContext";
import { SITE_INFO, UI_LABELS, tText } from "@/data/siteData";
import type { SelectOption } from "@/types";

export function ContactPageClient() {
  const { language, openAdmissionModal } = useSiteUI();
  const isBn = language === "bn";

  // 6 options -> SearchableSelect automatically enables search filter (> 5 rule)
  const departmentOptions: SelectOption[] = useMemo(
    () => [
      {
        value: "admission",
        label: isBn
          ? "ভর্তি সংক্রান্ত তথ্য (প্লে–৯ম শ্রেণি)"
          : "Admission Inquiry (Play–Class 9)",
      },
      {
        value: "results",
        label: isBn ? "ফলাফল, মার্কশিট ও পরীক্ষা শাখা" : "Results, Marksheet & Exams",
      },
      {
        value: "principal-office",
        label: isBn ? "অধ্যক্ষের কার্যালয় ও প্রশাসন" : "Principal's Office & Administration",
      },
      {
        value: "guardian-desk",
        label: isBn ? "অভিভাবক পরামর্শ ও অভিযোগ ডেস্ক" : "Guardian Feedback & Grievance Desk",
      },
      {
        value: "fees-accounts",
        label: isBn ? "বেতন, ফি ও হিসাব শাখা" : "Tuition Fees & Accounts Office",
      },
      {
        value: "ict-portal",
        label: isBn ? "আইসিটি সেল ও অনলাইন পোর্টাল সহায়তা" : "ICT Cell & Portal Support",
      },
    ],
    [isBn],
  );

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("admission");
  const [visitDate, setVisitDate] = useState("");
  const [message, setMessage] = useState("");
  const [formError, setFormError] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedTicket, setSubmittedTicket] = useState<string | null>(null);
  const [copiedTicket, setCopiedTicket] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const departmentsDirectory = useMemo(
    () => [
      {
        id: "principal",
        title: isBn ? "অধ্যক্ষের কার্যালয় ও প্রশাসন" : "Principal's Office & Admin",
        person: isBn
          ? "নুরুল ইসলাম (প্রিন্সিপাল)"
          : "Nurul Islam (Principal)",
        phone: isBn ? "০১৮৯৬-২২০২৯৯" : "01896-220299",
        phoneHref: "tel:01896220299",
        hours: isBn ? "শনি–বৃহঃ • সকাল ৯:৩০ – বিকাল ৩:৩০" : "Sat–Thu • 9:30 AM – 3:30 PM",
      },
      {
        id: "admission",
        title: isBn ? "ভর্তি ও একাডেমিক তথ্য ডেস্ক" : "Admission & Academic Desk",
        person: isBn ? "একাডেমিক সমন্বয়ক ও ভর্তি কমিটি" : "Academic Coordinator & Admission Desk",
        phone: isBn ? "০১৮৯৬-২২০৩০০" : "01896-220300",
        phoneHref: "tel:01896220300",
        hours: isBn ? "শনি–বৃহঃ • সকাল ৯:০০ – বিকাল ৪:০০" : "Sat–Thu • 9:00 AM – 4:00 PM",
      },
      {
        id: "ict",
        title: isBn ? "পরীক্ষা নিয়ন্ত্রক ও আইসিটি সেল" : "Exam Control & ICT Cell",
        person: isBn ? "ডিজিটাল রেজাল্ট ও পোর্টাল সাপোর্ট" : "Digital Results & Portal Support",
        phone: SITE_INFO.email,
        phoneHref: SITE_INFO.emailHref,
        hours: isBn ? "ইমেইল ও অনলাইন সাপোর্ট ২৪/৭" : "Email & Online Support 24/7",
      },
    ],
    [isBn],
  );

  const faqs = useMemo(
    () => [
      {
        q: isBn
          ? "নতুন শিক্ষাবর্ষে ভর্তির জন্য কীভাবে আবেদন করতে হবে?"
          : "How can I apply for admission in the new academic session?",
        a: isBn
          ? "ওয়েবসাইটের উপরের \"অনলাইন ফর্মফিলাপ\" বাটনে ক্লিক করে প্লে থেকে নবম শ্রেণির ভর্তি ফর্ম অনলাইনে পূরণ করা যায়। এছাড়া অফিস চলাকালীন সরাসরি ক্যাম্পাস থেকেও ফর্ম সংগ্রহ করা যাবে।"
          : "Click the \"Online Form Fill-up\" button in the header to apply online for Play to Class 9, or collect an offline form directly from the campus office during office hours.",
      },
      {
        q: isBn
          ? "প্রতিষ্ঠানের অফিস সময়সূচি ও সাপ্তাহিক ছুটি কবে?"
          : "What are the campus office hours and weekly holidays?",
        a: isBn
          ? "শনিবার থেকে বৃহস্পতিবার প্রতিদিন সকাল ৯:০০টা থেকে বিকাল ৪:০০টা পর্যন্ত অফিস ও তথ্য সেবা ডেস্ক খোলা থাকে। শুক্রবার এবং সরকারি ছুটির দিনগুলোতে প্রতিষ্ঠান বন্ধ থাকে।"
          : "Our administrative office and help desk are open Saturday through Thursday from 9:00 AM to 4:00 PM. The campus remains closed on Fridays and public holidays.",
      },
      {
        q: isBn
          ? "শিক্ষার্থীদের পরীক্ষার ফলাফল ও মার্কশিট কীভাবে দেখবো?"
          : "How can students and guardians check exam results and marksheets?",
        a: isBn
          ? "হোমপেজের \"ডায়নামিক ফলাফল অনুসন্ধান\" সেকশনে গিয়ে প্রকাশিত পরীক্ষা, শ্রেণি, শাখা (প্রযোজ্য হলে) এবং রোল নম্বর অথবা শিক্ষার্থী আইডি দিয়ে তাৎক্ষণিকভাবে অফিশিয়াল একাডেমিক প্রগ্রেস রিপোর্ট PDF দেখা ও ডাউনলোড করা যাবে।"
          : "Visit the \"Dynamic Result Search\" section on the homepage, select the published term exam, class, section (if applicable), and enter your Roll Number or Student ID to view and download the official Academic Progress Report PDF.",
      },
      {
        q: isBn
          ? "বেতন ও অন্যান্য ফি কি মোবাইল ব্যাংকিংয়ে পরিশোধ করা যায়?"
          : "Can tuition and session fees be paid via mobile banking?",
        a: isBn
          ? "হ্যাঁ, শিক্ষার্থীর আইডি ব্যবহার করে বিকাশ, নগদ ও রকেটের মাধ্যমে অথবা সরাসরি প্রতিষ্ঠানের হিসাব শাখায় টিউশন ও সেশন ফি পরিশোধ করা যায়।"
          : "Yes, tuition and session fees can be paid conveniently via bKash, Nagad, and Rocket using the Student ID, or directly at the campus accounts desk.",
      },
      {
        q: isBn
          ? "জরুরি নোটিশ ও ক্যাম্পাস আপডেট সবার আগে কীভাবে পাবো?"
          : "How can guardians receive urgent notices and campus updates instantly?",
        a: isBn
          ? "ওয়েবসাইটের নোটিশ বোর্ড নিয়মিত দেখুন এবং প্রতিষ্ঠানের অফিশিয়াল হোয়াটসঅ্যাপ গ্রুপে যুক্ত থাকুন—সকল জরুরি বিজ্ঞপ্তি, রুটিন ও ছুটির আপডেট সাথে সাথেই জানানো হয়।"
          : "Check our Notice Board regularly and join the official MACS School & College WhatsApp group to get immediate alerts on notices, routines, and holidays.",
      },
    ],
    [isBn],
  );

  const handleCopyEmail = () => {
    try {
      navigator.clipboard.writeText(SITE_INFO.email);
    } catch {
      // Fallback ignored gracefully
    }
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleCopyTicket = () => {
    if (!submittedTicket) return;
    try {
      navigator.clipboard.writeText(submittedTicket);
    } catch {
      // Fallback ignored gracefully
    }
    setCopiedTicket(true);
    setTimeout(() => setCopiedTicket(false), 2200);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (fullName.trim().length < 2 || !phone.trim() || message.trim().length < 5) {
      setFormError(
        isBn
          ? "অনুগ্রহ করে আপনার পূর্ণ নাম, সঠিক মোবাইল নম্বর এবং বিস্তারিত বার্তা পূরণ করুন।"
          : "Please enter your full name, valid mobile number, and message.",
      );
      return;
    }

    setFormError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        credentials: "same-origin",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          fullName: fullName.trim(),
          mobile: phone.trim(),
          email: email.trim() || null,
          department,
          preferredVisitDate: visitDate.trim() || null,
          message: message.trim(),
          locale: language,
          website_hp: honeypot,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        referenceId?: string;
        error?: string;
        code?: string;
        retryAfterSeconds?: number;
      } | null;

      if (!response.ok || !data?.referenceId) {
        if (response.status === 429) {
          setFormError(
            isBn
              ? "অল্প সময়ে একাধিক বার্তা পাঠানো হয়েছে। অনুগ্রহ করে কিছুক্ষণ পর আবার চেষ্টা করুন।"
              : "Too many messages submitted recently. Please wait a moment and try again.",
          );
        } else if (data?.code === "CONTACT_INVALID_MOBILE") {
          setFormError(
            isBn
              ? "অনুগ্রহ করে সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (যেমন: 017XXXXXXXX)।"
              : "Please enter a valid 11-digit Bangladeshi mobile number (e.g. 017XXXXXXXX).",
          );
        } else {
          setFormError(
            data?.error ??
              (isBn
                ? "বার্তা পাঠানো যায়নি। অনুগ্রহ করে তথ্য যাচাই করে আবার চেষ্টা করুন।"
                : "Could not send your message. Please check your details and try again."),
          );
        }
        return;
      }

      setSubmittedTicket(data.referenceId);
    } catch {
      setFormError(
        isBn
          ? "সার্ভারের সাথে সংযোগ স্থাপন করা যাচ্ছে না। অনুগ্রহ করে কিছুক্ষণ পর চেষ্টা করুন অথবা অফিসে কল করুন।"
          : "Unable to reach the server right now. Please try again shortly or call the school office.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFullName("");
    setPhone("");
    setEmail("");
    setVisitDate("");
    setMessage("");
    setHoneypot("");
    setFormError("");
    setSubmittedTicket(null);
    setCopiedTicket(false);
  };

  return (
    <main className="min-h-screen bg-slate-50">
      {/* 1. UNIQUE ANIMATED CONTACT HERO HEADER */}
      <section className="relative overflow-hidden bg-emerald-brand-950 text-white border-b border-emerald-brand-800">
        <ContactHeroSceneBg />

        <Container className="relative z-10 py-6 sm:py-10 lg:py-12 space-y-5 sm:space-y-7">
          {/* Breadcrumb */}
          <nav
            aria-label={isBn ? "ব্রেডক্রাম্ব" : "Breadcrumb"}
            className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-emerald-200"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1 hover:text-amber-brand-300 transition-colors"
            >
              <Home className="w-3.5 h-3.5" />
              <span>{tText(UI_LABELS.nav.home, language)}</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-emerald-400/70" />
            <span className="text-amber-brand-300 font-bold">
              {tText(UI_LABELS.nav.contact, language)}
            </span>
          </nav>

          {/* Hero Heading & CTA */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6">
            <div className="space-y-2.5 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 backdrop-blur-xs text-[11px] sm:text-xs font-semibold text-amber-brand-300">
                <Headphones className="w-3.5 h-3.5" />
                <span>
                  {isBn
                    ? "অফিশিয়াল যোগাযোগ ও তথ্য সহায়তা কেন্দ্র"
                    : "Official Contact & Campus Help Desk"}
                </span>
                <span className="text-emerald-300/70">•</span>
                <span className="font-english text-emerald-100">
                  {SITE_INFO.instituteCode}
                </span>
              </div>

              <h1 className="font-heading text-2xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-tight">
                {isBn
                  ? "আমাদের সাথে সরাসরি যোগাযোগ করুন"
                  : "Get in Touch With MACS School & College"}
              </h1>

              <p className="text-xs sm:text-base text-emerald-100/90 leading-relaxed max-w-2xl">
                {isBn
                  ? "ভর্তি, একাডেমিক কার্যক্রম, ফলাফল, প্রত্যয়নপত্র কিংবা যেকোনো পরামর্শের জন্য সরাসরি আমাদের ক্যাম্পাস অফিসে যোগাযোগ করুন অথবা অনলাইনে বার্তা পাঠান।"
                  : "Reach out to our campus office for admissions, academic inquiries, examination results, certificates, or guardian feedback—online or in person."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={openAdmissionModal}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-amber-brand-500 hover:bg-amber-brand-400 text-slate-950 font-heading font-bold text-xs sm:text-sm shadow-md shadow-amber-brand-500/20 hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <FilePenLine className="w-4 h-4" />
                <span>{tText(UI_LABELS.nav.onlineForm, language)}</span>
              </button>
              <a
                href="#contact-campus-map"
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-heading font-bold text-xs sm:text-sm hover:-translate-y-0.5 transition-all"
              >
                <Navigation className="w-4 h-4 text-amber-brand-300" />
                <span>{isBn ? "ক্যাম্পাস ম্যাপ দেখুন" : "View Campus Map"}</span>
              </a>
            </div>
          </div>

          {/* 4 Interactive Quick-Contact Action Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
            <a
              href={SITE_INFO.primaryPhoneHref}
              className="group rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 hover:border-amber-brand-300/60 backdrop-blur-sm p-3.5 sm:p-4 flex items-center gap-3 transition-all duration-200 hover:-translate-y-0.5"
            >
              <span className="w-10 h-10 rounded-xl bg-amber-brand-500/20 border border-amber-brand-400/35 text-amber-brand-300 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <PhoneCall className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] text-emerald-200 font-semibold">
                  {isBn ? "সরাসরি ফোন করুন" : "Call Helpline"}
                </p>
                <p className="font-heading font-bold text-xs sm:text-sm text-white truncate mt-0.5">
                  {tText(SITE_INFO.phones, language)}
                </p>
              </div>
            </a>

            <a
              href={SITE_INFO.emailHref}
              className="group rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 hover:border-amber-brand-300/60 backdrop-blur-sm p-3.5 sm:p-4 flex items-center gap-3 transition-all duration-200 hover:-translate-y-0.5"
            >
              <span className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-400/35 text-sky-200 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Mail className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] text-emerald-200 font-semibold">
                  {isBn ? "অফিশিয়াল ইমেইল" : "Official Email"}
                </p>
                <p className="font-english font-bold text-xs sm:text-sm text-white truncate mt-0.5">
                  {SITE_INFO.email}
                </p>
              </div>
            </a>

            <a
              href={SITE_INFO.whatsappGroupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 hover:border-emerald-300/60 backdrop-blur-sm p-3.5 sm:p-4 flex items-center gap-3 transition-all duration-200 hover:-translate-y-0.5"
            >
              <span className="w-10 h-10 rounded-xl bg-emerald-400/20 border border-emerald-300/35 text-emerald-200 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <MessageCircle className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] text-emerald-200 font-semibold">
                  {isBn ? "হোয়াটসঅ্যাপ গ্রুপ" : "WhatsApp Group"}
                </p>
                <p className="font-heading font-bold text-xs sm:text-sm text-white truncate mt-0.5">
                  {isBn ? "তাৎক্ষণিক স্কুল আপডেট" : "Instant School Updates"}
                </p>
              </div>
            </a>

            <a
              href="#contact-campus-map"
              className="group rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 hover:border-amber-brand-300/60 backdrop-blur-sm p-3.5 sm:p-4 flex items-center gap-3 transition-all duration-200 hover:-translate-y-0.5"
            >
              <span className="w-10 h-10 rounded-xl bg-rose-500/20 border border-rose-400/35 text-rose-200 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <MapPin className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] text-emerald-200 font-semibold">
                  {isBn ? "ক্যাম্পাস ঠিকানা" : "Campus Address"}
                </p>
                <p className="font-heading font-bold text-xs sm:text-sm text-white truncate mt-0.5">
                  {tText(SITE_INFO.location, language)}
                </p>
              </div>
            </a>
          </div>
        </Container>
      </section>

      {/* 2. SPLIT INTERACTIVE MESSAGE FORM + CAMPUS DESK DIRECTORY */}
      <section className="py-7 sm:py-12">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            {/* Left (7 Cols): Interactive Contact Message Form */}
            <ScrollReveal variant="left" className="lg:col-span-7">
              <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-card p-5 sm:p-7 lg:p-8 space-y-5">
                <div className="space-y-1.5 border-b border-slate-100 pb-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-brand-50 text-emerald-brand-800 border border-emerald-brand-200 text-[11px] font-bold">
                    <Sparkles className="w-3.5 h-3.5 text-amber-brand-600" />
                    <span>
                      {isBn ? "অনলাইন বার্তা পাঠান" : "Send Online Inquiry"}
                    </span>
                  </span>
                  <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-slate-900">
                    {isBn
                      ? "আপনার প্রশ্ন বা পরামর্শ আমাদের জানান"
                      : "Write to Our Campus Administration"}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500">
                    {isBn
                      ? "নিচের ফর্মটি পূরণ করে পাঠালে সংশ্লিষ্ট বিভাগ থেকে দ্রুততম সময়ে আপনার সাথে যোগাযোগ করা হবে।"
                      : "Fill out the form below and the relevant department will get back to you promptly."}
                  </p>
                </div>

                {submittedTicket ? (
                  <div className="rounded-2xl bg-emerald-brand-50 border border-emerald-brand-200 p-6 sm:p-8 text-center space-y-4 animate-scale-in">
                    <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-brand-800 text-amber-brand-300 flex items-center justify-center shadow-md">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-heading text-xl font-extrabold text-emerald-brand-950">
                        {isBn
                          ? "আপনার বার্তা সফলভাবে গৃহীত হয়েছে!"
                          : "Your Message Has Been Received!"}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                        {isBn
                          ? "ম্যাকস স্কুল এন্ড কলেজের তথ্য সেবা ডেস্ক থেকে শীঘ্রই আপনার প্রদত্ত মোবাইল নম্বরে যোগাযোগ করা হবে।"
                          : "Our help desk at MACS School & College will respond to your inquiry shortly."}
                      </p>
                    </div>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-emerald-brand-200 text-xs sm:text-sm">
                      <span className="text-slate-500 font-semibold">
                        {isBn ? "রেফারেন্স আইডি:" : "Reference ID:"}
                      </span>
                      <span className="font-english font-extrabold text-emerald-brand-900">
                        {submittedTicket}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyTicket}
                        className="ml-1 inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-brand-50 hover:bg-emerald-brand-100 text-emerald-brand-800 text-[11px] font-bold transition cursor-pointer"
                      >
                        {copiedTicket ? (
                          <>
                            <Check className="w-3 h-3" />
                            <span>{isBn ? "কপি হয়েছে" : "Copied"}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>{isBn ? "কপি" : "Copy"}</span>
                          </>
                        )}
                      </button>
                    </div>
                    <div>
                      <button
                        type="button"
                        onClick={resetForm}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white font-heading font-bold text-xs sm:text-sm transition-colors cursor-pointer"
                      >
                        <span>
                          {isBn ? "নতুন বার্তা পাঠান" : "Send Another Message"}
                        </span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                      type="text"
                      name="website_hp"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="hidden"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-bold text-slate-600 mb-1.5"
                        >
                          {isBn ? "আপনার পূর্ণ নাম *" : "Full Name *"}
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder={
                            isBn ? "যেমন: মোঃ তানভীর আহমেদ" : "e.g. Md. Tanvir Ahmed"
                          }
                          className="w-full rounded-xl border border-slate-300 bg-slate-50 focus:bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-emerald-brand-700 focus:ring-2 focus:ring-emerald-brand-500/20 transition"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-bold text-slate-600 mb-1.5"
                        >
                          {isBn ? "মোবাইল নম্বর *" : "Mobile Number *"}
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder={
                            isBn ? "০১XXXXXXXXX" : "01XXXXXXXXX"
                          }
                          className="w-full rounded-xl border border-slate-300 bg-slate-50 focus:bg-white px-3.5 py-2.5 text-sm text-slate-900 font-english focus:outline-none focus:border-emerald-brand-700 focus:ring-2 focus:ring-emerald-brand-500/20 transition"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-bold text-slate-600 mb-1.5"
                        >
                          {isBn ? "ইমেইল ঠিকানা (ঐচ্ছিক)" : "Email Address (Optional)"}
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="example@gmail.com"
                          className="w-full rounded-xl border border-slate-300 bg-slate-50 focus:bg-white px-3.5 py-2.5 text-sm text-slate-900 font-english focus:outline-none focus:border-emerald-brand-700 focus:ring-2 focus:ring-emerald-brand-500/20 transition"
                        />
                      </div>

                      {/* 6 options -> SearchableSelect automatically shows search filter */}
                      <SearchableSelect
                        id="contact-department"
                        label={isBn ? "সংশ্লিষ্ট বিভাগ *" : "Inquiry Department *"}
                        options={departmentOptions}
                        value={department}
                        onChange={setDepartment}
                        searchPlaceholder={
                          isBn ? "বিভাগ খুঁজুন..." : "Search department..."
                        }
                      />
                    </div>

                    {/* Optional Preferred Visit Date using reusable ModernDatePicker */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <ModernDatePicker
                        id="contact-visit-date"
                        label={
                          isBn
                            ? "ক্যাম্পাস পরিদর্শনের সম্ভাব্য তারিখ (ঐচ্ছিক)"
                            : "Preferred Visit Date (Optional)"
                        }
                        value={visitDate}
                        onChange={setVisitDate}
                        minYear={2025}
                        maxYear={2028}
                        placeholder={
                          isBn ? "তারিখ নির্বাচন করুন" : "Select a preferred date"
                        }
                        todayLabel={isBn ? "আজকের তারিখ" : "Today"}
                        closeLabel={isBn ? "বন্ধ করুন" : "Close"}
                      />

                      <div className="rounded-xl bg-emerald-brand-50/70 border border-emerald-brand-100 px-3.5 py-2.5 flex items-center gap-2.5 self-end">
                        <ShieldCheck className="w-5 h-5 text-emerald-brand-700 shrink-0" />
                        <p className="text-[11.5px] text-emerald-brand-900 leading-snug">
                          {isBn
                            ? "আপনার তথ্য সম্পূর্ণ নিরাপদ ও শুধু প্রাতিষ্ঠানিক যোগাযোগে ব্যবহৃত হবে।"
                            : "Your information is private and used strictly for official responses."}
                        </p>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-bold text-slate-600 mb-1.5"
                      >
                        {isBn ? "আপনার বিস্তারিত বার্তা *" : "Your Message *"}
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={
                          isBn
                            ? "আপনার প্রশ্ন, শিক্ষার্থীর শ্রেণি বা প্রয়োজনীয় তথ্য সংক্ষেপে লিখুন..."
                            : "Write your question, student class, or inquiry details here..."
                        }
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 focus:bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-emerald-brand-700 focus:ring-2 focus:ring-emerald-brand-500/20 transition resize-none"
                      />
                    </div>

                    {formError && (
                      <p className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2">
                        {formError}
                      </p>
                    )}

                    <div className="flex justify-end pt-1">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white font-heading font-bold text-sm shadow-md hover:-translate-y-0.5 transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin text-amber-brand-300" />
                            <span>{isBn ? "পাঠানো হচ্ছে..." : "Sending..."}</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4 text-amber-brand-300" />
                            <span>{isBn ? "বার্তা পাঠান" : "Send Message"}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </ScrollReveal>

            {/* Right (5 Cols): Campus Office Hours & Department Directory */}
            <ScrollReveal variant="right" delay={75} className="lg:col-span-5 space-y-5">
              {/* Office Hours Highlight Card */}
              <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-card p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-xl bg-amber-brand-100 text-amber-brand-800 flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4" />
                    </span>
                    <h3 className="font-heading font-bold text-lg text-slate-900">
                      {isBn ? "অফিস সময়সূচি" : "Campus Office Hours"}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-brand-50 border border-emerald-brand-200 text-emerald-brand-800 text-[11px] font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-brand-600 animate-pulse" />
                    <span>{isBn ? "খোলা: শনি–বৃহঃ" : "Open Sat–Thu"}</span>
                  </span>
                </div>

                <div className="space-y-2 text-xs sm:text-sm">
                  <div className="flex items-center justify-between bg-slate-50 px-3.5 py-2.5 rounded-xl border border-slate-100">
                    <span className="font-semibold text-slate-700">
                      {isBn ? "শনিবার – বৃহস্পতিবার" : "Saturday – Thursday"}
                    </span>
                    <span className="font-bold text-emerald-brand-800">
                      {isBn ? "সকাল ৯:০০ – বিকাল ৪:০০" : "9:00 AM – 4:00 PM"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between bg-rose-50/60 px-3.5 py-2.5 rounded-xl border border-rose-100">
                    <span className="font-semibold text-slate-700">
                      {isBn ? "শুক্রবার ও সরকারি ছুটি" : "Friday & Public Holidays"}
                    </span>
                    <span className="font-bold text-rose-700">
                      {isBn ? "সাপ্তাহিক বন্ধ" : "Closed"}
                    </span>
                  </div>
                </div>

                {/* Copy Email Helper */}
                <div className="flex items-center justify-between gap-2 bg-emerald-brand-50/70 border border-emerald-brand-200/70 rounded-xl px-3.5 py-2.5 text-xs">
                  <div className="min-w-0">
                    <span className="text-slate-500 block text-[11px]">
                      {isBn ? "অফিশিয়াল ইমেইল কপি করুন" : "Copy Official Email"}
                    </span>
                    <span className="font-english font-bold text-emerald-brand-900 truncate block">
                      {SITE_INFO.email}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white hover:bg-emerald-brand-800 text-emerald-brand-800 hover:text-white border border-emerald-brand-200 font-heading font-bold text-xs transition-colors cursor-pointer shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>{isBn ? "কপি হয়েছে" : "Copied"}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{isBn ? "কপি" : "Copy"}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Department Directory Card */}
              <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-card p-5 sm:p-6 space-y-3.5">
                <div className="flex items-center gap-2.5 pb-2 border-b border-slate-100">
                  <span className="w-9 h-9 rounded-xl bg-emerald-brand-100 text-emerald-brand-800 flex items-center justify-center shrink-0">
                    <Building2 className="w-4 h-4" />
                  </span>
                  <h3 className="font-heading font-bold text-lg text-slate-900">
                    {isBn ? "বিভাগভিত্তিক যোগাযোগ" : "Department Contacts"}
                  </h3>
                </div>

                <div className="space-y-2.5">
                  {departmentsDirectory.map((dept) => (
                    <div
                      key={dept.id}
                      className="rounded-2xl bg-slate-50 border border-slate-200/70 p-3.5 space-y-1"
                    >
                      <h4 className="font-heading font-bold text-sm text-emerald-brand-950">
                        {dept.title}
                      </h4>
                      <p className="text-xs text-slate-600">{dept.person}</p>
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                        <a
                          href={dept.phoneHref}
                          className="font-bold text-emerald-brand-800 hover:text-amber-brand-700 transition-colors"
                        >
                          {dept.phone}
                        </a>
                        <span className="text-[11px] text-slate-500">
                          {dept.hours}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      {/* 3. INTERACTIVE CAMPUS GOOGLE MAP & DIRECTIONS */}
      <section
        id="contact-campus-map"
        className="scroll-mt-[114px] sm:scroll-mt-[110px] py-7 sm:py-12 bg-white border-y border-slate-200/70"
      >
        <Container>
          <ScrollReveal variant="up">
            <div className="bg-slate-50 rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-card overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-4 p-5 sm:p-7 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-brand-100 text-emerald-brand-800 text-xs font-bold">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>
                      {isBn ? "ক্যাম্পাস লোকেশন" : "Campus Location"}
                    </span>
                  </span>
                  <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-slate-900">
                    {tText(SITE_INFO.name, language)}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {isBn
                      ? "জালালপুর, পাবনা সদর, পাবনা — পাবনা শহর থেকে সহজ সড়ক যোগাযোগে নিরাপদ ও মনোরম শিক্ষাবান্ধব ক্যাম্পাস।"
                      : "Jalalpur, Pabna Sadar, Pabna — easily accessible from Pabna town with a safe, serene, student-friendly campus environment."}
                  </p>
                  <div className="rounded-xl bg-white border border-slate-200 p-3.5 space-y-1.5 text-xs text-slate-600">
                    <p className="font-bold text-slate-900">
                      {isBn ? "প্রাতিষ্ঠানিক কোড:" : "Institute Code:"}{" "}
                      <span className="font-english text-emerald-brand-800">
                        {SITE_INFO.instituteCode}
                      </span>
                    </p>
                    <p>
                      {isBn ? "প্রতিষ্ঠাকাল:" : "Established:"}{" "}
                      <span className="font-bold text-slate-800">
                        {tText(SITE_INFO.establishedYear, language)}
                      </span>
                    </p>
                  </div>
                </div>

                <a
                  href={SITE_INFO.mapDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white font-heading font-bold text-xs sm:text-sm shadow-sm transition-colors"
                >
                  <Navigation className="w-4 h-4 text-amber-brand-300" />
                  <span>
                    {isBn ? "গুগল ম্যাপে রুট দেখুন" : "Get Directions on Google Maps"}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="lg:col-span-8 min-h-[280px] sm:min-h-[360px] bg-slate-200">
                <iframe
                  title="MACS School & College Campus Location Map"
                  src={SITE_INFO.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full min-h-[280px] sm:min-h-[360px] border-0"
                />
              </div>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* 4. INTERACTIVE FAQ ACCORDION */}
      <section className="py-7 sm:py-12">
        <Container>
          <ScrollReveal variant="up">
            <div className="max-w-4xl mx-auto space-y-5">
              <div className="text-center space-y-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-brand-100 text-amber-brand-800 text-xs font-bold">
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>{isBn ? "সাধারণ জিজ্ঞাসা" : "Frequently Asked"}</span>
                </span>
                <h2 className="font-heading text-xl sm:text-3xl font-extrabold text-slate-900">
                  {isBn
                    ? "সচরাচর জিজ্ঞাসিত প্রশ্নাবলি"
                    : "Frequently Asked Questions"}
                </h2>
              </div>

              <div className="space-y-2.5">
                {faqs.map((item, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div
                      key={idx}
                      className={`bg-white rounded-2xl border transition-colors overflow-hidden shadow-xs ${
                        isOpen
                          ? "border-emerald-brand-300"
                          : "border-slate-200/80"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full px-4 sm:px-5 py-3.5 sm:py-4 text-left flex items-center justify-between gap-3 cursor-pointer hover:bg-slate-50/70 transition-colors"
                      >
                        <span className="font-heading font-bold text-sm sm:text-base text-slate-900">
                          {item.q}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-emerald-brand-700 shrink-0 transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <div
                        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="px-4 sm:px-5 pb-4 pt-0.5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                            {item.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>
        </Container>
      </section>
    </main>
  );
}
