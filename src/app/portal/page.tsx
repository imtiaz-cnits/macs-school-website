import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PortalUnavailableView } from "@/components/sections/PortalUnavailableView";
import { StudentPortalDashboard } from "@/components/sections/StudentPortalDashboard";
import {
  getAuthenticatedStudentAttendance,
  getAuthenticatedStudentFees,
  getAuthenticatedStudentProfile,
  getAuthenticatedStudentResults,
} from "@/lib/server/studentPortal";
import { getServerStudentSessionToken } from "@/lib/server/studentSession";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "শিক্ষার্থী পোর্টাল | MACS School & College — ম্যাকস স্কুল এন্ড কলেজ",
  description:
    "ম্যাকস স্কুল এন্ড কলেজের শিক্ষার্থীদের সুরক্ষিত ডিজিটাল প্রোফাইল ও পোর্টাল ড্যাশবোর্ড।",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function StudentPortalPage() {
  const token = await getServerStudentSessionToken();
  if (!token) {
    redirect("/login");
  }

  const session = await getAuthenticatedStudentProfile(token);

  if (session.status === "unauthenticated") {
    redirect("/login");
  }

  if (session.status === "unavailable") {
    return <PortalUnavailableView />;
  }

  const { modulesAvailable } = session.meta;

  const [attendanceRes, resultsRes, feesRes] = await Promise.all([
    modulesAvailable.attendance
      ? getAuthenticatedStudentAttendance({ token })
      : Promise.resolve(null),
    modulesAvailable.results
      ? getAuthenticatedStudentResults({ token })
      : Promise.resolve(null),
    modulesAvailable.fees
      ? getAuthenticatedStudentFees({ token })
      : Promise.resolve(null),
  ]);

  if (
    attendanceRes?.status === "unauthenticated" ||
    resultsRes?.status === "unauthenticated" ||
    feesRes?.status === "unauthenticated"
  ) {
    redirect("/login");
  }

  return (
    <StudentPortalDashboard
      profile={session.profile}
      modulesAvailable={modulesAvailable}
      initialAttendance={
        attendanceRes?.status === "ok" ? attendanceRes.data : null
      }
      initialResults={resultsRes?.status === "ok" ? resultsRes.data : null}
      initialFees={feesRes?.status === "ok" ? feesRes.data : null}
    />
  );
}
