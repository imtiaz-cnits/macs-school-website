"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Eye,
  EyeOff,
  GraduationCap,
  KeyRound,
  Loader2,
  Lock,
  LogIn,
  ShieldCheck,
  User,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { BrandEmblem } from "@/components/layout/BrandEmblem";
import { LoginSceneBg } from "./LoginSceneBg";
import { useSiteUI } from "@/context/SiteUIContext";
import { SITE_INFO, tText } from "@/data/siteData";

interface StudentLoginPageClientProps {
  staleSession?: boolean;
}

interface LoginApiResponse {
  authenticated?: boolean;
  redirectTo?: string;
  code?: string;
  error?: string;
  retryAfterSeconds?: number;
}

export function StudentLoginPageClient({
  staleSession = false,
}: StudentLoginPageClientProps) {
  const router = useRouter();
  const { language, setIsStudentLoggedIn } = useSiteUI();
  const isBn = language === "bn";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!staleSession) return;
    document.cookie = "macs_student_logged_in=; Max-Age=0; path=/; SameSite=Lax";
    setIsStudentLoggedIn(false);
  }, [staleSession, setIsStudentLoggedIn]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const cleanedUser = username.trim();
    const cleanedPass = password.trim();

    if (cleanedUser.length < 4 || cleanedPass.length < 6) {
      setErrorMessage(
        isBn
          ? "অনুগ্রহ করে সঠিক শিক্ষার্থী আইডি এবং নিবন্ধিত মোবাইল নম্বর প্রদান করুন।"
          : "Please enter a valid Student ID and registered mobile number.",
      );
      return;
    }

    setErrorMessage("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/student/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        credentials: "same-origin",
        body: JSON.stringify({
          studentId: cleanedUser,
          password: cleanedPass,
        }),
      });

      let payload: LoginApiResponse = {};
      try {
        payload = (await response.json()) as LoginApiResponse;
      } catch {
        payload = {};
      }

      if (response.ok && payload.authenticated) {
        setIsStudentLoggedIn(true);
        const destination =
          typeof payload.redirectTo === "string" &&
          payload.redirectTo.startsWith("/")
            ? payload.redirectTo
            : "/portal";
        router.replace(destination);
        router.refresh();
        return;
      }

      if (response.status === 401) {
        setErrorMessage(
          isBn
            ? "শিক্ষার্থী আইডি বা পাসওয়ার্ড সঠিক নয়। অনুগ্রহ করে আবার চেষ্টা করুন।"
            : "Invalid Student ID or password. Please try again.",
        );
        return;
      }

      if (response.status === 422) {
        setErrorMessage(
          isBn
            ? "অনুগ্রহ করে সঠিক শিক্ষার্থী আইডি এবং নিবন্ধিত মোবাইল নম্বর প্রদান করুন।"
            : "Please enter a valid Student ID and registered mobile number.",
        );
        return;
      }

      if (response.status === 429) {
        const waitMins = Math.max(
          1,
          Math.ceil((payload.retryAfterSeconds ?? 60) / 60),
        );
        if (payload.code === "STUDENT_AUTH_LOCKED") {
          setErrorMessage(
            isBn
              ? `একাধিকবার ভুল চেষ্টা করার কারণে লগইন সাময়িকভাবে বন্ধ রাখা হয়েছে। অনুগ্রহ করে প্রায় ${waitMins} মিনিট পর পুনরায় চেষ্টা করুন।`
              : `Too many failed attempts. Login is temporarily locked — please try again in about ${waitMins} minute(s).`,
          );
        } else {
          setErrorMessage(
            isBn
              ? `অতিরিক্ত লগইন অনুরোধ পাঠানো হয়েছে। অনুগ্রহ করে প্রায় ${waitMins} মিনিট পর পুনরায় চেষ্টা করুন।`
              : `Too many login requests. Please wait about ${waitMins} minute(s) and try again.`,
          );
        }
        return;
      }

      setErrorMessage(
        isBn
          ? "শিক্ষার্থী পোর্টাল সার্ভার সাময়িকভাবে অনুপলব্ধ। কিছুক্ষণ পর আবার চেষ্টা করুন।"
          : "Student portal service is temporarily unavailable. Please try again shortly.",
      );
    } catch {
      setErrorMessage(
        isBn
          ? "সার্ভারের সাথে সংযোগ স্থাপন করা যায়নি। ইন্টারনেট সংযোগ যাচাই করে আবার চেষ্টা করুন।"
          : "Unable to connect to the server. Please check your connection and try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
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
          {/* Main Student-Only Login Card (2-Column Split on Desktop, Stacked on Mobile) */}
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
                      {isBn
                        ? "শুধুমাত্র শিক্ষার্থীদের জন্য"
                        : "Students Only Portal"}
                    </span>
                  </span>
                  <h1 className="font-heading text-2xl sm:text-3xl font-extrabold leading-tight">
                    {isBn
                      ? "শিক্ষার্থী পোর্টাল লগইন"
                      : "Student Portal Login"}
                  </h1>
                  <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
                    {isBn
                      ? "প্রতিষ্ঠান কর্তৃক প্রদত্ত আপনার নির্ধারিত শিক্ষার্থী আইডি এবং নিবন্ধিত অভিভাবক / SMS মোবাইল নম্বর ব্যবহার করে শিক্ষার্থী পোর্টালে লগইন করুন।"
                      : "Sign in to your student portal using your official School Student ID and registered Guardian / SMS mobile number."}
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
                      ? "ব্যক্তিগত তথ্য ও ডিজিটাল প্রোফাইল"
                      : "Personal information & digital profile"}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                    <Award className="w-3.5 h-3.5 text-amber-brand-300" />
                  </span>
                  <span>
                    {isBn
                      ? "দৈনিক উপস্থিতি, ছুটি ও পরীক্ষার ফলাফল"
                      : "Daily attendance, leave & exam results"}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-3.5 h-3.5 text-amber-brand-300" />
                  </span>
                  <span>
                    {isBn
                      ? "মাসিক বেতন ও বকেয়া ফি-এর রসিদ"
                      : "Monthly tuition fees & payment receipts"}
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
                    {isBn
                      ? "স্টুডেন্ট অ্যাকাউন্ট অ্যাক্সেস"
                      : "Student Account Access"}
                  </span>
                </div>
                <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-slate-900">
                  {isBn
                    ? "আপনার অ্যাকাউন্টে প্রবেশ করুন"
                    : "Sign In to Your Account"}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500">
                  {isBn
                    ? "বিদ্যালয় থেকে দেওয়া শিক্ষার্থী আইডি এবং অভিভাবকের SMS মোবাইল নম্বর (পাসওয়ার্ড) নিচে লিখুন।"
                    : "Enter your school-assigned Student ID and registered guardian SMS mobile number below."}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Username / Student ID Field */}
                <div>
                  <label
                    htmlFor="student-username"
                    className="block text-xs font-bold text-slate-700 mb-1.5"
                  >
                    {isBn
                      ? "ইউজার আইডি / শিক্ষার্থী আইডি"
                      : "User ID / Student ID"}
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="student-username"
                      type="text"
                      autoComplete="username"
                      autoCapitalize="characters"
                      spellCheck={false}
                      maxLength={32}
                      required
                      disabled={isSubmitting}
                      value={username}
                      onChange={(e) => {
                        setUsername(e.target.value);
                        if (errorMessage) setErrorMessage("");
                      }}
                      placeholder={
                        isBn ? "যেমন: 24120P00057" : "e.g. 24120P00057"
                      }
                      className="w-full rounded-xl border border-slate-300 bg-slate-50 focus:bg-white pl-10 pr-4 py-3 text-sm font-semibold text-slate-900 font-english focus:outline-none focus:border-emerald-brand-700 focus:ring-2 focus:ring-emerald-brand-500/20 disabled:opacity-60 transition"
                    />
                  </div>
                </div>

                {/* Password Field (Registered Guardian / SMS Mobile Number) */}
                <div>
                  <label
                    htmlFor="student-password"
                    className="block text-xs font-bold text-slate-700 mb-1.5"
                  >
                    {isBn
                      ? "পাসওয়ার্ড (অভিভাবকের SMS মোবাইল নম্বর)"
                      : "Password (Registered SMS Mobile Number)"}
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="student-password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      maxLength={32}
                      required
                      disabled={isSubmitting}
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (errorMessage) setErrorMessage("");
                      }}
                      placeholder={
                        isBn
                          ? "অভিভাবকের মোবাইল নম্বর লিখুন (যেমন: 017XXXXXXXX)"
                          : "Enter guardian mobile number (e.g. 017XXXXXXXX)"
                      }
                      className="w-full rounded-xl border border-slate-300 bg-slate-50 focus:bg-white pl-10 pr-11 py-3 text-sm font-semibold text-slate-900 font-english focus:outline-none focus:border-emerald-brand-700 focus:ring-2 focus:ring-emerald-brand-500/20 disabled:opacity-60 transition"
                    />
                    <button
                      type="button"
                      disabled={isSubmitting}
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
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-500 hover:text-emerald-brand-800 hover:bg-emerald-brand-50 transition-colors cursor-pointer disabled:opacity-50"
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
                  <div
                    role="alert"
                    className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5 flex items-center gap-2"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r from-emerald-brand-800 via-emerald-brand-700 to-emerald-brand-800 hover:from-emerald-brand-900 hover:to-emerald-brand-800 disabled:opacity-70 disabled:hover:translate-y-0 text-white font-heading font-bold text-sm sm:text-base shadow-lg shadow-emerald-brand-900/20 hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 text-amber-brand-300 animate-spin" />
                      <span>
                        {isBn ? "যাচাই করা হচ্ছে..." : "Signing In..."}
                      </span>
                    </>
                  ) : (
                    <>
                      <LogIn className="w-4 h-4 text-amber-brand-300" />
                      <span>
                        {isBn ? "শিক্ষার্থী লগইন করুন" : "Sign In as Student"}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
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
        </div>
      </Container>
    </section>
  );
}
