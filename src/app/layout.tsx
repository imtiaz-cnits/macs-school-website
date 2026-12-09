import type { Metadata, Viewport } from "next";
import {
  Geologica,
  Google_Sans,
  Hind_Siliguri,
  Noto_Sans_Bengali,
} from "next/font/google";
import { SiteUIProvider } from "@/context/SiteUIContext";
import { SitePreloader } from "@/components/layout/SitePreloader";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { MainContentWrapper } from "@/components/layout/MainContentWrapper";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingActionButtons } from "@/components/layout/FloatingActionButtons";
import { GlobalModals } from "@/components/modals/GlobalModals";
import "./globals.css";

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["500", "600", "700"],
  variable: "--font-hind-siliguri",
  display: "swap",
});

const notoSansBengali = Noto_Sans_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-bengali",
  display: "swap",
});

const geologica = Geologica({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-geologica",
  display: "swap",
});

const googleSans = Google_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-google-sans",
  display: "swap",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: "MACS School & College | ম্যাকস স্কুল এন্ড কলেজ — জালালপুর, পাবনা",
  description:
    "MACS School & College (ম্যাকস স্কুল এন্ড কলেজ) — জালালপুর, পাবনা সদর, পাবনার একটি আধুনিক ও মানসম্মত শিক্ষাপ্রতিষ্ঠান। অনলাইন ভর্তি, ফলাফল অনুসন্ধান, নোটিশ বোর্ড ও ডিজিটাল শিক্ষা সেবা।",
  icons: {
    icon: "/assets/logo.png",
    shortcut: "/assets/logo.png",
    apple: "/assets/logo.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#065f46",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="bn"
      className={`scroll-smooth [scrollbar-width:thin] [scrollbar-color:#047857_#ecfdf5] [&::-webkit-scrollbar]:w-2.5 [&::-webkit-scrollbar]:h-2.5 [&::-webkit-scrollbar-track]:bg-emerald-brand-50 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:border-2 [&::-webkit-scrollbar-thumb]:border-emerald-brand-50 [&::-webkit-scrollbar-thumb]:bg-emerald-brand-700 [&::-webkit-scrollbar-thumb:hover]:bg-amber-brand-500 ${hindSiliguri.variable} ${notoSansBengali.variable} ${geologica.variable} ${googleSans.variable}`}
    >
      <body className="bg-slate-50 text-slate-900 font-sans antialiased selection:bg-emerald-brand-700 selection:text-white overflow-x-clip">
        <SiteUIProvider>
          <SitePreloader />
          <SiteHeader />
          <MainContentWrapper>{children}</MainContentWrapper>
          <SiteFooter />
          <FloatingActionButtons />
          <GlobalModals />
        </SiteUIProvider>
      </body>
    </html>
  );
}
