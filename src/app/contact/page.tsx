import type { Metadata } from "next";
import { ContactPageClient } from "@/components/sections/ContactPageClient";

export const metadata: Metadata = {
  title: "যোগাযোগ | MACS School & College — ম্যাকস স্কুল এন্ড কলেজ",
  description:
    "ম্যাকস স্কুল এন্ড কলেজ (জালালপুর, পাবনা সদর, পাবনা)-এর সাথে সরাসরি যোগাযোগ, হেল্পলাইন, অফিস সময়সূচি, অনলাইন বার্তা ও ক্যাম্পাস লোকেশন ম্যাপ।",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
