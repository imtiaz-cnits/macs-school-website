import type { Metadata } from "next";
import { NoticePageClient } from "@/components/sections/NoticePageClient";

export const metadata: Metadata = {
  title: "নোটিশ বোর্ড | MACS School & College — ম্যাকস স্কুল এন্ড কলেজ",
  description:
    "ম্যাকস স্কুল এন্ড কলেজ (জালালপুর, পাবনা সদর, পাবনা)-এর সর্বশেষ ভর্তি, পরীক্ষা, ফলাফল, ছুটি ও প্রাতিষ্ঠানিক অফিশিয়াল নোটিশ বোর্ড ও আর্কাইভ।",
};

export default function NoticesPage() {
  return <NoticePageClient />;
}
