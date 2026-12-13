import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { StudentLoginPageClient } from "@/components/sections/StudentLoginPageClient";
import { getAuthenticatedStudentProfile } from "@/lib/server/studentPortal";
import { getServerStudentSessionToken } from "@/lib/server/studentSession";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "শিক্ষার্থী লগইন | MACS School & College — ম্যাকস স্কুল এন্ড কলেজ",
  description:
    "ম্যাকস স্কুল এন্ড কলেজের শিক্ষার্থীদের জন্য নির্ধারিত স্টুডেন্ট পোর্টাল লগইন। প্রতিষ্ঠান প্রদত্ত ইউজার আইডি ও পাসওয়ার্ড দিয়ে প্রবেশ করুন।",
};

export default async function LoginPage() {
  const existingToken = await getServerStudentSessionToken();
  let staleSession = false;

  if (existingToken) {
    const session = await getAuthenticatedStudentProfile(existingToken);
    if (session.status === "authenticated") {
      redirect("/portal");
    }
    if (session.status === "unauthenticated") {
      staleSession = true;
    }
  }

  return <StudentLoginPageClient staleSession={staleSession} />;
}
