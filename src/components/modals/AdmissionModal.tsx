"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import Image from "next/image";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle,
  Copy,
  FileText,
  GraduationCap,
  ImagePlus,
  Info,
  Loader2,
  Phone,
  Send,
  ShieldCheck,
  Trash2,
  Upload,
} from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { SearchableSelect } from "@/components/ui/SearchableSelect";
import { ModernDatePicker } from "@/components/ui/ModernDatePicker";
import { useSiteUI } from "@/context/SiteUIContext";
import { ADMISSION_CLASSES, SITE_INFO, tText } from "@/data/siteData";
import { getAcademicSession } from "@/lib/dateUtils";

type AdmissionStep = 1 | 2 | 3 | "success";

interface SubmittedApplicationSummary {
  trackingId: string;
  sessionYear: string;
  targetClass: string;
  targetClassLabel: string;
  preferredShift: string;
  studentNameEn: string;
  studentNameBn: string | null;
  guardianMobileMasked: string;
  hasPhoto: boolean;
  hasDocument: boolean;
  submittedAt: string | null;
}

const MAX_PHOTO_BYTES = 2 * 1024 * 1024;
const MAX_DOC_BYTES = 4 * 1024 * 1024;

const BANGLA_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

function toBanglaDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => BANGLA_DIGITS[Number(d)] ?? d);
}

function normalizeClientBdMobile(raw: string): string | null {
  const ascii = raw.replace(/[০-৯]/g, (ch) => {
    const idx = BANGLA_DIGITS.indexOf(ch);
    return idx >= 0 ? String(idx) : ch;
  });
  const digits = ascii.replace(/\D/g, "");
  if (digits.length === 11 && /^01[3-9]\d{8}$/.test(digits)) {
    return digits;
  }
  if (digits.length === 13 && /^8801[3-9]\d{8}$/.test(digits)) {
    return digits.slice(2);
  }
  if (digits.length === 10 && /^1[3-9]\d{8}$/.test(digits)) {
    return `0${digits}`;
  }
  return null;
}

function computeAgeDisplay(
  isoDate: string,
  isBn: boolean,
): string | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return null;
  const dob = new Date(
    Number(match[1]),
    Number(match[2]) - 1,
    Number(match[3]),
  );
  const now = new Date();
  if (Number.isNaN(dob.getTime()) || dob > now) return null;

  let years = now.getFullYear() - dob.getFullYear();
  let months = now.getMonth() - dob.getMonth();
  if (now.getDate() < dob.getDate()) {
    months -= 1;
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  if (years < 0) return null;

  if (isBn) {
    return months > 0
      ? `বয়স: ${toBanglaDigits(years)} বছর ${toBanglaDigits(months)} মাস`
      : `বয়স: ${toBanglaDigits(years)} বছর`;
  }
  return months > 0 ? `Age: ${years} yrs ${months} mos` : `Age: ${years} yrs`;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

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

  const shiftOptions = useMemo(
    () => [
      {
        value: "morning",
        label: isBn ? "প্রভাতী শিফট (Morning)" : "Morning Shift",
      },
      {
        value: "day",
        label: isBn ? "দিবা শিফট (Day)" : "Day Shift",
      },
      {
        value: "any",
        label: isBn ? "যেকোনো শিফট (অফিস নির্ধারিত)" : "Any Shift (Office Assigned)",
      },
    ],
    [isBn],
  );

  const religionOptions = useMemo(
    () => [
      { value: "Islam", label: isBn ? "ইসলাম (Islam)" : "Islam" },
      { value: "Hinduism", label: isBn ? "হিন্দু (Hinduism)" : "Hinduism" },
      { value: "Christianity", label: isBn ? "খ্রিস্টান (Christianity)" : "Christianity" },
      { value: "Buddhism", label: isBn ? "বৌদ্ধ (Buddhism)" : "Buddhism" },
      { value: "Other", label: isBn ? "অন্যান্য (Other)" : "Other" },
    ],
    [isBn],
  );

  const bloodGroupOptions = useMemo(
    () => [
      { value: "", label: isBn ? "জানা নেই / ঐচ্ছিক" : "Not Known / Optional" },
      { value: "A+", label: "A+" },
      { value: "A-", label: "A-" },
      { value: "B+", label: "B+" },
      { value: "B-", label: "B-" },
      { value: "AB+", label: "AB+" },
      { value: "AB-", label: "AB-" },
      { value: "O+", label: "O+" },
      { value: "O-", label: "O-" },
    ],
    [isBn],
  );

  const [step, setStep] = useState<AdmissionStep>(1);
  const [showGuide, setShowGuide] = useState(false);

  // Step 1 — Student & Academic
  const [studentNameEn, setStudentNameEn] = useState("");
  const [studentNameBn, setStudentNameBn] = useState("");
  const [targetClass, setTargetClass] = useState(ADMISSION_CLASSES[0].value);
  const [preferredShift, setPreferredShift] = useState("any");
  const [dateOfBirth, setDateOfBirth] = useState("2018-05-15");
  const [gender, setGender] = useState<"Male" | "Female" | "Other">("Male");
  const [religion, setReligion] = useState("Islam");
  const [bloodGroup, setBloodGroup] = useState("");
  const [birthCertificateNo, setBirthCertificateNo] = useState("");
  const [previousSchool, setPreviousSchool] = useState("");
  const [previousClass, setPreviousClass] = useState("");

  // Step 2 — Parents, Guardian & Address
  const [fatherName, setFatherName] = useState("");
  const [fatherOccupation, setFatherOccupation] = useState("");
  const [fatherMobile, setFatherMobile] = useState("");
  const [motherName, setMotherName] = useState("");
  const [motherOccupation, setMotherOccupation] = useState("");
  const [motherMobile, setMotherMobile] = useState("");
  const [guardianMobile, setGuardianMobile] = useState("");
  const [guardianEmail, setGuardianEmail] = useState("");
  const [presentAddress, setPresentAddress] = useState("");
  const [sameAsPresent, setSameAsPresent] = useState(true);
  const [permanentAddress, setPermanentAddress] = useState("");
  const [applicantNote, setApplicantNote] = useState("");

  // Step 3 — Attachments, Declaration & Submission
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState<string | null>(null);
  const [documentFile, setDocumentFile] = useState<File | null>(null);
  const [declarationAccepted, setDeclarationAccepted] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedApplicationSummary | null>(
    null,
  );
  const [copiedTracking, setCopiedTracking] = useState(false);

  const previewUrlRef = useRef<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return () => {
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
      }
    };
  }, []);

  const showPreviousSchool = targetClass !== "play";
  const ageText = useMemo(
    () => computeAgeDisplay(dateOfBirth, isBn),
    [dateOfBirth, isBn],
  );

  const selectedClassLabel =
    classOptions.find((c) => c.value === targetClass)?.label ??
    classOptions[0].label;

  const selectedShiftLabel =
    shiftOptions.find((s) => s.value === preferredShift)?.label ??
    shiftOptions[2].label;

  const scrollBodyTop = () => {
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const resetFormState = () => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
    setStep(1);
    setShowGuide(false);
    setStudentNameEn("");
    setStudentNameBn("");
    setTargetClass(ADMISSION_CLASSES[0].value);
    setPreferredShift("any");
    setDateOfBirth("2018-05-15");
    setGender("Male");
    setReligion("Islam");
    setBloodGroup("");
    setBirthCertificateNo("");
    setPreviousSchool("");
    setPreviousClass("");
    setFatherName("");
    setFatherOccupation("");
    setFatherMobile("");
    setMotherName("");
    setMotherOccupation("");
    setMotherMobile("");
    setGuardianMobile("");
    setGuardianEmail("");
    setPresentAddress("");
    setSameAsPresent(true);
    setPermanentAddress("");
    setApplicantNote("");
    setPhotoFile(null);
    setPhotoPreviewUrl(null);
    setDocumentFile(null);
    setDeclarationAccepted(false);
    setHoneypot("");
    setErrorMessage(null);
    setIsSubmitting(false);
    setSubmitted(null);
    setCopiedTracking(false);
  };

  const handleClose = () => {
    closeAdmissionModal();
    if (step === "success") {
      resetFormState();
    } else {
      setErrorMessage(null);
    }
  };

  const validateStep1 = (): string | null => {
    if (studentNameEn.trim().length < 2) {
      return isBn
        ? "অনুগ্রহ করে শিক্ষার্থীর পূর্ণ নাম (ইংরেজিতে) লিখুন।"
        : "Please enter the student's full name in English.";
    }
    if (!dateOfBirth || !/^\d{4}-\d{2}-\d{2}$/.test(dateOfBirth)) {
      return isBn
        ? "অনুগ্রহ করে সঠিক জন্ম তারিখ নির্বাচন করুন।"
        : "Please select a valid date of birth.";
    }
    return null;
  };

  const validateStep2 = (): string | null => {
    if (fatherName.trim().length < 2) {
      return isBn
        ? "অনুগ্রহ করে পিতার পূর্ণ নাম লিখুন।"
        : "Please enter the father's full name.";
    }
    if (motherName.trim().length < 2) {
      return isBn
        ? "অনুগ্রহ করে মাতার পূর্ণ নাম লিখুন।"
        : "Please enter the mother's full name.";
    }
    if (!normalizeClientBdMobile(guardianMobile)) {
      return isBn
        ? "অনুগ্রহ করে সঠিক ১১ ডিজিটের অভিভাবকের মোবাইল নম্বর দিন (যেমন: 017XXXXXXXX)।"
        : "Please enter a valid 11-digit Bangladeshi guardian mobile number (e.g. 017XXXXXXXX).";
    }
    if (fatherMobile.trim() !== "" && !normalizeClientBdMobile(fatherMobile)) {
      return isBn
        ? "পিতার মোবাইল নম্বরটি সঠিক ১১ ডিজিটের হতে হবে অথবা খালি রাখুন।"
        : "Father's mobile must be a valid Bangladeshi number or left blank.";
    }
    if (motherMobile.trim() !== "" && !normalizeClientBdMobile(motherMobile)) {
      return isBn
        ? "মাতার মোবাইল নম্বরটি সঠিক ১১ ডিজিটের হতে হবে অথবা খালি রাখুন।"
        : "Mother's mobile must be a valid Bangladeshi number or left blank.";
    }
    if (presentAddress.trim().length < 4) {
      return isBn
        ? "অনুগ্রহ করে বর্তমান ঠিকানা লিখুন।"
        : "Please enter the present address.";
    }
    if (!sameAsPresent && permanentAddress.trim().length < 4) {
      return isBn
        ? "অনুগ্রহ করে স্থায়ী ঠিকানা লিখুন অথবা 'বর্তমান ঠিকানার অনুরূপ' নির্বাচন করুন।"
        : "Please enter the permanent address or select 'Same as present address'.";
    }
    return null;
  };

  const goToStep = (target: 1 | 2 | 3) => {
    setErrorMessage(null);
    if (target === 2) {
      const err = validateStep1();
      if (err) {
        setErrorMessage(err);
        scrollBodyTop();
        return;
      }
    }
    if (target === 3) {
      const err1 = validateStep1();
      if (err1) {
        setStep(1);
        setErrorMessage(err1);
        scrollBodyTop();
        return;
      }
      const err2 = validateStep2();
      if (err2) {
        setStep(2);
        setErrorMessage(err2);
        scrollBodyTop();
        return;
      }
    }
    setStep(target);
    scrollBodyTop();
  };

  const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    e.target.value = "";
    if (!file) return;

    setErrorMessage(null);
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setErrorMessage(
        isBn
          ? "ছবির জন্য শুধুমাত্র JPG, PNG অথবা WebP ফরম্যাট গ্রহণযোগ্য।"
          : "Only JPG, PNG, or WebP images are accepted for student photo.",
      );
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setErrorMessage(
        isBn
          ? "শিক্ষার্থীর ছবির সাইজ ২ এমবি (2 MB)-এর কম হতে হবে।"
          : "Student photo must be 2 MB or smaller.",
      );
      return;
    }

    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
    }
    const nextUrl = URL.createObjectURL(file);
    previewUrlRef.current = nextUrl;
    setPhotoFile(file);
    setPhotoPreviewUrl(nextUrl);
  };

  const clearPhoto = () => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
    setPhotoFile(null);
    setPhotoPreviewUrl(null);
  };

  const handleDocumentChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    e.target.value = "";
    if (!file) return;

    setErrorMessage(null);
    if (
      !["application/pdf", "image/jpeg", "image/png", "image/webp"].includes(
        file.type,
      )
    ) {
      setErrorMessage(
        isBn
          ? "ডকুমেন্টের জন্য শুধুমাত্র PDF, JPG, PNG অথবা WebP ফাইল গ্রহণযোগ্য।"
          : "Only PDF, JPG, PNG, or WebP files are accepted for documents.",
      );
      return;
    }
    if (file.size > MAX_DOC_BYTES) {
      setErrorMessage(
        isBn
          ? "ডকুমেন্ট ফাইলের সাইজ ৪ এমবি (4 MB)-এর কম হতে হবে।"
          : "Document file must be 4 MB or smaller.",
      );
      return;
    }

    setDocumentFile(file);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const err1 = validateStep1();
    if (err1) {
      setStep(1);
      setErrorMessage(err1);
      scrollBodyTop();
      return;
    }
    const err2 = validateStep2();
    if (err2) {
      setStep(2);
      setErrorMessage(err2);
      scrollBodyTop();
      return;
    }
    if (!declarationAccepted) {
      setErrorMessage(
        isBn
          ? "আবেদন জমা দেওয়ার আগে তথ্যের সত্যতা নিশ্চিতকরণ ঘরে টিক দিন।"
          : "Please check the confirmation declaration before submitting.",
      );
      scrollBodyTop();
      return;
    }

    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("sessionYear", session.en);
      formData.append("targetClass", targetClass);
      formData.append("preferredShift", preferredShift);
      formData.append("studentNameEn", studentNameEn.trim());
      if (studentNameBn.trim()) formData.append("studentNameBn", studentNameBn.trim());
      formData.append("dateOfBirth", dateOfBirth);
      formData.append("gender", gender);
      if (religion) formData.append("religion", religion);
      if (bloodGroup) formData.append("bloodGroup", bloodGroup);
      if (birthCertificateNo.trim()) {
        formData.append("birthCertificateNo", birthCertificateNo.trim());
      }
      if (showPreviousSchool && previousSchool.trim()) {
        formData.append("previousSchool", previousSchool.trim());
      }
      if (showPreviousSchool && previousClass.trim()) {
        formData.append("previousClass", previousClass.trim());
      }
      formData.append("fatherName", fatherName.trim());
      if (fatherOccupation.trim()) {
        formData.append("fatherOccupation", fatherOccupation.trim());
      }
      if (fatherMobile.trim()) formData.append("fatherMobile", fatherMobile.trim());
      formData.append("motherName", motherName.trim());
      if (motherOccupation.trim()) {
        formData.append("motherOccupation", motherOccupation.trim());
      }
      if (motherMobile.trim()) formData.append("motherMobile", motherMobile.trim());
      formData.append("guardianMobile", guardianMobile.trim());
      if (guardianEmail.trim()) formData.append("guardianEmail", guardianEmail.trim());
      formData.append("presentAddress", presentAddress.trim());
      formData.append(
        "permanentAddress",
        sameAsPresent ? presentAddress.trim() : permanentAddress.trim(),
      );
      if (applicantNote.trim()) formData.append("applicantNote", applicantNote.trim());
      formData.append("locale", language);
      formData.append("website_hp", honeypot);
      if (photoFile) formData.append("photo", photoFile);
      if (documentFile) formData.append("document", documentFile);

      const response = await fetch("/api/admissions", {
        method: "POST",
        body: formData,
        credentials: "same-origin",
        headers: {
          Accept: "application/json",
        },
      });

      const data = (await response.json().catch(() => null)) as
        | (SubmittedApplicationSummary & {
            error?: string;
            code?: string;
            retryAfterSeconds?: number;
          })
        | null;

      if (!response.ok || !data?.trackingId) {
        if (response.status === 429) {
          const mins = Math.max(
            1,
            Math.ceil((data?.retryAfterSeconds ?? 600) / 60),
          );
          setErrorMessage(
            isBn
              ? `অল্প সময়ে একাধিক আবেদন করা হয়েছে। অনুগ্রহ করে প্রায় ${toBanglaDigits(mins)} মিনিট পর আবার চেষ্টা করুন।`
              : `Too many applications submitted recently. Please wait about ${mins} minute(s) and try again.`,
          );
        } else {
          setErrorMessage(
            data?.error ??
              (isBn
                ? "আবেদনটি জমা দেওয়া যায়নি। অনুগ্রহ করে তথ্যগুলো যাচাই করে আবার চেষ্টা করুন।"
                : "Could not submit your application. Please verify all fields and try again."),
          );
        }
        scrollBodyTop();
        return;
      }

      setSubmitted(data);
      setStep("success");
      scrollBodyTop();
    } catch {
      setErrorMessage(
        isBn
          ? "সার্ভারের সাথে সংযোগ স্থাপন করা যাচ্ছে না। অনুগ্রহ করে কিছুক্ষণ পর চেষ্টা করুন অথবা অফিসে কল করুন।"
          : "Unable to reach the admission server right now. Please try again shortly or call the school office.",
      );
      scrollBodyTop();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyTracking = async () => {
    if (!submitted?.trackingId) return;
    try {
      await navigator.clipboard.writeText(submitted.trackingId);
      setCopiedTracking(true);
      setTimeout(() => setCopiedTracking(false), 2200);
    } catch {
      // Clipboard unavailable in insecure context
    }
  };

  const stepIndicators: Array<{ num: 1 | 2 | 3; label: string }> = [
    { num: 1, label: isBn ? "১. শিক্ষার্থীর তথ্য" : "1. Student Info" },
    { num: 2, label: isBn ? "২. অভিভাবক ও ঠিকানা" : "2. Parents & Address" },
    { num: 3, label: isBn ? "৩. ডকুমেন্ট ও জমা" : "3. Docs & Submit" },
  ];

  const inputClass =
    "w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-brand-700 focus:ring-2 focus:ring-emerald-brand-500/20 transition";

  return (
    <Modal
      isOpen={isAdmissionOpen}
      onClose={handleClose}
      icon={<GraduationCap className="w-5 h-5 text-amber-brand-300" />}
      title={
        isBn
          ? `অনলাইন ভর্তি আবেদন ফর্ম (${session.bn} শিক্ষাবর্ষ)`
          : `Online Admission Application (${session.en} Session)`
      }
      subtitle={
        isBn
          ? "প্লে থেকে দশম শ্রেণি • প্রভাতী ও দিবা শিফট"
          : "Play to Class 10 • Morning & Day Shifts"
      }
      maxWidth="2xl"
    >
      {/* Fixed Step Progress Header */}
      {step !== "success" && (
        <div className="px-5 sm:px-6 pt-4 pb-3 border-b border-slate-100 bg-slate-50/70">
          <div className="grid grid-cols-3 gap-2 text-center text-[11px] sm:text-xs font-semibold">
            {stepIndicators.map((item) => {
              const isActive = step === item.num;
              const isCompleted = typeof step === "number" && step > item.num;
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => {
                    if (isCompleted || item.num < (typeof step === "number" ? step : 1)) {
                      goToStep(item.num);
                    }
                  }}
                  className={`py-2 px-2 rounded-xl transition-all inline-flex items-center justify-center gap-1.5 ${
                    isActive
                      ? "bg-emerald-brand-800 text-white shadow-sm"
                      : isCompleted
                        ? "bg-emerald-brand-100 text-emerald-brand-900 hover:bg-emerald-brand-200 cursor-pointer"
                        : "bg-white border border-slate-200 text-slate-500 cursor-default"
                  }`}
                >
                  {isCompleted && <Check className="w-3.5 h-3.5 shrink-0" />}
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        {/* Scrollable Body */}
        <div
          ref={scrollContainerRef}
          className="max-h-[64vh] overflow-y-auto px-5 sm:px-6 py-4 space-y-4"
        >
          {/* Hidden anti-bot honeypot */}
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

          {/* Error Banner */}
          {errorMessage && (
            <div
              role="alert"
              className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs sm:text-sm text-rose-800 flex items-start gap-2.5 animate-fade-in"
            >
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span className="font-medium leading-relaxed">{errorMessage}</span>
            </div>
          )}

          {/* ================= STEP 1: STUDENT & ACADEMIC ================= */}
          {step === 1 && (
            <div className="space-y-4 animate-fade-in">
              {/* Informative Admission Guidelines Card */}
              <div className="rounded-2xl border border-emerald-brand-200 bg-emerald-brand-50/70 p-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <Info className="w-4 h-4 text-emerald-brand-800 shrink-0 mt-0.5" />
                    <div className="text-xs text-emerald-brand-950 leading-relaxed">
                      <p className="font-bold">
                        {isBn
                          ? `ভর্তি নির্দেশিকা (${session.bn} শিক্ষাবর্ষ)`
                          : `Admission Guide (${session.en} Session)`}
                      </p>
                      <p className="text-emerald-brand-900/90 mt-0.5">
                        {isBn
                          ? "অনলাইনে আবেদন জমা দেওয়ার পর একটি ট্র্যাকিং আইডি পাবেন। অফিস থেকে ফোনে/SMS-এ সাক্ষাৎকার ও কাগজপত্র যাচাইয়ের তারিখ জানানো হবে।"
                          : "After submitting online, you will receive an official Tracking ID. Our office will contact you by phone/SMS for assessment and document verification."}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowGuide((v) => !v)}
                    className="text-[11px] font-bold text-emerald-brand-800 hover:text-emerald-brand-950 underline shrink-0 cursor-pointer"
                  >
                    {showGuide
                      ? isBn
                        ? "সংক্ষিপ্ত করুন"
                        : "Hide"
                      : isBn
                        ? "প্রয়োজনীয় কাগজপত্র"
                        : "Required Docs"}
                  </button>
                </div>

                {showGuide && (
                  <div className="mt-3 pt-2.5 border-t border-emerald-brand-200/80 grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11.5px] text-emerald-brand-950">
                    <ul className="space-y-1 list-disc pl-4">
                      <li>
                        {isBn
                          ? "শিক্ষার্থীর ২ কপি পাসপোর্ট সাইজ রঙিন ছবি"
                          : "2 copies of student passport-size photo"}
                      </li>
                      <li>
                        {isBn
                          ? "অনলাইন জন্ম নিবন্ধন সনদের ফটোকপি"
                          : "Photocopy of online Birth Certificate"}
                      </li>
                      <li>
                        {isBn
                          ? "পিতা ও মাতার জাতীয় পরিচয়পত্রের (NID) কপি"
                          : "Photocopy of Father's & Mother's NID"}
                      </li>
                    </ul>
                    <div className="space-y-1.5">
                      <p>
                        {isBn
                          ? "• ১ম–১০ম শ্রেণির জন্য পূর্ববর্তী বিদ্যালয়ের ছাড়পত্র (TC) / মার্কশিট।"
                          : "• Transfer Certificate (TC) / previous marksheet for Class 1–10."}
                      </p>
                      <a
                        href={SITE_INFO.primaryPhoneHref}
                        className="inline-flex items-center gap-1.5 font-bold text-emerald-brand-800 hover:underline"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>
                          {isBn ? "ভর্তি হেল্পলাইন: " : "Admission Helpline: "}
                          <span className="font-english">01896-220299</span>
                        </span>
                      </a>
                    </div>
                  </div>
                )}
              </div>

              {/* Target Class & Preferred Shift */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <SearchableSelect
                  id="adm-class"
                  label={
                    isBn
                      ? "ভর্তিচ্ছু শ্রেণি (প্লে–১০ম) *"
                      : "Target Class (Play–Class 10) *"
                  }
                  options={classOptions}
                  value={targetClass}
                  onChange={setTargetClass}
                  isEnglish={!isBn}
                />

                <SearchableSelect
                  id="adm-shift"
                  label={isBn ? "পছন্দের শিফট" : "Preferred Shift"}
                  options={shiftOptions}
                  value={preferredShift}
                  onChange={setPreferredShift}
                  isEnglish={!isBn}
                />
              </div>

              {/* Student Names */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="adm-name-en"
                    className="block text-xs font-bold text-slate-700 mb-1"
                  >
                    {isBn
                      ? "শিক্ষার্থীর পূর্ণ নাম (ইংরেজিতে) *"
                      : "Student Full Name (English) *"}
                  </label>
                  <input
                    id="adm-name-en"
                    type="text"
                    required
                    value={studentNameEn}
                    onChange={(e) => setStudentNameEn(e.target.value)}
                    placeholder="e.g. Tanvir Ahmed"
                    className={`${inputClass} font-english`}
                  />
                </div>
                <div>
                  <label
                    htmlFor="adm-name-bn"
                    className="block text-xs font-bold text-slate-700 mb-1"
                  >
                    {isBn
                      ? "শিক্ষার্থীর নাম (বাংলায় — ঐচ্ছিক)"
                      : "Student Name in Bangla (Optional)"}
                  </label>
                  <input
                    id="adm-name-bn"
                    type="text"
                    value={studentNameBn}
                    onChange={(e) => setStudentNameBn(e.target.value)}
                    placeholder="যেমন: তানভীর আহমেদ"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* DOB + Dynamic Age & Gender */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-start">
                <div>
                  <ModernDatePicker
                    id="adm-dob"
                    label={isBn ? "জন্ম তারিখ *" : "Date of Birth *"}
                    value={dateOfBirth}
                    onChange={setDateOfBirth}
                    minYear={2004}
                    maxYear={session.startYear}
                    todayLabel={isBn ? "আজ" : "Today"}
                    closeLabel={isBn ? "বন্ধ করুন" : "Close"}
                  />
                  {ageText && (
                    <p className="mt-1 text-[11px] font-semibold text-emerald-brand-800">
                      {ageText}
                    </p>
                  )}
                </div>

                <div>
                  <span className="block text-xs font-bold text-slate-700 mb-1.5">
                    {isBn ? "লিঙ্গ (Gender) *" : "Gender *"}
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {(
                      [
                        { value: "Male", bn: "ছাত্র", en: "Male" },
                        { value: "Female", bn: "ছাত্রী", en: "Female" },
                        { value: "Other", bn: "অন্যান্য", en: "Other" },
                      ] as const
                    ).map((g) => {
                      const active = gender === g.value;
                      return (
                        <button
                          key={g.value}
                          type="button"
                          onClick={() => setGender(g.value)}
                          className={`py-2.5 px-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                            active
                              ? "border-emerald-brand-700 bg-emerald-brand-50 text-emerald-brand-900 ring-2 ring-emerald-brand-500/20"
                              : "border-slate-300 bg-white text-slate-600 hover:border-emerald-brand-400"
                          }`}
                        >
                          {isBn ? g.bn : g.en}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Religion, Blood Group, Birth Certificate No */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <SearchableSelect
                  id="adm-religion"
                  label={isBn ? "ধর্ম" : "Religion"}
                  options={religionOptions}
                  value={religion}
                  onChange={setReligion}
                  isEnglish={!isBn}
                />

                <SearchableSelect
                  id="adm-blood"
                  label={isBn ? "রক্তের গ্রুপ" : "Blood Group"}
                  options={bloodGroupOptions}
                  value={bloodGroup}
                  onChange={setBloodGroup}
                  isEnglish
                />

                <div>
                  <label
                    htmlFor="adm-brc"
                    className="block text-xs font-bold text-slate-700 mb-1.5"
                  >
                    {isBn ? "জন্ম নিবন্ধন নম্বর (ঐচ্ছিক)" : "Birth Cert. No (Optional)"}
                  </label>
                  <input
                    id="adm-brc"
                    type="text"
                    value={birthCertificateNo}
                    onChange={(e) => setBirthCertificateNo(e.target.value)}
                    placeholder="17-digit number"
                    className={`${inputClass} font-english`}
                  />
                </div>
              </div>

              {/* Dynamic Conditional Previous School Section (shown for Nursery to Class 10) */}
              {showPreviousSchool && (
                <div className="rounded-2xl border border-amber-brand-300/80 bg-amber-brand-50/50 p-3.5 space-y-3 animate-fade-in">
                  <p className="text-xs font-bold text-amber-brand-900">
                    {isBn
                      ? "পূর্ববর্তী বিদ্যালয়ের তথ্য (নার্সারি থেকে ১০ম শ্রেণির জন্য — ঐচ্ছিক)"
                      : "Previous School Information (For Nursery to Class 10 — Optional)"}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="adm-prev-school"
                        className="block text-xs font-semibold text-slate-700 mb-1"
                      >
                        {isBn ? "পূর্ববর্তী প্রতিষ্ঠানের নাম" : "Previous School Name"}
                      </label>
                      <input
                        id="adm-prev-school"
                        type="text"
                        value={previousSchool}
                        onChange={(e) => setPreviousSchool(e.target.value)}
                        placeholder={
                          isBn ? "পূর্ববর্তী স্কুলের নাম লিখুন" : "Enter previous school name"
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="adm-prev-class"
                        className="block text-xs font-semibold text-slate-700 mb-1"
                      >
                        {isBn ? "সর্বশেষ উত্তীর্ণ শ্রেণি" : "Last Class Completed"}
                      </label>
                      <input
                        id="adm-prev-class"
                        type="text"
                        value={previousClass}
                        onChange={(e) => setPreviousClass(e.target.value)}
                        placeholder={isBn ? "যেমন: চতুর্থ শ্রেণি" : "e.g. Class 4"}
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ================= STEP 2: PARENTS, GUARDIAN & ADDRESS ================= */}
          {step === 2 && (
            <div className="space-y-4 animate-fade-in">
              {/* Father Info */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-3.5 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-brand-800">
                  {isBn ? "পিতার তথ্য" : "Father's Information"}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label
                      htmlFor="adm-father"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      {isBn ? "পিতার পূর্ণ নাম *" : "Father's Full Name *"}
                    </label>
                    <input
                      id="adm-father"
                      type="text"
                      required
                      value={fatherName}
                      onChange={(e) => setFatherName(e.target.value)}
                      placeholder={isBn ? "পিতার পূর্ণ নাম" : "Father's full name"}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="adm-father-occ"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      {isBn ? "পেশা (ঐচ্ছিক)" : "Occupation (Optional)"}
                    </label>
                    <input
                      id="adm-father-occ"
                      type="text"
                      value={fatherOccupation}
                      onChange={(e) => setFatherOccupation(e.target.value)}
                      placeholder={isBn ? "যেমন: ব্যবসা / চাকরি" : "e.g. Business / Service"}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="adm-father-mobile"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      {isBn ? "পিতার মোবাইল (ঐচ্ছিক)" : "Father's Mobile (Opt.)"}
                    </label>
                    <input
                      id="adm-father-mobile"
                      type="tel"
                      value={fatherMobile}
                      onChange={(e) => setFatherMobile(e.target.value)}
                      placeholder="017XXXXXXXX"
                      className={`${inputClass} font-english`}
                    />
                  </div>
                </div>
              </div>

              {/* Mother Info */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-3.5 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-brand-800">
                  {isBn ? "মাতার তথ্য" : "Mother's Information"}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label
                      htmlFor="adm-mother"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      {isBn ? "মাতার পূর্ণ নাম *" : "Mother's Full Name *"}
                    </label>
                    <input
                      id="adm-mother"
                      type="text"
                      required
                      value={motherName}
                      onChange={(e) => setMotherName(e.target.value)}
                      placeholder={isBn ? "মাতার পূর্ণ নাম" : "Mother's full name"}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="adm-mother-occ"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      {isBn ? "পেশা (ঐচ্ছিক)" : "Occupation (Optional)"}
                    </label>
                    <input
                      id="adm-mother-occ"
                      type="text"
                      value={motherOccupation}
                      onChange={(e) => setMotherOccupation(e.target.value)}
                      placeholder={isBn ? "যেমন: গৃহিণী / শিক্ষকতা" : "e.g. Homemaker / Teacher"}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="adm-mother-mobile"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      {isBn ? "মাতার মোবাইল (ঐচ্ছিক)" : "Mother's Mobile (Opt.)"}
                    </label>
                    <input
                      id="adm-mother-mobile"
                      type="tel"
                      value={motherMobile}
                      onChange={(e) => setMotherMobile(e.target.value)}
                      placeholder="018XXXXXXXX"
                      className={`${inputClass} font-english`}
                    />
                  </div>
                </div>
              </div>

              {/* Primary Contact & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="adm-phone"
                    className="block text-xs font-bold text-slate-700 mb-1"
                  >
                    {isBn
                      ? "অভিভাবকের জরুরি / SMS মোবাইল নম্বর *"
                      : "Primary Guardian / SMS Mobile *"}
                  </label>
                  <input
                    id="adm-phone"
                    type="tel"
                    required
                    value={guardianMobile}
                    onChange={(e) => setGuardianMobile(e.target.value)}
                    placeholder="017XXXXXXXX"
                    className={`${inputClass} font-english`}
                  />
                  <p className="mt-1 text-[11px] text-slate-500">
                    {isBn
                      ? "ভর্তি সংক্রান্ত সকল কল ও SMS এই নম্বরে পাঠানো হবে।"
                      : "All admission calls & SMS updates will be sent to this number."}
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="adm-email"
                    className="block text-xs font-bold text-slate-700 mb-1"
                  >
                    {isBn ? "ইমেইল (ঐচ্ছিক)" : "Guardian Email (Optional)"}
                  </label>
                  <input
                    id="adm-email"
                    type="email"
                    value={guardianEmail}
                    onChange={(e) => setGuardianEmail(e.target.value)}
                    placeholder="example@email.com"
                    className={`${inputClass} font-english`}
                  />
                </div>
              </div>

              {/* Addresses */}
              <div className="space-y-3">
                <div>
                  <label
                    htmlFor="adm-address"
                    className="block text-xs font-bold text-slate-700 mb-1"
                  >
                    {isBn ? "বর্তমান ঠিকানা *" : "Present Address *"}
                  </label>
                  <input
                    id="adm-address"
                    type="text"
                    required
                    value={presentAddress}
                    onChange={(e) => setPresentAddress(e.target.value)}
                    placeholder={
                      isBn
                        ? "গ্রাম/মহল্লা, ডাকঘর, উপজেলা, জেলা"
                        : "Village/Area, Post Office, Upazila, District"
                    }
                    className={inputClass}
                  />
                </div>

                <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={sameAsPresent}
                    onChange={(e) => setSameAsPresent(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-emerald-brand-700 focus:ring-emerald-brand-500"
                  />
                  <span>
                    {isBn
                      ? "স্থায়ী ঠিকানা বর্তমান ঠিকানার অনুরূপ"
                      : "Permanent address is the same as present address"}
                  </span>
                </label>

                {!sameAsPresent && (
                  <div className="animate-fade-in">
                    <label
                      htmlFor="adm-perm-address"
                      className="block text-xs font-bold text-slate-700 mb-1"
                    >
                      {isBn ? "স্থায়ী ঠিকানা *" : "Permanent Address *"}
                    </label>
                    <input
                      id="adm-perm-address"
                      type="text"
                      required
                      value={permanentAddress}
                      onChange={(e) => setPermanentAddress(e.target.value)}
                      placeholder={
                        isBn
                          ? "গ্রাম/মহল্লা, ডাকঘর, উপজেলা, জেলা"
                          : "Village/Area, Post Office, Upazila, District"
                      }
                      className={inputClass}
                    />
                  </div>
                )}
              </div>

              {/* Optional Special Note */}
              <div>
                <label
                  htmlFor="adm-note"
                  className="block text-xs font-bold text-slate-700 mb-1"
                >
                  {isBn
                    ? "অতিরিক্ত তথ্য / বিশেষ মন্তব্য (ঐচ্ছিক)"
                    : "Additional Note / Sibling Info (Optional)"}
                </label>
                <textarea
                  id="adm-note"
                  rows={2}
                  value={applicantNote}
                  onChange={(e) => setApplicantNote(e.target.value)}
                  placeholder={
                    isBn
                      ? "ভাই-বোন এই স্কুলে পড়লে তার নাম/শ্রেণি বা অন্য কোনো জরুরি তথ্য..."
                      : "Any sibling studying at MACS, medical notes, or special remarks..."
                  }
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {/* ================= STEP 3: ATTACHMENTS & REVIEW ================= */}
          {step === 3 && (
            <div className="space-y-4 animate-fade-in">
              {/* Interactive File Uploads */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* Student Photo Upload */}
                <div className="rounded-2xl border-2 border-dashed border-slate-300 hover:border-emerald-brand-500 bg-slate-50/70 p-3.5 transition-colors">
                  <div className="text-xs font-bold text-slate-800 mb-2 flex items-center justify-between">
                    <span>
                      {isBn
                        ? "শিক্ষার্থীর ছবি (ঐচ্ছিক)"
                        : "Student Photo (Optional)"}
                    </span>
                    <span className="text-[10px] font-english text-slate-500">
                      JPG/PNG • Max 2MB
                    </span>
                  </div>

                  {photoFile && photoPreviewUrl ? (
                    <div className="flex items-center gap-3 bg-white rounded-xl p-2 border border-emerald-brand-200">
                      <Image
                        src={photoPreviewUrl}
                        alt={studentNameEn || "Student preview"}
                        width={56}
                        height={56}
                        unoptimized
                        className="w-14 h-14 rounded-lg object-cover border border-slate-200 shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-slate-800 truncate">
                          {photoFile.name}
                        </p>
                        <p className="text-[11px] font-english text-emerald-brand-700 font-semibold">
                          {formatFileSize(photoFile.size)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={clearPhoto}
                        aria-label={isBn ? "ছবি মুছুন" : "Remove photo"}
                        className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 transition cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <label className="flex items-center gap-3 cursor-pointer py-1.5">
                      <div className="w-10 h-10 rounded-xl bg-emerald-brand-100 text-emerald-brand-800 flex items-center justify-center shrink-0">
                        <ImagePlus className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <span className="block text-xs font-bold text-emerald-brand-900">
                          {isBn ? "পাসপোর্ট ছবি নির্বাচন করুন" : "Choose Passport Photo"}
                        </span>
                        <span className="block text-[11px] text-slate-500">
                          {isBn ? "ক্লিক করে আপলোড করুন" : "Click to upload image"}
                        </span>
                      </div>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handlePhotoChange}
                        className="sr-only"
                      />
                    </label>
                  )}
                </div>

                {/* Birth Cert / Marksheet Upload */}
                <div className="rounded-2xl border-2 border-dashed border-slate-300 hover:border-emerald-brand-500 bg-slate-50/70 p-3.5 transition-colors">
                  <div className="text-xs font-bold text-slate-800 mb-2 flex items-center justify-between">
                    <span>
                      {isBn
                        ? "জন্ম সনদ / মার্কশিট (ঐচ্ছিক)"
                        : "Birth Cert / Marksheet (Opt.)"}
                    </span>
                    <span className="text-[10px] font-english text-slate-500">
                      PDF/IMG • Max 4MB
                    </span>
                  </div>

                  {documentFile ? (
                    <div className="flex items-center gap-3 bg-white rounded-xl p-2.5 border border-emerald-brand-200">
                      <div className="w-11 h-11 rounded-lg bg-emerald-brand-50 text-emerald-brand-800 flex items-center justify-center shrink-0">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-slate-800 truncate">
                          {documentFile.name}
                        </p>
                        <p className="text-[11px] font-english text-emerald-brand-700 font-semibold">
                          {formatFileSize(documentFile.size)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setDocumentFile(null)}
                        aria-label={isBn ? "ডকুমেন্ট মুছুন" : "Remove document"}
                        className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 transition cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <label className="flex items-center gap-3 cursor-pointer py-1.5">
                      <div className="w-10 h-10 rounded-xl bg-amber-brand-100 text-amber-brand-900 flex items-center justify-center shrink-0">
                        <Upload className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <span className="block text-xs font-bold text-slate-800">
                          {isBn ? "সনদ বা মার্কশিট সংযুক্ত করুন" : "Attach Certificate / Marksheet"}
                        </span>
                        <span className="block text-[11px] text-slate-500">
                          {isBn ? "PDF অথবা স্পষ্ট ছবি" : "PDF or clear scanned photo"}
                        </span>
                      </div>
                      <input
                        type="file"
                        accept="application/pdf,.pdf,image/jpeg,image/png,image/webp"
                        onChange={handleDocumentChange}
                        className="sr-only"
                      />
                    </label>
                  )}
                </div>
              </div>

              {/* Complete Application Summary Review Card */}
              <div className="rounded-2xl border border-emerald-brand-200 bg-emerald-brand-50/60 p-4 space-y-3 text-xs sm:text-sm">
                <div className="flex items-center justify-between border-b border-emerald-brand-200/70 pb-2">
                  <span className="font-heading font-bold text-emerald-brand-950">
                    {isBn ? "আবেদনের সারসংক্ষেপ (চূড়ান্ত যাচাই)" : "Application Summary (Final Review)"}
                  </span>
                  <span className="text-[11px] font-english font-bold px-2.5 py-0.5 rounded-full bg-white text-emerald-brand-800 border border-emerald-brand-200">
                    {session.en}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-1.5 text-xs">
                  <p>
                    <strong className="text-slate-600">{isBn ? "শিক্ষার্থীর নাম:" : "Student Name:"}</strong>{" "}
                    <span className="font-bold text-slate-900 font-english">{studentNameEn.trim()}</span>
                    {studentNameBn.trim() && (
                      <span className="text-slate-600"> ({studentNameBn.trim()})</span>
                    )}
                  </p>
                  <p>
                    <strong className="text-slate-600">{isBn ? "ভর্তিচ্ছু শ্রেণি ও শিফট:" : "Class & Shift:"}</strong>{" "}
                    <span className="font-bold text-emerald-brand-900">
                      {selectedClassLabel} • {selectedShiftLabel}
                    </span>
                  </p>
                  <p>
                    <strong className="text-slate-600">{isBn ? "জন্ম তারিখ ও লিঙ্গ:" : "DOB & Gender:"}</strong>{" "}
                    <span className="font-english font-semibold">{dateOfBirth}</span> ({gender})
                  </p>
                  <p>
                    <strong className="text-slate-600">{isBn ? "পিতা ও মাতা:" : "Parents:"}</strong>{" "}
                    {fatherName.trim()} &amp; {motherName.trim()}
                  </p>
                  <p>
                    <strong className="text-slate-600">{isBn ? "জরুরি মোবাইল:" : "Guardian Mobile:"}</strong>{" "}
                    <span className="font-english font-bold text-emerald-brand-900">
                      {normalizeClientBdMobile(guardianMobile) ?? guardianMobile.trim()}
                    </span>
                  </p>
                  <p className="truncate">
                    <strong className="text-slate-600">{isBn ? "ঠিকানা:" : "Address:"}</strong>{" "}
                    {presentAddress.trim()}
                  </p>
                  {showPreviousSchool && previousSchool.trim() && (
                    <p className="sm:col-span-2">
                      <strong className="text-slate-600">{isBn ? "পূর্ববর্তী বিদ্যালয়:" : "Previous School:"}</strong>{" "}
                      {previousSchool.trim()}
                      {previousClass.trim() ? ` (${previousClass.trim()})` : ""}
                    </p>
                  )}
                </div>
              </div>

              {/* Declaration */}
              <label className="flex items-start gap-2.5 p-3 rounded-xl border border-slate-200 bg-white cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={declarationAccepted}
                  onChange={(e) => setDeclarationAccepted(e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded border-slate-300 text-emerald-brand-700 focus:ring-emerald-brand-500 shrink-0"
                />
                <span className="text-xs text-slate-700 leading-relaxed">
                  {isBn
                    ? "আমি নিশ্চিত করছি যে উপরের প্রদত্ত সকল তথ্য সঠিক এবং ভর্তি যাচাইয়ের সময় প্রয়োজনীয় মূল কাগজপত্র প্রতিষ্ঠানের অফিসে প্রদর্শন করব।"
                    : "I confirm that all information provided above is accurate and I will present original supporting documents at the school office during verification."}
                </span>
              </label>

              <p className="text-[11px] text-slate-500 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-brand-700 shrink-0" />
                <span>
                  {isBn
                    ? "আপনার তথ্য ও সংযুক্ত ফাইল সম্পূর্ণ নিরাপদে প্রতিষ্ঠানের অ্যাডমিশন অফিসে সংরক্ষিত হবে।"
                    : "Your details and uploaded documents are stored privately and reviewed strictly by the MACS Admissions Office."}
                </span>
              </p>
            </div>
          )}

          {/* ================= SUCCESS VIEW ================= */}
          {step === "success" && submitted && (
            <div className="text-center py-3 space-y-4 animate-scale-in">
              <div className="w-16 h-16 rounded-full bg-emerald-brand-100 text-emerald-brand-700 flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle className="w-9 h-9" />
              </div>

              <div className="space-y-1">
                <h4 className="font-heading text-xl font-bold text-slate-900">
                  {isBn
                    ? "ভর্তি আবেদন সফলভাবে জমা হয়েছে!"
                    : "Admission Application Submitted!"}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                  {isBn
                    ? "আপনার আবেদনটি ম্যাকস স্কুল এন্ড কলেজের ভর্তি অফিসে সফলভাবে পৌঁছেছে। পরবর্তী যোগাযোগের জন্য নিচের ট্র্যাকিং আইডি সংরক্ষণ করুন।"
                    : "Your application has been safely received by the MACS School & College Admissions Office. Please keep the Tracking ID below for follow-up."}
                </p>
              </div>

              {/* Tracking ID Box with Copy Button */}
              <div className="inline-flex flex-col sm:flex-row items-center gap-3 bg-emerald-brand-50 border border-emerald-brand-200 rounded-2xl px-5 py-3.5">
                <div className="text-center sm:text-left">
                  <span className="text-[11px] font-semibold text-emerald-brand-800 block">
                    {isBn ? "অ্যাপ্লিকেশন ট্র্যাকিং আইডি" : "Application Tracking ID"}
                  </span>
                  <strong className="font-english text-xl tracking-wider text-emerald-brand-950">
                    {submitted.trackingId}
                  </strong>
                </div>
                <button
                  type="button"
                  onClick={handleCopyTracking}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-emerald-brand-100 border border-emerald-brand-300 text-emerald-brand-900 text-xs font-bold transition cursor-pointer"
                >
                  {copiedTracking ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-brand-700" />
                      <span>{isBn ? "কপি হয়েছে" : "Copied"}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{isBn ? "কপি করুন" : "Copy ID"}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Submitted Summary */}
              <div className="max-w-md mx-auto rounded-2xl border border-slate-200 bg-slate-50 p-3.5 text-left text-xs space-y-1.5">
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">{isBn ? "শিক্ষার্থী:" : "Student:"}</span>
                  <span className="font-bold text-slate-900 font-english">{submitted.studentNameEn}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">{isBn ? "ভর্তিচ্ছু শ্রেণি:" : "Target Class:"}</span>
                  <span className="font-bold text-emerald-brand-900">{selectedClassLabel} ({submitted.sessionYear})</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">{isBn ? "অভিভাবকের মোবাইল:" : "Guardian Mobile:"}</span>
                  <span className="font-english font-bold text-slate-800">{submitted.guardianMobileMasked}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={resetFormState}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs sm:text-sm transition cursor-pointer"
                >
                  {isBn ? "আরেকটি আবেদন করুন" : "Submit Another"}
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-6 py-2.5 rounded-xl bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white font-semibold text-xs sm:text-sm transition cursor-pointer"
                >
                  {isBn ? "সম্পন্ন করুন" : "Done"}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Fixed Action Footer for Steps 1–3 */}
        {step !== "success" && (
          <div className="px-5 sm:px-6 py-3.5 border-t border-slate-200 bg-slate-50 rounded-b-3xl flex items-center justify-between gap-3">
            {step === 1 ? (
              <span className="text-[11px] text-slate-500 hidden sm:inline">
                {isBn ? "* চিহ্নিত ঘরগুলো আবশ্যক" : "* Marked fields are required"}
              </span>
            ) : (
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => goToStep(step === 3 ? 2 : 1)}
                className="px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 font-semibold text-sm inline-flex items-center gap-1.5 transition cursor-pointer disabled:opacity-50"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{isBn ? "পূর্ববর্তী" : "Previous"}</span>
              </button>
            )}

            {step === 1 && (
              <button
                type="button"
                onClick={() => goToStep(2)}
                className="ml-auto px-5 py-2.5 rounded-xl bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white font-semibold text-sm inline-flex items-center gap-1.5 transition cursor-pointer"
              >
                <span>{isBn ? "পরবর্তী ধাপ" : "Next Step"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

            {step === 2 && (
              <button
                type="button"
                onClick={() => goToStep(3)}
                className="px-5 py-2.5 rounded-xl bg-emerald-brand-800 hover:bg-emerald-brand-900 text-white font-semibold text-sm inline-flex items-center gap-1.5 transition cursor-pointer"
              >
                <span>{isBn ? "ডকুমেন্ট ও যাচাই" : "Docs & Review"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

            {step === 3 && (
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2.5 rounded-xl bg-amber-brand-500 hover:bg-amber-brand-400 text-slate-950 font-bold text-sm shadow-md inline-flex items-center gap-2 transition cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{isBn ? "জমা হচ্ছে..." : "Submitting..."}</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>{isBn ? "আবেদন জমা দিন" : "Submit Application"}</span>
                  </>
                )}
              </button>
            )}
          </div>
        )}
      </form>
    </Modal>
  );
}
