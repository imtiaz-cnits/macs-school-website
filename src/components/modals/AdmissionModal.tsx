"use client";

import { useMemo, useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { SearchableSelect } from "@/components/ui/SearchableSelect";
import { ModernDatePicker } from "@/components/ui/ModernDatePicker";
import { useSiteUI } from "@/context/SiteUIContext";
import { ADMISSION_CLASSES, tText } from "@/data/siteData";
import { getAcademicSession } from "@/lib/dateUtils";

type AdmissionStep = 1 | 2 | 3 | "success";

export function AdmissionModal() {
  const { isAdmissionOpen, closeAdmissionModal, language } = useSiteUI();
  const isBn = language === "bn";
  const session = getAcademicSession();

  const classOptions = useMemo(
    () =>
      ADMISSION_CLASSES.map((item) => ({
        value: item.value,
        label: tText(item.label, language),
      })),
    [language],
  );

  const [step, setStep] = useState<AdmissionStep>(1);
  const [studentName, setStudentName] = useState("");
  const [targetClass, setTargetClass] = useState(ADMISSION_CLASSES[0].value);
  const [dob, setDob] = useState("2018-05-15");
  const [fatherName, setFatherName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("Jalalpur, Pabna Sadar, Pabna");
  const [trackingId, setTrackingId] = useState(`MACS-${session.startYear}-8492`);

  const selectedClassLabel =
    classOptions.find((c) => c.value === targetClass)?.label ??
    classOptions[0].label;

  const handleClose = () => {
    closeAdmissionModal();
    setStep(1);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setTrackingId(`MACS-${session.startYear}-${randomCode}`);
    setStep("success");
  };

  const stepIndicators: Array<{ num: 1 | 2 | 3; label: string }> = [
    { num: 1, label: isBn ? "১. শিক্ষার্থীর তথ্য" : "1. Student Info" },
    { num: 2, label: isBn ? "২. অভিভাবক ও ঠিকানা" : "2. Guardian & Address" },
    { num: 3, label: isBn ? "৩. ছবি ও ডকুমেন্ট" : "3. Photo & Docs" },
  ];

  return (
    <Modal
      isOpen={isAdmissionOpen}
      onClose={handleClose}
      title={
        isBn
          ? `অনলাইন ভর্তি ফর্মফিলাপ (${session.bn} শিক্ষাবর্ষ)`
          : `Online Admission Form (${session.en} Session)`
      }
      subtitle={
        isBn
          ? "প্রাথমিক শাখা (প্রথম থেকে পঞ্চম শ্রেণি)"
          : "Primary Wing (Class 1 to Class 5)"
      }
      maxWidth="xl"
    >
      {step !== "success" && (
        <div className="px-5 sm:px-6 pt-4">
          <div className="grid grid-cols-3 gap-2 text-center text-[11px] sm:text-xs font-semibold">
            {stepIndicators.map((item) => {
              const isActive = step === item.num;
              return (
                <div
                  key={item.num}
                  className={`py-2 px-1.5 rounded-xl transition-colors ${
                    isActive
                      ? "bg-emerald-brand-800 text-white shadow-sm"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {item.label}
                </div>
              );
            })}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4">
        {/* Step 1 */}
        {step === 1 && (
          <div className="space-y-4 animate-fade-in">
            <div>
              <label
                htmlFor="adm-name-bn"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                {isBn ? "শিক্ষার্থীর পূর্ণ নাম *" : "Student Full Name *"}
              </label>
              <input
                id="adm-name-bn"
                type="text"
                required
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder={isBn ? "যেমন: তানভীর আহমেদ" : "e.g. Tanvir Ahmed"}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-brand-700 focus:ring-2 focus:ring-emerald-brand-500/20 transition"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <SearchableSelect
                id="adm-class"
                label={isBn ? "ভর্তিচ্ছু শ্রেণি (১ম–৫ম) *" : "Target Class (1–5) *"}
                options={classOptions}
                value={targetClass}
                onChange={setTargetClass}
              />

              <ModernDatePicker
                id="adm-dob"
                label={isBn ? "জন্ম তারিখ *" : "Date of Birth *"}
                value={dob}
                onChange={setDob}
                minYear={2005}
                maxYear={session.startYear}
                todayLabel={isBn ? "আজ" : "Today"}
                closeLabel={isBn ? "বন্ধ করুন" : "Close"}
              />
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-5 py-2.5 rounded-xl bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white font-semibold text-sm inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>{isBn ? "পরবর্তী ধাপ" : "Next Step"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div className="space-y-4 animate-fade-in">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label
                  htmlFor="adm-father"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  {isBn ? "পিতার নাম *" : "Father's Name *"}
                </label>
                <input
                  id="adm-father"
                  type="text"
                  required
                  value={fatherName}
                  onChange={(e) => setFatherName(e.target.value)}
                  placeholder={isBn ? "পিতার পূর্ণ নাম" : "Father's full name"}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-brand-700 focus:ring-2 focus:ring-emerald-brand-500/20 transition"
                />
              </div>
              <div>
                <label
                  htmlFor="adm-phone"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  {isBn ? "অভিভাবকের মোবাইল নম্বর *" : "Guardian Mobile Number *"}
                </label>
                <input
                  id="adm-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="017XXXXXXXX"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-english focus:outline-none focus:border-emerald-brand-700 focus:ring-2 focus:ring-emerald-brand-500/20 transition"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="adm-address"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                {isBn ? "বর্তমান ঠিকানা" : "Present Address"}
              </label>
              <input
                id="adm-address"
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-english focus:outline-none focus:border-emerald-brand-700 focus:ring-2 focus:ring-emerald-brand-500/20 transition"
              />
            </div>

            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm transition-colors cursor-pointer"
              >
                {isBn ? "পূর্ববর্তী" : "Previous"}
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="px-5 py-2.5 rounded-xl bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white font-semibold text-sm inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>{isBn ? "পরবর্তী ধাপ" : "Next Step"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div className="space-y-4 animate-fade-in">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {isBn ? "শিক্ষার্থীর পাসপোর্ট সাইজ ছবি" : "Student Passport Photo"}
                </label>
                <input
                  type="file"
                  accept="image/*"
                  className="w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-emerald-brand-50 file:text-emerald-brand-800 file:font-semibold file:cursor-pointer"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {isBn
                    ? "জন্ম নিবন্ধন / পূর্ববর্তী মার্কশিট"
                    : "Birth Certificate / Marksheet"}
                </label>
                <input
                  type="file"
                  accept=".pdf,image/*"
                  className="w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-emerald-brand-50 file:text-emerald-brand-800 file:font-semibold file:cursor-pointer"
                />
              </div>
            </div>

            <div className="bg-emerald-brand-50 border border-emerald-brand-200 rounded-2xl p-3.5 text-sm space-y-1">
              <p>
                <strong>{isBn ? "শিক্ষার্থীর নাম:" : "Student Name:"}</strong>{" "}
                {studentName.trim() || (isBn ? "তানভীর আহমেদ" : "Tanvir Ahmed")}
              </p>
              <p>
                <strong>{isBn ? "ভর্তিচ্ছু শ্রেণি:" : "Target Class:"}</strong>{" "}
                {selectedClassLabel}
              </p>
              <p>
                <strong>{isBn ? "জন্ম তারিখ:" : "Date of Birth:"}</strong>{" "}
                <span className="font-english">{dob}</span>
              </p>
              <p>
                <strong>{isBn ? "পিতার নাম:" : "Father's Name:"}</strong>{" "}
                {fatherName.trim() ||
                  (isBn ? "মোঃ রফিকুল ইসলাম" : "Md. Rafiqul Islam")}
              </p>
              <p>
                <strong>{isBn ? "মোবাইল নম্বর:" : "Mobile:"}</strong>{" "}
                <span className="font-english">
                  {phone.trim() || "01700-000000"}
                </span>
              </p>
            </div>

            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm transition-colors cursor-pointer"
              >
                {isBn ? "সংশোধন করুন" : "Edit Info"}
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-amber-brand-500 hover:bg-amber-brand-600 text-slate-950 font-bold text-sm shadow-md transition-colors cursor-pointer"
              >
                {isBn ? "আবেদন জমা দিন" : "Submit Application"}
              </button>
            </div>
          </div>
        )}

        {/* Success View */}
        {step === "success" && (
          <div className="text-center py-4 space-y-3 animate-scale-in">
            <div className="w-14 h-14 rounded-full bg-emerald-brand-100 text-emerald-brand-700 flex items-center justify-center mx-auto">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h4 className="font-heading text-xl font-bold text-slate-900">
              {isBn
                ? "ভর্তি আবেদন সফলভাবে গৃহীত হয়েছে!"
                : "Admission Application Submitted!"}
            </h4>
            <p className="text-sm text-slate-600">
              {isBn
                ? "আপনার আবেদন তথ্য সফলভাবে সংরক্ষিত হয়েছে। পরবর্তী নির্দেশনার জন্য ট্র্যাকিং আইডি সংরক্ষণ করুন।"
                : "Your application has been recorded successfully. Please keep your tracking ID for future updates."}
            </p>
            <div className="bg-slate-100 rounded-2xl p-3.5 inline-block">
              <span className="text-xs text-slate-500 block">
                {isBn ? "অ্যাপ্লিকেশন ট্র্যাকিং আইডি" : "Application Tracking ID"}
              </span>
              <strong className="font-english text-lg text-emerald-brand-800">
                {trackingId}
              </strong>
            </div>
            <div>
              <button
                type="button"
                onClick={handleClose}
                className="mt-2 px-6 py-2.5 rounded-xl bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                {isBn ? "সম্পন্ন করুন" : "Done"}
              </button>
            </div>
          </div>
        )}
      </form>
    </Modal>
  );
}
