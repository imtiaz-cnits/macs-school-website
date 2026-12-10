import type { Metadata } from "next";
import { NoticePageClient } from "@/components/sections/NoticePageClient";
import {
  getPublicEvents,
  getPublicNotices,
} from "@/lib/server/websiteContent";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "নোটিশ বোর্ড | MACS School & College — ম্যাকস স্কুল এন্ড কলেজ",
  description:
    "ম্যাকস স্কুল এন্ড কলেজ (জালালপুর, পাবনা সদর, পাবনা)-এর সর্বশেষ ভর্তি, পরীক্ষা, ফলাফল, ছুটি ও প্রাতিষ্ঠানিক অফিশিয়াল নোটিশ বোর্ড ও আর্কাইভ।",
};

export default async function NoticesPage() {
  const [notices, events] = await Promise.all([
    getPublicNotices(),
    getPublicEvents(),
  ]);

  return <NoticePageClient notices={notices} events={events} />;
}
