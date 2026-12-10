"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  DownloadCloud,
  Eye,
  EyeOff,
  GraduationCap,
  KeyRound,
  Lock,
  LogIn,
  LogOut,
  Megaphone,
  ShieldCheck,
  User,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { BrandEmblem } from "@/components/layout/BrandEmblem";
import { LoginSceneBg } from "./LoginSceneBg";
import { useSiteUI } from "@/context/SiteUIContext";
import { SITE_INFO, tText } from "@/data/siteData";

interface LoggedInStudent {
  username: string;
  studentNameBn: string;
  studentNameEn: string;
  classLabelBn: string;
  classLabelEn: string;
  roll: string;
}

export function StudentLoginPageClient() {
  const { language } = useSiteUI();
  const isBn = language === "bn";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [loggedInStudent, setLoggedInStudent] =
    useState<LoggedInStudent | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanedUser = username.trim();
    const cleanedPass = password.trim();

    if (!cleanedUser || !cleanedPass) {
      setErrorMessage(
        isBn
          ? "অনুগ্রহ করে প্রতিষ্ঠান প্রদত্ত ইউজার আইডি এবং পাসওয়ার্ড দিন।"
          : "Please enter your assigned Student User ID and Password.",
      );
      return;
    }

    setErrorMessage("");
    setLoggedInStudent({
      username: cleanedUser,
      studentNameBn: "মোঃ রাফিউজ্জামান",
      studentNameEn: "Md. Rafiuzzaman",
      classLabelBn: "দশম শ্রেণি (বিজ্ঞান বিভাগ)",
      classLabelEn: "Class 10 (Science Group)",
      roll: isBn ? "১০১" : "101",
    });
  };

  const handleLogout = () => {
    setLoggedInStudent(null);
    setPassword("");
    setShowPassword(false);
    setErrorMessage("");
  };

  return (
    <section className="relative min-h-screen lg:h-screen lg:overflow-hidden bg-slate-50 flex items-center justify-center pt-16 pb-8 sm:py-16 lg:py-8">
      {/* Login-Related Animated SVG Background */}
      <LoginSceneBg />

      {/* Top-Left Back to Website Button */}
      <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-20">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-xl bg-white/90 hover:bg-emerald-brand-800 text-emerald-brand-900 hover:text-white border border-emerald-brand-200/90 hover:border-emerald-brand-700 shadow-sm hover:shadow-md backdrop-blur-md font-heading font-bold text-xs sm:text-sm transition-all duration-200"
        >
          <ArrowLeft className="w-4 h-4 text-emerald-brand-700 group-hover:text-amber-brand-300 group-hover:-translate-x-0.5 transition-all" />
          <span>{isBn ? "ওয়েবসাইটে ফিরে যান" : "Back to Website"}</span>
        </Link>
      </div>

      <Container className="relative z-10 w-full">
        <div className="max-w-4xl mx-auto">
          {loggedInStudent ? (
            /* Logged-In Student Portal Welcome Card */
            <div className="bg-white/95 backdrop-blur-md rounded-3xl border border-emerald-brand-200/80 shadow-2xl overflow-hidden animate-scale-in">
              <div className="bg-gradient-to-r from-emerald-brand-950 via-emerald-brand-800 to-emerald-brand-900 text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-amber-brand-500 text-slate-950 flex items-center justify-center shadow-lg shrink-0">
                    <GraduationCap className="w-8 h-8" />
                  </div>
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/25 border border-emerald-300/40 text-emerald-100 text-[11px] font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-brand-300" />
                      <span>
                        {isBn ? "লগইন সফল হয়েছে" : "Successfully Signed In"}
                      </span>
                    </span>
                    <h1 className="font-heading text-xl sm:text-2xl font-extrabold mt-1">
                      {isBn
                        ? loggedInStudent.studentNameBn
                        : loggedInStudent.studentNameEn}
                    </h1>
                    <p className="text-xs sm:text-sm text-emerald-100/90 mt-0.5">
                      {isBn
                        ? `${loggedInStudent.classLabelBn} • রোল: ${loggedInStudent.roll} • আইডি: ${loggedInStudent.username}`
                        : `${loggedInStudent.classLabelEn} • Roll: ${loggedInStudent.roll} • ID: ${loggedInStudent.username}`}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-heading font-bold text-xs sm:text-sm transition-colors cursor-pointer shrink-0"
                >
                  <LogOut className="w-4 h-4 text-amber-brand-300" />
                  <span>{isBn ? "লগআউট করুন" : "Sign Out"}</span>
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <p className="text-sm text-slate-600">
                  {isBn
                    ? "ম্যাকস স্কুল এন্ড কলেজের শিক্ষার্থী পোর্টালে স্বাগতম। নিচের দ্রুত সেবাগুলো থেকে আপনার প্রয়োজনীয় একাডেমিক তথ্য দেখুন:"
                    : "Welcome to the MACS School & College Student Portal. Access your academic resources below:"}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <Link
                    href="/#result-search-section"
                    className="group rounded-2xl bg-slate-50 hover:bg-emerald-brand-50 border border-slate-200 hover:border-emerald-brand-300 p-4 space-y-2 transition-all hover:-translate-y-0.5"
                  >
                    <span className="w-10 h-10 rounded-xl bg-emerald-brand-100 text-emerald-brand-800 flex items-center justify-center">
                      <Award className="w-5 h-5" />
                    </span>
                    <h2 className="font-heading font-bold text-base text-slate-900 group-hover:text-emerald-brand-800">
                      {isBn ? "ফলাফল ও মার্কশিট" : "Results & Marksheet"}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {isBn
                        ? "আপনার পরীক্ষার ফলাফল দেখুন"
                        : "Check your exam results"}
                    </p>
                  </Link>

                  <Link
                    href="/notices"
                    className="group rounded-2xl bg-slate-50 hover:bg-amber-brand-50 border border-slate-200 hover:border-amber-brand-300 p-4 space-y-2 transition-all hover:-translate-y-0.5"
                  >
                    <span className="w-10 h-10 rounded-xl bg-amber-brand-100 text-amber-brand-800 flex items-center justify-center">
                      <Megaphone className="w-5 h-5" />
                    </span>
                    <h2 className="font-heading font-bold text-base text-slate-900 group-hover:text-emerald-brand-800">
                      {isBn ? "সর্বশেষ নোটিশ বোর্ড" : "Latest Notices"}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {isBn
                        ? "পরীক্ষা, রুটিন ও ছুটির বিজ্ঞপ্তি"
                        : "Exam routines & circulars"}
                    </p>
                  </Link>

                  <Link
                    href="/#downloads-links-hub"
                    className="group rounded-2xl bg-slate-50 hover:bg-emerald-brand-50 border border-slate-200 hover:border-emerald-brand-300 p-4 space-y-2 transition-all hover:-translate-y-0.5"
                  >
                    <span className="w-10 h-10 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center">
                      <DownloadCloud className="w-5 h-5" />
                    </span>
                    <h2 className="font-heading font-bold text-base text-slate-900 group-hover:text-emerald-brand-800">
                      {isBn ? "সাজেশন ও রুটিন" : "Routines & Syllabus"}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {isBn
                        ? "সিলেবাস ও পাঠ্যসামগ্রী ডাউনলোড"
                        : "Download syllabus & sheets"}
                    </p>
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            /* Main Student-Only Login Card (2-Column Split on Desktop, Stacked on Mobile) */
            <div className="bg-white/95 backdrop-blur-md rounded-3xl border border-emerald-brand-200/80 shadow-2xl shadow-emerald-brand-950/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12 animate-scale-in">
              {/* Left Brand & Student Portal Info Panel (5 Cols) */}
              <div className="lg:col-span-5 bg-gradient-to-br from-emerald-brand-950 via-emerald-brand-800 to-emerald-brand-900 text-white p-5 sm:p-7 lg:p-8 flex flex-col justify-between gap-5 relative overflow-hidden">
                {/* Decorative soft glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-amber-brand-400/20 blur-2xl"
                />

                <div className="relative z-10 space-y-4">
                  <div className="inline-flex items-center gap-3">
                    <BrandEmblem sizeClass="w-12 h-12" />
                    <div>
                      <p className="font-heading font-extrabold text-base leading-tight">
                        {tText(SITE_INFO.name, language)}
                      </p>
                      <p className="text-[11px] text-amber-brand-300 font-medium mt-0.5">
                        {tText(SITE_INFO.location, language)}
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 space-y-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-amber-brand-300 text-xs font-bold">
                      <GraduationCap className="w-3.5 h-3.5" />
                      <span>
                        {isBn ? "শুধুমাত্র শিক্ষার্থীদের জন্য" : "Students Only Portal"}
                      </span>
                    </span>
                    <h1 className="font-heading text-2xl sm:text-3xl font-extrabold leading-tight">
                      {isBn
                        ? "শিক্ষার্থী পোর্টাল লগইন"
                        : "Student Portal Login"}
                    </h1>
                    <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
                      {isBn
                        ? "প্রতিষ্ঠান কর্তৃক প্রদত্ত আপনার নির্ধারিত ইউজার আইডি এবং পাসওয়ার্ড ব্যবহার করে শিক্ষার্থী পোর্টালে লগইন করুন।"
                        : "Sign in to your student portal using the official User ID and Password provided by MACS School & College."}
                    </p>
                  </div>
                </div>

                {/* Student Portal Feature Highlights */}
                <div className="relative z-10 space-y-2.5 pt-2 border-t border-white/15 text-xs text-emerald-100">
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                      <BookOpen className="w-3.5 h-3.5 text-amber-brand-300" />
                    </span>
                    <span>
                      {isBn
                        ? "শ্রেণি রুটিন, সিলেবাস ও ডিজিটাল নোটিশ"
                        : "Class routines, syllabus & digital notices"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                      <Award className="w-3.5 h-3.5 text-amber-brand-300" />
                    </span>
                    <span>
                      {isBn
                        ? "পরীক্ষার ফলাফল ও একাডেমিক অগ্রগতি"
                        : "Examination results & academic progress"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-3.5 h-3.5 text-amber-brand-300" />
                    </span>
                    <span>
                      {isBn
                        ? "সুরক্ষিত প্রতিষ্ঠান-নিয়ন্ত্রিত শিক্ষার্থী অ্যাক্সেস"
                        : "Secure institution-managed student access"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Student Login Form (7 Cols) */}
              <div className="lg:col-span-7 p-5 sm:p-7 lg:p-8 flex flex-col justify-center space-y-5">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-brand-800 bg-emerald-brand-50 border border-emerald-brand-200 px-3 py-1 rounded-full">
                    <KeyRound className="w-3.5 h-3.5 text-amber-brand-600" />
                    <span>
                      {isBn ? "স্টুডেন্ট অ্যাকাউন্ট অ্যাক্সেস" : "Student Account Access"}
                    </span>
                  </div>
                  <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-slate-900">
                    {isBn ? "আপনার অ্যাকাউন্টে প্রবেশ করুন" : "Sign In to Your Account"}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500">
                    {isBn
                      ? "বিদ্যালয় থেকে দেওয়া ইউজার আইডি ও পাসওয়ার্ড নিচে লিখুন।"
                      : "Enter the User ID and Password provided by the school office."}
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Username / Student ID Field */}
                  <div>
                    <label
                      htmlFor="student-username"
                      className="block text-xs font-bold text-slate-700 mb-1.5"
                    >
                      {isBn ? "ইউজার আইডি / শিক্ষার্থী আইডি" : "User ID / Student ID"}
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="student-username"
                        type="text"
                        autoComplete="username"
                        value={username}
                        onChange={(e) => {
                          setUsername(e.target.value);
                          if (errorMessage) setErrorMessage("");
                        }}
                        placeholder={
                          isBn
                            ? "যেমন: MACS-2026-101"
                            : "e.g. MACS-2026-101"
                        }
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 focus:bg-white pl-10 pr-4 py-3 text-sm text-slate-900 font-english focus:outline-none focus:border-emerald-brand-700 focus:ring-2 focus:ring-emerald-brand-500/20 transition"
                      />
                    </div>
                  </div>

                  {/* Password Field with Eye Toggle */}
                  <div>
                    <label
                      htmlFor="student-password"
                      className="block text-xs font-bold text-slate-700 mb-1.5"
                    >
                      {isBn ? "পাসওয়ার্ড" : "Password"}
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="student-password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          if (errorMessage) setErrorMessage("");
                        }}
                        placeholder={
                          isBn ? "আপনার পাসওয়ার্ড লিখুন" : "Enter your password"
                        }
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 focus:bg-white pl-10 pr-11 py-3 text-sm text-slate-900 focus:outline-none focus:border-emerald-brand-700 focus:ring-2 focus:ring-emerald-brand-500/20 transition"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={
                          showPassword
                            ? isBn
                              ? "পাসওয়ার্ড লুকান"
                              : "Hide password"
                            : isBn
                              ? "পাসওয়ার্ড দেখুন"
                              : "Show password"
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-500 hover:text-emerald-brand-800 hover:bg-emerald-brand-50 transition-colors cursor-pointer"
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {errorMessage && (
                    <p className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5">
                      {errorMessage}
                    </p>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r from-emerald-brand-800 via-emerald-brand-700 to-emerald-brand-800 hover:from-emerald-brand-900 hover:to-emerald-brand-800 text-white font-heading font-bold text-sm sm:text-base shadow-lg shadow-emerald-brand-900/20 hover:-translate-y-0.5 transition-all cursor-pointer"
                  >
                    <LogIn className="w-4 h-4 text-amber-brand-300" />
                    <span>{isBn ? "শিক্ষার্থী লগইন করুন" : "Sign In as Student"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>

                {/* Office Help Note (No forgot password, no registration, no teacher login) */}
                <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 flex items-start gap-2.5 text-xs text-slate-600">
                  <ShieldCheck className="w-4 h-4 text-emerald-brand-700 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    {isBn
                      ? "লগইন সংক্রান্ত যেকোনো সহায়তার জন্য আপনার শ্রেণি শিক্ষক অথবা প্রতিষ্ঠানের আইসিটি অফিস ডেস্কে যোগাযোগ করুন।"
                      : "For any login assistance, please contact your class teacher or the campus ICT office desk."}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
