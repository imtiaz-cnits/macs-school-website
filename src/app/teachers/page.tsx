import type { Metadata } from "next";
import { TeachersPageClient } from "@/components/sections/TeachersPageClient";
import { getPublicTeachersDirectory } from "@/lib/server/teachersDirectory";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "শিক্ষক ও কর্মচারীবৃন্দ | MACS School & College — ম্যাকস স্কুল এন্ড কলেজ",
  description:
    "ম্যাকস স্কুল এন্ড কলেজ (জালালপুর ও একদন্ত শাখা, পাবনা)-এর দক্ষ শিক্ষকমণ্ডলী ও কর্মচারীবৃন্দের পূর্ণাঙ্গ তালিকা, বিভাগ, পদবি ও দায়িত্ব পরিচিতি।",
};

export default async function TeachersPage() {
  const directory = await getPublicTeachersDirectory();

  return <TeachersPageClient directory={directory} />;
}
