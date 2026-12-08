"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  Info,
  ShieldCheck,
  UserPlus,
} from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { SearchableSelect } from "@/components/ui/SearchableSelect";
import { useSiteUI } from "@/context/SiteUIContext";

type LoginSystem = "website" | "dashboard";
type AuthView = "login" | "register" | "forgot" | "success";

export function LoginModal() {
  const { isLoginOpen, closeLoginModal, language } = useSiteUI();
  const isBn = language === "bn";

  // System 1: Website Account (Student & Teacher — login, register, forgot/change password)
  // System 2: Dashboard Login (Teacher & Admin — dashboard credentials only, NO password change / register here)
  const [system, setSystem] = useState<LoginSystem>("website");
  const [view, setView] = useState<AuthView>("login");

  const [websiteRole, setWebsiteRole] = useState("student");
  const [dashboardRole, setDashboardRole] = useState("teacher_dashboard");

  // Form fields (static UI only)
  const [fullName, setFullName] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Password eye toggles
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [successType, setSuccessType] = useState<"login" | "register" | "forgot">("login");

  const websiteRoleOptions = useMemo(
    () => [
      {
        value: "student",
        label: isBn ? "স্টুডেন্ট অ্যাকাউন্ট (শিক্ষার্থী)" : "Student Account",
      },
      {
        value: "teacher",
        label: isBn ? "টিচার অ্যাকাউন্ট (শিক্ষক)" : "Teacher Account",
      },
    ],
    [isBn],
  );

  const dashboardRoleOptions = useMemo(
    () => [
      {
        value: "teacher_dashboard",
        label: isBn ? "টিচার ড্যাশবোর্ড লগইন" : "Teacher Dashboard Login",
      },
      {
        value: "admin_dashboard",
        label: isBn ? "অ্যাডমিন ড্যাশবোর্ড লগইন" : "Admin Dashboard Login",
      },
    ],
    [isBn],
  );

  const resetFormFields = () => {
    setFullName("");
    setIdentifier("");
    setPassword("");
    setConfirmPassword("");
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  const handleClose = () => {
    closeLoginModal();
    setSystem("website");
    setView("login");
    resetFormFields();
  };

  const handleSwitchSystem = (nextSystem: LoginSystem) => {
    setSystem(nextSystem);
    setView("login");
    resetFormFields();
  };

  const handleSwitchView = (nextView: AuthView) => {
    setView(nextView);
    setShowPassword(false);
    setShowConfirmPassword(false);
    setPassword("");
    setConfirmPassword("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (view === "register") {
      setSuccessType("register");
    } else if (view === "forgot") {
      setSuccessType("forgot");
    } else {
      setSuccessType("login");
    }
    setView("success");
  };

  const modalTitle =
    view === "register"
      ? isBn
        ? "নতুন ওয়েবসাইট অ্যাকাউন্ট"
        : "Create Website Account"
      : view === "forgot"
        ? isBn
          ? "পাসওয়ার্ড পরিবর্তন / পুনরুদ্ধার"
          : "Reset / Change Password"
        : isBn
          ? "পোর্টাল লগইন"
          : "Portal Login";

  const modalSubtitle =
    system === "website"
      ? isBn
        ? "ওয়েবসাইট অ্যাকাউন্ট (শিক্ষার্থী ও শিক্ষক)"
        : "Website Account (Students & Teachers)"
      : isBn
        ? "ড্যাশবোর্ড লগইন (টিচার ও অ্যাডমিন)"
        : "Dashboard Login (Teachers & Admin)";

  return (
    <Modal
      isOpen={isLoginOpen}
      onClose={handleClose}
      title={modalTitle}
      subtitle={modalSubtitle}
      maxWidth="md"
    >
      {/* 2-System Switcher Tabs */}
      {view !== "success" && (
        <div className="px-5 sm:px-6 pt-4">
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-slate-100 border border-slate-200/80">
            <button
              type="button"
              onClick={() => handleSwitchSystem("website")}
              className={`py-2 px-2.5 rounded-xl text-xs font-heading font-bold transition-all duration-200 cursor-pointer ${
                system === "website"
                  ? "bg-emerald-brand-800 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {isBn ? "ওয়েবসাইট অ্যাকাউন্ট" : "Website Account"}
            </button>
            <button
              type="button"
              onClick={() => handleSwitchSystem("dashboard")}
              className={`py-2 px-2.5 rounded-xl text-xs font-heading font-bold transition-all duration-200 cursor-pointer ${
                system === "dashboard"
                  ? "bg-emerald-brand-800 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {isBn ? "ড্যাশবোর্ড লগইন" : "Dashboard Login"}
            </button>
          </div>
        </div>
      )}

      {/* Success Feedback View (Static Preview) */}
      {view === "success" && (
        <div className="p-6 text-center space-y-3 animate-scale-in">
          <div className="w-12 h-12 rounded-full bg-emerald-brand-100 text-emerald-brand-700 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <h4 className="font-heading text-lg font-bold text-slate-900">
            {successType === "register"
              ? isBn
                ? "অ্যাকাউন্ট রেজিস্ট্রেশন সম্পন্ন হয়েছে"
                : "Account Registration Submitted"
              : successType === "forgot"
                ? isBn
                  ? "পাসওয়ার্ড আপডেট অনুরোধ গৃহীত হয়েছে"
                  : "Password Update Requested"
                : isBn
                  ? "লগইন অনুরোধ পাঠানো হয়েছে"
                  : "Sign-In Request Submitted"}
          </h4>
          <p className="text-xs sm:text-sm text-slate-600">
            {successType === "register"
              ? isBn
                ? "আপনার নতুন ওয়েবসাইট অ্যাকাউন্টের তথ্য সংরক্ষিত হয়েছে। এখন লগইন করতে পারবেন।"
                : "Your website account details are ready. You can now sign in."
              : successType === "forgot"
                ? isBn
                  ? "আপনার ওয়েবসাইট অ্যাকাউন্টের নতুন পাসওয়ার্ড সেট করার প্রক্রিয়া সম্পন্ন হয়েছে।"
                  : "Your website account password change request has been processed."
                : system === "dashboard"
                  ? isBn
                    ? "ড্যাশবোর্ড ইউজার ও পাসওয়ার্ড যাচাইকরণ সম্পন্ন হলে ড্যাশবোর্ডে প্রবেশ করবেন।"
                    : "You will enter the dashboard once your credentials are verified."
                  : isBn
                    ? "আপনার ওয়েবসাইট পোর্টাল লগইন সফলভাবে প্রক্রিয়াধীন রয়েছে।"
                    : "Your website portal login request is being processed."}
          </p>
          <div className="pt-1 flex items-center justify-center gap-2.5">
            {successType !== "login" && (
              <button
                type="button"
                onClick={() => handleSwitchView("login")}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
              >
                {isBn ? "লগইন পেজে ফিরুন" : "Back to Login"}
              </button>
            )}
            <button
              type="button"
              onClick={handleClose}
              className="px-5 py-2 rounded-xl bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
            >
              {isBn ? "বন্ধ করুন" : "Close"}
            </button>
          </div>
        </div>
      )}

      {/* LOGIN FORM (Both Systems) */}
      {view === "login" && (
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4 animate-fade-in">
          <SearchableSelect
            id="login-portal"
            label={isBn ? "পোর্টাল নির্বাচন করুন" : "Select Portal"}
            options={
              system === "website" ? websiteRoleOptions : dashboardRoleOptions
            }
            value={system === "website" ? websiteRole : dashboardRole}
            onChange={(val) =>
              system === "website"
                ? setWebsiteRole(val)
                : setDashboardRole(val)
            }
          />

          <div>
            <label
              htmlFor="login-email"
              className="block text-xs font-semibold text-slate-700 mb-1"
            >
              {system === "dashboard"
                ? isBn
                  ? "ড্যাশবোর্ড ইউজার আইডি বা ইমেইল"
                  : "Dashboard User ID or Email"
                : isBn
                  ? "ইউজার আইডি বা ইমেইল"
                  : "User ID or Email"}
            </label>
            <input
              id="login-email"
              type="text"
              required
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="macsinfo17@gmail.com"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-english focus:outline-none focus:border-emerald-brand-700 focus:ring-2 focus:ring-emerald-brand-500/20 transition"
            />
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="block text-xs font-semibold text-slate-700 mb-1"
            >
              {isBn ? "পাসওয়ার্ড" : "Password"}
            </label>
            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-300 pl-3.5 pr-11 py-2.5 text-sm font-english focus:outline-none focus:border-emerald-brand-700 focus:ring-2 focus:ring-emerald-brand-500/20 transition"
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
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-500 hover:text-emerald-brand-800 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Links directly under password field */}
            {system === "website" ? (
              <div className="mt-2 flex items-center justify-between gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => handleSwitchView("forgot")}
                  className="text-slate-600 hover:text-emerald-brand-800 font-semibold hover:underline transition-colors cursor-pointer"
                >
                  {isBn ? "পাসওয়ার্ড ভুলে গেছেন?" : "Forgot Password?"}
                </button>
                <button
                  type="button"
                  onClick={() => handleSwitchView("register")}
                  className="text-emerald-brand-700 hover:text-emerald-brand-900 font-bold hover:underline transition-colors cursor-pointer"
                >
                  {isBn ? "রেজিস্টার করুন" : "Register"}
                </button>
              </div>
            ) : (
              <div className="mt-2.5 p-2.5 rounded-xl bg-amber-brand-50 border border-amber-brand-300/60 flex items-start gap-2 text-[11px] text-amber-brand-900">
                <ShieldCheck className="w-4 h-4 text-amber-brand-700 shrink-0 mt-0.5" />
                <span>
                  {isBn
                    ? "টিচার ও অ্যাডমিন ড্যাশবোর্ড ইউজারদের পাসওয়ার্ড পরিবর্তন শুধুমাত্র ড্যাশবোর্ড থেকেই করা যাবে।"
                    : "Teacher & Admin dashboard passwords can only be changed from inside the Dashboard."}
                </span>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white font-bold text-sm shadow-md transition-colors cursor-pointer"
          >
            {isBn ? "লগইন করুন" : "Sign In"}
          </button>
        </form>
      )}

      {/* REGISTER VIEW (Website Account Only — Students & Teachers) */}
      {view === "register" && (
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-3.5 animate-fade-in">
          <SearchableSelect
            id="register-role"
            label={isBn ? "অ্যাকাউন্টের ধরন (শিক্ষার্থী / শিক্ষক)" : "Account Type (Student / Teacher)"}
            options={websiteRoleOptions}
            value={websiteRole}
            onChange={setWebsiteRole}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="reg-fullname"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                {isBn ? "পূর্ণ নাম *" : "Full Name *"}
              </label>
              <input
                id="reg-fullname"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={isBn ? "আপনার নাম লিখুন" : "Your full name"}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:border-emerald-brand-700 focus:ring-2 focus:ring-emerald-brand-500/20 transition"
              />
            </div>

            <div>
              <label
                htmlFor="reg-identifier"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                {isBn ? "রোল / আইডি বা ইমেইল *" : "Roll / ID or Email *"}
              </label>
              <input
                id="reg-identifier"
                type="text"
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="student@mail.com"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-english focus:outline-none focus:border-emerald-brand-700 focus:ring-2 focus:ring-emerald-brand-500/20 transition"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="reg-password"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                {isBn ? "নতুন পাসওয়ার্ড *" : "Password *"}
              </label>
              <div className="relative">
                <input
                  id="reg-password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-slate-300 pl-3 pr-10 py-2 text-sm font-english focus:outline-none focus:border-emerald-brand-700 focus:ring-2 focus:ring-emerald-brand-500/20 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-500 hover:text-emerald-brand-800 cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="reg-confirm-password"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                {isBn ? "কনফার্ম পাসওয়ার্ড *" : "Confirm Password *"}
              </label>
              <div className="relative">
                <input
                  id="reg-confirm-password"
                  type={showConfirmPassword ? "text" : "password"}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-slate-300 pl-3 pr-10 py-2 text-sm font-english focus:outline-none focus:border-emerald-brand-700 focus:ring-2 focus:ring-emerald-brand-500/20 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-500 hover:text-emerald-brand-800 cursor-pointer"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-amber-brand-500 hover:bg-amber-brand-400 text-slate-950 font-heading font-bold text-sm shadow-md inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>{isBn ? "অ্যাকাউন্ট তৈরি করুন" : "Create Account"}</span>
          </button>

          <div className="pt-1 text-center">
            <button
              type="button"
              onClick={() => handleSwitchView("login")}
              className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-brand-800 hover:underline cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{isBn ? "ইতিমধ্যে অ্যাকাউন্ট আছে? লগইন করুন" : "Already have an account? Sign In"}</span>
            </button>
          </div>
        </form>
      )}

      {/* FORGOT / CHANGE PASSWORD VIEW (Website Account Only) */}
      {view === "forgot" && (
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-3.5 animate-fade-in">
          <div className="p-2.5 rounded-xl bg-emerald-brand-50 border border-emerald-brand-200 flex items-start gap-2 text-[11px] text-emerald-brand-900">
            <Info className="w-4 h-4 text-emerald-brand-700 shrink-0 mt-0.5" />
            <span>
              {isBn
                ? "এখান থেকে শুধুমাত্র ওয়েবসাইট অ্যাকাউন্টের (শিক্ষার্থী ও শিক্ষক) পাসওয়ার্ড পরিবর্তন করা যাবে। ড্যাশবোর্ড ইউজারদের পাসওয়ার্ড শুধুমাত্র ড্যাশবোর্ড থেকেই পরিবর্তনযোগ্য।"
                : "Only Website Accounts (Students & Teachers) can reset passwords here. Dashboard users must update passwords from the Dashboard."}
            </span>
          </div>

          <div>
            <label
              htmlFor="forgot-identifier"
              className="block text-xs font-semibold text-slate-700 mb-1"
            >
              {isBn ? "ইউজার আইডি বা ইমেইল *" : "User ID or Email *"}
            </label>
            <input
              id="forgot-identifier"
              type="text"
              required
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="macsinfo17@gmail.com"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-english focus:outline-none focus:border-emerald-brand-700 focus:ring-2 focus:ring-emerald-brand-500/20 transition"
            />
          </div>

          <div>
            <label
              htmlFor="forgot-new-password"
              className="block text-xs font-semibold text-slate-700 mb-1"
            >
              {isBn ? "নতুন পাসওয়ার্ড *" : "New Password *"}
            </label>
            <div className="relative">
              <input
                id="forgot-new-password"
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-300 pl-3.5 pr-11 py-2.5 text-sm font-english focus:outline-none focus:border-emerald-brand-700 focus:ring-2 focus:ring-emerald-brand-500/20 transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-500 hover:text-emerald-brand-800 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="forgot-confirm-password"
              className="block text-xs font-semibold text-slate-700 mb-1"
            >
              {isBn ? "নতুন পাসওয়ার্ড নিশ্চিত করুন *" : "Confirm New Password *"}
            </label>
            <div className="relative">
              <input
                id="forgot-confirm-password"
                type={showConfirmPassword ? "text" : "password"}
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-300 pl-3.5 pr-11 py-2.5 text-sm font-english focus:outline-none focus:border-emerald-brand-700 focus:ring-2 focus:ring-emerald-brand-500/20 transition"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                aria-label={
                  showConfirmPassword ? "Hide password" : "Show password"
                }
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-500 hover:text-emerald-brand-800 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                {showConfirmPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white font-bold text-sm shadow-md transition-colors cursor-pointer"
          >
            {isBn ? "পাসওয়ার্ড পরিবর্তন করুন" : "Update Password"}
          </button>

          <div className="pt-1 text-center">
            <button
              type="button"
              onClick={() => handleSwitchView("login")}
              className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-brand-800 hover:underline cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{isBn ? "লগইন পেজে ফিরে যান" : "Back to Sign In"}</span>
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
}
