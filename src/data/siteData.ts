import type {
  AboutFeature,
  BoardExamStatRow,
  DownloadCategory,
  ExternalPortalLink,
  GalleryItem,
  HeroSlide,
  HeroStat,
  Language,
  LeadershipProfile,
  LocalizedText,
  NewsEventItem,
  NoticeItem,
  SchoolAchievementItem,
  SchoolAtAGlanceFact,
  SscStatRow,
  TickerItem,
} from "@/types";

export function tText(text: LocalizedText, lang: Language): string {
  return text[lang];
}

export const SITE_INFO = {
  name: {
    bn: "ম্যাকস স্কুল এন্ড কলেজ",
    en: "MACS School & College",
  },
  shortName: {
    bn: "ম্যাকস স্কুল এন্ড কলেজ",
    en: "MACS School & College",
  },
  establishedBadge: {
    bn: "স্থাপিত ২০০৭",
    en: "Est. 2007",
  },
  establishedYear: {
    bn: "২০০৭",
    en: "2007",
  },
  instituteCode: "T374I1S1000",
  location: {
    bn: "জালালপুর, পাবনা সদর, পাবনা",
    en: "Jalalpur, Pabna Sadar, Pabna",
  },
  phones: {
    bn: "০১৮৯৬-২২০২৯৯, ০১৮৯৬-২২০৩০০",
    en: "01896-220299, 01896-220300",
  },
  primaryPhoneHref: "tel:01896220299",
  email: "macsschoolandcollege@gmail.com",
  emailHref: "mailto:macsschoolandcollege@gmail.com",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=MACS+School+and+College,+Jalalpur,+Pabna+Sadar,+Pabna&t=&z=16&ie=UTF8&iwloc=&output=embed",
  mapDirectUrl:
    "https://www.google.com/maps/search/?api=1&query=MACS+School+and+College,+Jalalpur,+Pabna+Sadar,+Pabna",
  // Replace with your exact WhatsApp Group invite link (https://chat.whatsapp.com/...)
  whatsappGroupUrl:
    "https://wa.me/8801896220299?text=Assalamu%20Alaikum%2C%20I%20would%20like%20to%20join%20the%20MACS%20School%20%26%20College%20official%20WhatsApp%20group.",
  developerName: "CodeNext IT",
  developerUrl: "https://codenextit.com.bd/",
} as const;

export const UI_LABELS = {
  nav: {
    home: { bn: "সূচনা", en: "Home" },
    activities: { bn: "কার্যাবলী", en: "Activities" },
    info: { bn: "তথ্যাবলি", en: "Information" },
    gallery: { bn: "গ্যালারী", en: "Gallery" },
    results: { bn: "ফলাফল", en: "Results" },
    links: { bn: "লিংক সমূহ", en: "Links" },
    notices: { bn: "নোটিশ", en: "Notices" },
    login: { bn: "লগইন", en: "Login" },
    portalLogin: { bn: "পোর্টাল লগইন", en: "Portal Login" },
    contact: { bn: "যোগাযোগ", en: "Contact" },
    download: { bn: "ডাউনলোড", en: "Download" },
    menu: { bn: "মেনু", en: "Menu" },
    onlineForm: { bn: "অনলাইন ফর্মফিলাপ", en: "Online Form Fill-up" },
    admissionGoingOn: { bn: "ভর্তি চলছে", en: "Admission Going On" },
    latestUpdate: { bn: "সর্বশেষ আপডেট", en: "Latest Updates" },
  },
  hero: {
    pillPrefix: {
      bn: "জালালপুর, পাবনা সদর • ইনস্টিটিউট কোড:",
      en: "Jalalpur, Pabna Sadar • Institute Code:",
    },
    viewResult: { bn: "ফলাফল দেখুন", en: "Check Results" },
    onlineAdmission: { bn: "অনলাইন ভর্তি", en: "Online Admission" },
  },
  about: {
    badge: { bn: "আমাদের কথা", en: "About Us" },
    heading: {
      bn: "আমাদের কথা ও প্রতিষ্ঠানের বৈশিষ্টসমূহ",
      en: "About Us & Institutional Highlights",
    },
    quote: {
      bn: "“ম্যাকস স্কুল এন্ড কলেজ একটি আধুনিক ও শিক্ষার্থী-কেন্দ্রিক শিক্ষাপ্রতিষ্ঠান, যা একাডেমিক উৎকর্ষতা, নৈতিক মূল্যবোধ ও সার্বিক বিকাশে প্রতিশ্রুতিবদ্ধ। জালালপুর, পাবনা সদরে অবস্থিত এই প্রতিষ্ঠানটি আধুনিক জ্ঞান, শৃঙ্খলা ও সৃজনশীল নেতৃত্বে তরুণ প্রজন্ম গড়ে তুলছে।”",
      en: "“MACS School & College is a dynamic and student-centered educational institution committed to academic excellence, moral values, and holistic development. Located at Jalalpur, Pabna Sadar, Pabna, the institution strives to nurture young minds with modern knowledge, discipline, and creative leadership.”",
    },
    paragraph: {
      bn: "২০০৭ সালে প্রতিষ্ঠার পর থেকে ম্যাকস স্কুল এন্ড কলেজ আধুনিক মাল্টিমিডিয়া ক্লাসরুম, সমৃদ্ধ বিজ্ঞান ও আইসিটি ল্যাব, নিয়মিত সহশিক্ষাক্রমিক কার্যক্রম এবং নিবিড় তত্ত্বাবধানের মাধ্যমে শিক্ষার্থীদের আদর্শ নাগরিক হিসেবে গড়ে তুলছে।",
      en: "Since its establishment in 2007, MACS School & College has shaped responsible citizens through multimedia classrooms, well-equipped science and ICT labs, regular co-curricular programs, and dedicated mentoring.",
    },
  },
  newsNotice: {
    eventsHeading: { bn: "নিউজ এন্ড ইভেন্টস", en: "News & Events" },
    noticeHeading: {
      bn: "ইম্পর্ট্যান্ট নোটিশ বোর্ড",
      en: "Important Notice Board",
    },
    searchPlaceholder: { bn: "নোটিশ খুঁজুন...", en: "Search notices..." },
    noNotices: { bn: "কোনো নোটিশ পাওয়া যায়নি।", en: "No notices found." },
    allTab: { bn: "সব", en: "All" },
    importantTab: { bn: "ইম্পর্ট্যান্ট", en: "Important" },
    holidayTab: { bn: "হলিডে", en: "Holiday" },
    examTab: { bn: "এক্সাম", en: "Exam" },
    othersTab: { bn: "অন্যান্য", en: "Others" },
  },
  resultSearch: {
    badge: { bn: "রিয়েল-টাইম রেজাল্ট পোর্টাল", en: "Real-Time Result Portal" },
    heading: { bn: "ডায়নামিক ফলাফল অনুসন্ধান", en: "Dynamic Result Search" },
    branchLabel: { bn: "শাখা নির্বাচন করুন", en: "Select Branch" },
    branchPlaceholder: { bn: "শাখা নির্বাচন করুন...", en: "Select branch..." },
    combinedBadge: { bn: "সমন্বিত ফলাফল", en: "Combined 3-Terms" },
    branchEmptyState: {
      bn: "এই শাখার কোনো পরীক্ষার ফলাফল এখনো প্রকাশিত হয়নি।",
      en: "No exam results have been published for this branch yet.",
    },
    classLabel: { bn: "শ্রেণি নির্বাচন করুন", en: "Select Class" },
    classSearchPlaceholder: { bn: "শ্রেণি খুঁজুন...", en: "Search class..." },
    yearLabel: { bn: "শিক্ষাবর্ষ / সাল", en: "Academic Year" },
    rollLabel: {
      bn: "রোল নম্বর / শিক্ষার্থী আইডি",
      en: "Roll Number / Student ID",
    },
    rollPlaceholder: {
      bn: "রোল (যেমন: 1) বা আইডি (24120P00057)",
      en: "Roll (e.g. 1) or Student ID",
    },
    submitBtn: { bn: "ফলাফল দেখুন", en: "View Result" },
  },
  ssc: {
    badge: {
      bn: "বোর্ড পরীক্ষার ফলাফল ও অর্জনসমূহ",
      en: "Board Exam Results & Achievements",
    },
    heading: {
      bn: "আমাদের সফলতার ইতিহাস (২০১৪–২০২৬)",
      en: "Our History of Success (2014–2026)",
    },
    subtitle: {
      bn: "এক নজরে ম্যাকস স্কুল সংক্রান্ত তথ্য (জালালপুর ও একদন্ত শাখা) এবং ২০১৪ থেকে ২০২৬ সাল পর্যন্ত বিভিন্ন শ্রেণির বোর্ড পরীক্ষার ফলাফলের একাংশ",
      en: "MACS School at a glance (Jalalpur & Ekdanta Branches) and Board Examination results from 2014 to 2026",
    },
    actionBtn: { bn: "ব্যক্তিগত মার্কশিট দেখুন", en: "View Personal Marksheet" },
  },
  gallery: {
    badge: { bn: "দৃশ্যাবলী", en: "Gallery" },
    heading: {
      bn: "আমাদের গ্যালারি (ছবিঘর ও ভিডিও)",
      en: "Campus Gallery (Photos & Videos)",
    },
    tabAll: { bn: "সব দৃশ্যাবলী", en: "All Media" },
    tabPhoto: { bn: "ছবিঘর", en: "Photos" },
    tabVideo: { bn: "ভিডিও", en: "Videos" },
    viewAll: { bn: "সবগুলো দেখুন", en: "View All" },
    showLess: { bn: "কম দেখুন", en: "Show Less" },
  },
  downloads: {
    heading: {
      bn: "ডাউনলোড কর্নার (৯টি বিভাগ)",
      en: "Download Corner (9 Categories)",
    },
    linksHeading: {
      bn: "গুরুত্বপূর্ণ লিংকসমূহ (১২টি শিক্ষা পোর্টাল)",
      en: "Important Links (12 Education Portals)",
    },
    itemUnit: { bn: "টি ফাইল", en: "items" },
  },
  footer: {
    locationHeading: { bn: "আমাদের অবস্থান", en: "Our Location" },
    openMapBtn: { bn: "গুগল ম্যাপে লোকেশন দেখুন", en: "Open in Google Map" },
    contactHeading: { bn: "যোগাযোগ", en: "Contact" },
    complaintBtn: { bn: "অভিযোগ নিষ্পত্তি", en: "Grievance Desk" },
    infoDeskBtn: { bn: "তথ্য সেবা", en: "Information Desk" },
    instInfoHeading: { bn: "প্রতিষ্ঠানের তথ্য", en: "Institution Details" },
    estLabel: { bn: "স্থাপিত:", en: "Established:" },
    codeLabel: { bn: "ইনস্টিটিউট কোড:", en: "Institute Code:" },
    eiinLabel: { bn: "ইআইআইএন নং:", en: "EIIN No:" },
    schoolCollegeCodeLabel: {
      bn: "স্কুল কোড / কলেজ কোড:",
      en: "School / College Code:",
    },
    visitorHeading: { bn: "লাইভ ভিজিটর কাউন্টার", en: "Live Visitor Counter" },
    todayVisitor: { bn: "টুডে ভিজিটর", en: "Today Visitor" },
    totalVisitor: { bn: "টোটাল ভিজিটর", en: "Total Visitor" },
    developedBy: { bn: "ডেভেলপড বাই", en: "Developed by" },
    whatsappTooltip: {
      bn: "স্কুল হোয়াটসঅ্যাপ গ্রুপ",
      en: "School WhatsApp Group",
    },
    backToTop: { bn: "উপরে যান", en: "Back to Top" },
  },
} as const;

export const TICKER_ITEMS: TickerItem[] = [
  {
    id: "ticker-1",
    date: { bn: "০২ ডিসেম্বর ২০২৫", en: "02 Dec 2025" },
    text: {
      bn: "ভর্তি চলছে — নতুন শিক্ষাবর্ষে অনলাইন ভর্তি আবেদন চলছে",
      en: "Admission Going On — Online admission application is now open",
    },
    badgeTone: "amber",
    actionType: "admission",
  },
  {
    id: "ticker-2",
    date: { bn: "০১ ডিসেম্বর ২০২৫", en: "01 Dec 2025" },
    text: {
      bn: "১৯তম ইয়ার সেরিমনি — ম্যাকস স্কুল এন্ড কলেজের ১৯তম বর্ষপূর্তি উদযাপন",
      en: "19th Year Ceremony — Celebrating 19 glorious years of MACS School & College",
    },
    badgeTone: "emerald",
    actionType: "anchor",
    href: "#news-notice-section",
  },
  {
    id: "ticker-3",
    date: { bn: "১৪ আগস্ট ২০২৫", en: "14 Aug 2025" },
    text: {
      bn: "মেরিট স্টুডেন্ট অ্যাওয়ার্ড সেরিমনি — কৃতি শিক্ষার্থী সংবর্ধনা অনুষ্ঠান",
      en: "Merit Student Award Ceremony — Honoring top achievers",
    },
    badgeTone: "blue",
    actionType: "anchor",
    href: "#news-notice-section",
  },
];

export const HERO_STATS: HeroStat[] = [
  {
    id: "stat-est",
    value: { bn: "স্থাপিত: ২০০৭", en: "Est. 2007" },
    label: { bn: "গৌরবময় ১৯ বছরের পথচলা", en: "19 Years of Academic Pride" },
    accent: "emerald",
  },
  {
    id: "stat-students",
    value: { bn: "৭০০+ শিক্ষার্থী", en: "700+ Students" },
    label: { bn: "প্লে থেকে দশম শ্রেণি পর্যন্ত", en: "Play to Class 10" },
    accent: "emerald",
  },
  {
    id: "stat-pass",
    value: { bn: "৯৮% পাসের হার", en: "98% Pass Rate" },
    label: { bn: "ধারাবাহিক বোর্ড সাফল্য", en: "Consistent Board Excellence" },
    accent: "amber",
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-campus",
    slideNumber: { bn: "০১", en: "01" },
    badge: { bn: "ম্যাকস স্কুল এন্ড কলেজ", en: "MACS School & College" },
    slogan: {
      bn: "শিক্ষার আলোয় বিকশিত করাই যার লক্ষ্য",
      en: "Enlightening Minds Through the Light of Education",
    },
    subtitle: {
      bn: "জালালপুর, পাবনা সদরে মানসম্মত শিক্ষা, সুশৃঙ্খল ক্যাম্পাস ও আধুনিক একাডেমিক পরিবেশ।",
      en: "Quality education, disciplined campus life, and modern academics in Jalalpur, Pabna Sadar.",
    },
    shortLabel: { bn: "শিক্ষার আলোয় বিকশিত", en: "Light of Education" },
    imageAlt: {
      bn: "ম্যাকস স্কুল এন্ড কলেজ ক্যাম্পাস ও শিক্ষার্থীবৃন্দ",
      en: "MACS School & College campus courtyard and students",
    },
    imageKey: "hero-1",
  },
  {
    id: "slide-smart-lab",
    slideNumber: { bn: "০২", en: "02" },
    badge: { bn: "স্মার্ট ক্লাসরুম ও আইসিটি ল্যাব", en: "Smart Classrooms & ICT Lab" },
    slogan: {
      bn: "জ্ঞান, শৃঙ্খলা ও প্রযুক্তিতে আগামীর নেতৃত্ব",
      en: "Shaping Tomorrow's Leaders with Knowledge & Technology",
    },
    subtitle: {
      bn: "মাল্টিমিডিয়া শ্রেণিকক্ষ, আধুনিক কম্পিউটার ও বিজ্ঞান ল্যাবে হাতে-কলমে পাঠদান।",
      en: "Hands-on learning in multimedia classrooms and modern science & ICT laboratories.",
    },
    shortLabel: { bn: "প্রযুক্তিনির্ভর শিক্ষা", en: "Smart & Digital Learning" },
    imageAlt: {
      bn: "ম্যাকস স্কুল এন্ড কলেজের আধুনিক স্মার্ট ক্লাসরুম ও আইসিটি ল্যাব",
      en: "Modern smart classroom and ICT lab at MACS School & College",
    },
    imageKey: "hero-2",
  },
  {
    id: "slide-merit",
    slideNumber: { bn: "০৩", en: "03" },
    badge: { bn: "ধারাবাহিক সাফল্য ও অর্জন", en: "Academic Pride & Excellence" },
    slogan: {
      bn: "নৈতিক মূল্যবোধ ও মেধা বিকাশে অনন্য বিদ্যাপীঠ",
      en: "Nurturing Moral Values and Academic Excellence",
    },
    subtitle: {
      bn: "কৃতি শিক্ষার্থী সংবর্ধনা, শতভাগ পাসের ধারা ও সহশিক্ষাক্রমিক কার্যক্রমে অনন্য অবদান।",
      en: "Celebrating meritorious students, outstanding board results, and holistic co-curricular growth.",
    },
    shortLabel: { bn: "মেধা ও নৈতিকতা", en: "Merit & Values" },
    imageAlt: {
      bn: "ম্যাকস স্কুল এন্ড কলেজের কৃতি শিক্ষার্থী সংবর্ধনা ও পুরস্কার বিতরণ",
      en: "Merit student award ceremony at MACS School & College",
    },
    imageKey: "hero-3",
  },
];

export const ABOUT_FEATURES: AboutFeature[] = [
  {
    id: "feat-discipline",
    title: { bn: "নৈতিক মূল্যবোধ ও শৃঙ্খলা", en: "Moral Values & Discipline" },
    description: {
      bn: "আদর্শ চরিত্র গঠন ও নিয়মানুবর্তিতা চর্চা",
      en: "Ideal character building and structured discipline",
    },
    icon: "shield-check",
    tone: "emerald",
  },
  {
    id: "feat-modern",
    title: { bn: "আধুনিক পাঠদান পদ্ধতি", en: "Modern Teaching Method" },
    description: {
      bn: "মাল্টিমিডিয়া ক্লাসরুম ও ডিজিটাল ল্যাব",
      en: "Multimedia classrooms and digital labs",
    },
    icon: "monitor-play",
    tone: "amber",
  },
  {
    id: "feat-teachers",
    title: { bn: "অভিজ্ঞ শিক্ষকমণ্ডলী", en: "Experienced Faculty" },
    description: {
      bn: "দক্ষ ও প্রশিক্ষিত বিষয়ভিত্তিক শিক্ষক",
      en: "Skilled and trained subject specialists",
    },
    icon: "graduation-cap",
    tone: "blue",
  },
  {
    id: "feat-cocurricular",
    title: { bn: "সহশিক্ষাক্রমিক কার্যক্রম", en: "Co-Curricular Activities" },
    description: {
      bn: "বিএনসিসি, বিতর্ক, পাঠাগার ও ক্রীড়া",
      en: "BNCC, debate club, library & annual sports",
    },
    icon: "trophy",
    tone: "purple",
  },
];

export const NEWS_EVENTS: NewsEventItem[] = [
  {
    id: "evt-admission",
    day: { bn: "০২", en: "02" },
    monthYear: { bn: "ডিসে ২৫", en: "Dec 25" },
    tag: { bn: "এডমিশন", en: "Admission" },
    tagTone: "amber",
    dateBoxTone: "amber",
    title: { bn: "এডমিশন গোয়িং অন", en: "Admission Going on" },
    subtitle: {
      bn: "অনলাইন ও সরাসরি ভর্তি ফর্ম বিতরণ চলছে",
      en: "Online and on-campus admission forms are now available",
    },
    modalTitle: {
      bn: "এডমিশন গোয়িং অন (০২ ডিসেম্বর ২০২৫)",
      en: "Admission Going on (02 Dec 2025)",
    },
    modalBody: {
      bn: "ম্যাকস স্কুল এন্ড কলেজে নতুন শিক্ষাবর্ষে ভর্তি কার্যক্রম শুরু হয়েছে। অনলাইন ফর্মফিলাপের মাধ্যমে আবেদন গ্রহণ চলছে।",
      en: "Admission for the new academic session has started at MACS School & College. Guardians can submit applications directly via Online Form Fill-up.",
    },
  },
  {
    id: "evt-anniversary",
    day: { bn: "০১", en: "01" },
    monthYear: { bn: "ডিসে ২৫", en: "Dec 25" },
    tag: { bn: "এনিভার্সারি", en: "Anniversary" },
    tagTone: "emerald",
    dateBoxTone: "emerald",
    title: { bn: "১৯তম ইয়ার সেরিমনি", en: "19th Year Ceremony" },
    subtitle: {
      bn: "ম্যাকস স্কুল এন্ড কলেজের ১৯তম বর্ষপূর্তি উদযাপন",
      en: "19th anniversary celebration of MACS School & College",
    },
    modalTitle: {
      bn: "১৯তম ইয়ার সেরিমনি (০১ ডিসেম্বর ২০২৫)",
      en: "19th Year Ceremony (01 Dec 2025)",
    },
    modalBody: {
      bn: "প্রতিষ্ঠানের গৌরবময় ১৯তম বর্ষপূর্তি উপলক্ষে আলোচনা সভা, প্রাক্তন ও বর্তমান শিক্ষার্থীদের মিলনমেলা এবং সাংস্কৃতিক অনুষ্ঠান।",
      en: "Grand seminar, alumni reunion, and cultural program celebrating 19 years of educational excellence.",
    },
  },
  {
    id: "evt-award",
    day: { bn: "১৪", en: "14" },
    monthYear: { bn: "আগস্ট ২৫", en: "Aug 25" },
    tag: { bn: "অ্যাওয়ার্ড", en: "Award" },
    tagTone: "blue",
    dateBoxTone: "slate",
    title: {
      bn: "মেরিট স্টুডেন্ট অ্যাওয়ার্ড সেরিমনি",
      en: "Merit Student Award Ceremony",
    },
    subtitle: {
      bn: "কৃতি শিক্ষার্থী সংবর্ধনা ও পুরস্কার বিতরণ",
      en: "Meritorious student reception and scholarship awards",
    },
    modalTitle: {
      bn: "মেরিট স্টুডেন্ট অ্যাওয়ার্ড সেরিমনি (১৪ আগস্ট ২০২৫)",
      en: "Merit Student Award Ceremony (14 Aug 2025)",
    },
    modalBody: {
      bn: "বোর্ড ও বার্ষিক পরীক্ষায় কৃতিত্বপূর্ণ ফলাফল অর্জনকারী শিক্ষার্থীদের সংবর্ধনা ও বৃত্তি প্রদান অনুষ্ঠান।",
      en: "Honoring meritorious students with crests, certificates, and scholarships for outstanding board and annual exam performance.",
    },
  },
];

export const NOTICES_DATA: NoticeItem[] = [
  {
    id: 1,
    memoNo: "MACS/ADM/2025/118",
    title: {
      bn: "নতুন শিক্ষাবর্ষে ভর্তি ও অনলাইন ফর্মফিলাপ সংক্রান্ত জরুরি বিজ্ঞপ্তি",
      en: "Urgent Notice Regarding New Session Admission & Online Form Fill-up",
    },
    category: "important",
    catLabel: { bn: "ইম্পর্ট্যান্ট", en: "Important" },
    date: { bn: "০২ ডিসেম্বর ২০২৫", en: "02 Dec 2025" },
    isoDate: "2025-12-02",
    issuedBy: { bn: "অধ্যক্ষ, ম্যাকস স্কুল এন্ড কলেজ", en: "Principal, MACS School & College" },
    targetAudience: { bn: "ভর্তিচ্ছু শিক্ষার্থী ও অভিভাবক", en: "Prospective Students & Guardians" },
    summary: {
      bn: 'ম্যাকস স্কুল এন্ড কলেজে নতুন শিক্ষাবর্ষে প্লে থেকে নবম শ্রেণিতে ভর্তি কার্যক্রম শুরু হয়েছে। আগ্রহী অভিভাবকগণ ওয়েবসাইটের "অনলাইন ফর্মফিলাপ" বাটন থেকে আবেদন সম্পন্ন করতে পারবেন।',
      en: 'Admission for the new academic session (Play to Class 9) has commenced at MACS School & College. Guardians may complete applications via the "Online Form Fill-up" portal.',
    },
    details: [
      {
        bn: "আবেদনের সাথে শিক্ষার্থীর জন্ম নিবন্ধন সনদ ও ২ কপি পাসপোর্ট সাইজ ছবি সংযুক্ত করতে হবে।",
        en: "Attach the student's birth registration certificate and 2 passport-size photographs.",
      },
      {
        bn: "অনলাইন আবেদন সফল হলে প্রাপ্ত ট্র্যাকিং আইডি সংরক্ষণ করে অফিস থেকে প্রবেশপত্র সংগ্রহ করতে হবে।",
        en: "Keep the generated application tracking ID to collect the admission test admit card from the campus office.",
      },
      {
        bn: "সরাসরি ভর্তি ফর্ম অফিস চলাকালীন (সকাল ৯টা – বিকাল ৪টা) ক্যাম্পাস ডেস্ক থেকেও সংগ্রহ করা যাবে।",
        en: "Offline forms are also available at the campus office between 9:00 AM and 4:00 PM on working days.",
      },
    ],
    isPinned: true,
    isUrgent: true,
    fileSize: "480 KB",
  },
  {
    id: 2,
    memoNo: "MACS/EVT/2025/115",
    title: {
      bn: "১৯তম ইয়ার সেরিমনি (বর্ষপূর্তি উদযাপন) ও সাংস্কৃতিক অনুষ্ঠান সংক্রান্ত বিজ্ঞপ্তি",
      en: "Notice for 19th Year Ceremony (Anniversary Celebration) & Cultural Program",
    },
    category: "others",
    catLabel: { bn: "অন্যান্য", en: "Others" },
    date: { bn: "০১ ডিসেম্বর ২০২৫", en: "01 Dec 2025" },
    isoDate: "2025-12-01",
    issuedBy: { bn: "উদযাপন কমিটি, ম্যাকস স্কুল এন্ড কলেজ", en: "Celebration Committee, MACS School & College" },
    targetAudience: { bn: "সকল শিক্ষার্থী, শিক্ষক ও প্রাক্তন শিক্ষার্থী", en: "All Students, Faculty & Alumni" },
    summary: {
      bn: "প্রতিষ্ঠানের গৌরবময় ১৯তম বর্ষপূর্তি উপলক্ষে ম্যাকস অডিটোরিয়ামে আলোচনা সভা, প্রাক্তন ও বর্তমান শিক্ষার্থীদের মিলনমেলা এবং সাংস্কৃতিক অনুষ্ঠান আয়োজন করা হয়েছে।",
      en: "A grand seminar, alumni reunion, and cultural showcase will be held at the MACS Auditorium celebrating 19 years of educational excellence.",
    },
    details: [
      {
        bn: "সকল শিক্ষার্থীকে নির্ধারিত স্কুল ইউনিফর্ম পরিধান করে সকাল ৯:০০ ঘটিকার মধ্যে অডিটোরিয়ামে উপস্থিত থাকতে হবে।",
        en: "All students must arrive at the auditorium by 9:00 AM in full institutional uniform.",
      },
      {
        bn: "সাংস্কৃতিক অনুষ্ঠানে অংশগ্রহণকারী শিক্ষার্থীদের পূর্বেই শ্রেণি শিক্ষকের নিকট নাম নিবন্ধন করতে হবে।",
        en: "Cultural performers must register their names in advance with their respective class teachers.",
      },
    ],
    isPinned: true,
    fileSize: "360 KB",
  },
  {
    id: 3,
    memoNo: "MACS/EXM/2025/110",
    title: {
      bn: "বার্ষিক পরীক্ষা ২০২৫-এর সময়সূচি, আসন বিন্যাস ও ফলাফল প্রকাশ সংক্রান্ত নোটিশ",
      en: "Annual Examination 2025 Routine, Seat Plan & Result Publication Notice",
    },
    category: "exam",
    catLabel: { bn: "এক্সাম", en: "Exam" },
    date: { bn: "২৮ নভেম্বর ২০২৫", en: "28 Nov 2025" },
    isoDate: "2025-11-28",
    issuedBy: { bn: "পরীক্ষা নিয়ন্ত্রক সেল", en: "Examination Control Cell" },
    targetAudience: { bn: "সকল শ্রেণির শিক্ষার্থী", en: "Students of All Classes" },
    summary: {
      bn: "সকল শ্রেণির বার্ষিক পরীক্ষার রুটিন ও ফলাফল প্রকাশ সংক্রান্ত নির্দেশনা জারি করা হয়েছে। শিক্ষার্থীরা রোল নম্বর দিয়ে অনলাইন থেকে একাডেমিক ট্রান্সক্রিপ্ট সংগ্রহ করতে পারবে।",
      en: "Annual exam schedules and result guidelines have been published. Students can download their academic transcripts online using their roll number.",
    },
    details: [
      {
        bn: "পরীক্ষা শুরুর অন্তত ৩০ মিনিট পূর্বে প্রবেশপত্রসহ নির্ধারিত কক্ষে উপস্থিত থাকতে হবে।",
        en: "Students must enter the examination hall at least 30 minutes before the exam starts with their admit card.",
      },
      {
        bn: "ফলাফল প্রকাশের পর ওয়েবসাইটের ডায়নামিক ফলাফল পোর্টাল থেকে মার্কশিট প্রিন্ট করা যাবে।",
        en: "Marksheets can be verified and printed via the Dynamic Result Portal immediately after publication.",
      },
    ],
    isUrgent: true,
    fileSize: "520 KB",
  },
  {
    id: 4,
    memoNo: "MACS/HLD/2025/104",
    title: {
      bn: "বিজয় দিবস ও শীতকালীন অবকাশ উপলক্ষে শ্রেণি কার্যক্রম বন্ধ প্রসঙ্গে",
      en: "Class Suspension Notice for Victory Day & Winter Vacation",
    },
    category: "holiday",
    catLabel: { bn: "হলিডে", en: "Holiday" },
    date: { bn: "১৫ নভেম্বর ২০২৫", en: "15 Nov 2025" },
    isoDate: "2025-11-15",
    issuedBy: { bn: "প্রশাসনিক দপ্তর", en: "Administrative Office" },
    targetAudience: { bn: "সকল শিক্ষার্থী, শিক্ষক ও কর্মচারী", en: "All Students, Teachers & Staff" },
    summary: {
      bn: "শিক্ষা মন্ত্রণালয়ের সরকারি ছুটির তালিকা অনুযায়ী নির্ধারিত তারিখে বিদ্যালয়ের নিয়মিত শ্রেণি কার্যক্রম বন্ধ থাকবে এবং প্রশাসনিক অফিস সীমিত পরিসরে খোলা থাকবে।",
      en: "Regular classes will remain closed as per the Ministry of Education holiday calendar, while administrative desks will operate on limited office hours.",
    },
    details: [
      {
        bn: "মহান বিজয় দিবস উপলক্ষে সকাল ৮:৩০ মিনিটে জাতীয় পতাকা উত্তোলন ও দোয়া মাহফিল অনুষ্ঠিত হবে।",
        en: "National flag hoisting and prayer assembly will take place at 8:30 AM on Victory Day.",
      },
      {
        bn: "শীতকালীন ছুটি শেষে নির্ধারিত তারিখে যথারীতি শ্রেণি কার্যক্রম পুনরায় শুরু হবে।",
        en: "Regular academic sessions will resume on the scheduled date immediately following winter recess.",
      },
    ],
    fileSize: "290 KB",
  },
  {
    id: 5,
    memoNo: "MACS/GEN/2025/098",
    title: {
      bn: "অভিভাবক সমাবেশ ও শিক্ষার্থীদের মাসিক অগ্রগতি মূল্যায়ন সভা",
      en: "Guardians' Assembly & Monthly Student Progress Review Meeting",
    },
    category: "others",
    catLabel: { bn: "অন্যান্য", en: "Others" },
    date: { bn: "০৪ নভেম্বর ২০২৫", en: "04 Nov 2025" },
    isoDate: "2025-11-04",
    issuedBy: { bn: "একাডেমিক সমন্বয়কারী", en: "Academic Coordinator" },
    targetAudience: { bn: "সকল শ্রেণির অভিভাবকবৃন্দ", en: "All Guardians" },
    summary: {
      bn: "শিক্ষার্থীদের উপস্থিতি, পাঠ্যক্রমের অগ্রগতি ও আসন্ন পরীক্ষার প্রস্তুতি বিষয়ে মতবিনিময়ের জন্য সকল অভিভাবকদের ক্যাম্পাস অডিটোরিয়ামে উপস্থিত থাকার অনুরোধ করা হলো।",
      en: "All guardians are cordially requested to attend the review meeting at the Campus Auditorium to discuss attendance, progress, and exam preparation.",
    },
    details: [
      {
        bn: "প্রতিটি শ্রেণির শ্রেণি শিক্ষকের নিকট থেকে শিক্ষার্থীর মাসিক প্রোগ্রেস রিপোর্ট সংগ্রহ করা যাবে।",
        en: "Monthly progress reports will be distributed by respective class teachers during the session.",
      },
    ],
    fileSize: "310 KB",
  },
  {
    id: 6,
    memoNo: "MACS/EXM/2025/091",
    title: {
      bn: "এসএসসি নির্বাচনী (Test) পরীক্ষার ফলাফল ও নম্বরপত্র বিতরণ প্রসঙ্গে",
      en: "SSC Test Examination Result & Marksheet Distribution Notice",
    },
    category: "exam",
    catLabel: { bn: "এক্সাম", en: "Exam" },
    date: { bn: "২০ অক্টোবর ২০২৫", en: "20 Oct 2025" },
    isoDate: "2025-10-20",
    issuedBy: { bn: "পরীক্ষা নিয়ন্ত্রক সেল", en: "Examination Control Cell" },
    targetAudience: { bn: "দশম শ্রেণি (এসএসসি পরীক্ষার্থী)", en: "Class 10 (SSC Candidates)" },
    summary: {
      bn: "এসএসসি পরীক্ষার্থীদের নির্বাচনী (Test) পরীক্ষার ফলাফল অনলাইন পোর্টালে প্রকাশ করা হয়েছে। উত্তীর্ণ শিক্ষার্থীদের বোর্ড ফর্মফিলাপের সময়সূচি অফিসে জানানো হবে।",
      en: "SSC Test Examination results have been published online. Eligible candidates will receive board form fill-up schedules from the campus office.",
    },
    details: [
      {
        bn: "রোল নম্বর ব্যবহার করে অনলাইনে মার্কশিট যাচাই ও প্রিন্ট করা যাবে।",
        en: "Candidates can check and print their transcript online using their roll number.",
      },
    ],
    fileSize: "410 KB",
  },
  {
    id: 7,
    memoNo: "MACS/AWD/2025/079",
    title: {
      bn: "মেরিট স্টুডেন্ট অ্যাওয়ার্ড সেরিমনি — কৃতি শিক্ষার্থী সংবর্ধনা ও বৃত্তি প্রদান",
      en: "Merit Student Award Ceremony — Scholarship & Honor Reception",
    },
    category: "important",
    catLabel: { bn: "ইম্পর্ট্যান্ট", en: "Important" },
    date: { bn: "১৪ আগস্ট ২০২৫", en: "14 Aug 2025" },
    isoDate: "2025-08-14",
    issuedBy: { bn: "অধ্যক্ষ, ম্যাকস স্কুল এন্ড কলেজ", en: "Principal, MACS School & College" },
    targetAudience: { bn: "কৃতি শিক্ষার্থী ও অভিভাবক", en: "Merit Achievers & Guardians" },
    summary: {
      bn: "এসএসসি ও বার্ষিক পরীক্ষায় GPA-5.00 ও কৃতিত্বপূর্ণ ফলাফল অর্জনকারী মেধাবী শিক্ষার্থীদের মাঝে ক্রেস্ট, সনদপত্র ও মেধাবৃত্তি প্রদান করা হবে।",
      en: "Crests, certificates, and merit scholarships will be awarded to GPA-5.00 holders and top academic performers across classes.",
    },
    details: [
      {
        bn: "মনোনীত শিক্ষার্থীদের তালিকা ক্যাম্পাস নোটিশ বোর্ড ও অফিস ডেস্কে সংরক্ষিত রয়েছে।",
        en: "The list of honored students is posted on the campus notice board and administrative desk.",
      },
    ],
    fileSize: "445 KB",
  },
  {
    id: 8,
    memoNo: "MACS/REC/2025/072",
    title: {
      bn: "শূন্য পদে বিষয়ভিত্তিক সহকারী শিক্ষক ও ল্যাব সহায়ক নিয়োগ বিজ্ঞপ্তি",
      en: "Recruitment Notice for Assistant Teachers & Lab Assistants",
    },
    category: "others",
    catLabel: { bn: "অন্যান্য", en: "Others" },
    date: { bn: "০৫ আগস্ট ২০২৫", en: "05 Aug 2025" },
    isoDate: "2025-08-05",
    issuedBy: { bn: "পরিচালনা পর্ষদ, ম্যাকস স্কুল এন্ড কলেজ", en: "Governing Body, MACS School & College" },
    targetAudience: { bn: "আগ্রহী চাকুরিপ্রার্থীগণ", en: "Eligible Applicants" },
    summary: {
      bn: "গণিত, ইংরেজি ও আইসিটি বিষয়ে দক্ষ সহকারী শিক্ষক এবং কম্পিউটার ল্যাব সহায়ক পদে যোগ্য প্রার্থীদের নিকট থেকে আবেদনপত্র আহ্বান করা হচ্ছে।",
      en: "Applications are invited from qualified candidates for Assistant Teacher positions (Math, English, ICT) and Computer Lab Assistant.",
    },
    details: [
      {
        bn: "আগ্রহী প্রার্থীদের পূর্ণাঙ্গ জীবনবৃত্তান্ত ও শিক্ষাগত সনদের কপি macsschoolandcollege@gmail.com ঠিকানায় অথবা সরাসরি অফিসে জমা দিতে হবে।",
        en: "Send full CV and academic certificates to macsschoolandcollege@gmail.com or submit directly to the Principal's office.",
      },
    ],
    fileSize: "385 KB",
  },
  {
    id: 9,
    memoNo: "MACS/EXM/2025/068",
    title: {
      bn: "অর্ধ-বার্ষিক পরীক্ষা ২০২৫-এর সময়সূচি ও প্রবেশপত্র বিতরণ বিজ্ঞপ্তি",
      en: "Half-Yearly Examination 2025 Routine & Admit Card Distribution",
    },
    category: "exam",
    catLabel: { bn: "এক্সাম", en: "Exam" },
    date: { bn: "১৮ জুলাই ২০২৫", en: "18 Jul 2025" },
    isoDate: "2025-07-18",
    issuedBy: { bn: "পরীক্ষা নিয়ন্ত্রক কমিটি", en: "Examination Control Committee" },
    targetAudience: { bn: "প্লে থেকে দশম শ্রেণির শিক্ষার্থী", en: "Students of Play – Class 10" },
    summary: {
      bn: "আগামী মাসের প্রথম সপ্তাহ থেকে অর্ধ-বার্ষিক পরীক্ষা শুরু হবে। সকল শিক্ষার্থীকে নির্ধারিত তারিখের মধ্যে প্রবেশপত্র সংগ্রহ করার নির্দেশ দেওয়া হলো।",
      en: "Half-yearly examinations commence in the first week of next month. All students must collect admit cards before the deadline.",
    },
    details: [
      {
        bn: "পরীক্ষার হলরুমের আসন বিন্যাস পরীক্ষার ২ দিন আগে নোটিশ বোর্ডে টানানো হবে।",
        en: "Exam hall seat plans will be displayed on the notice board 2 days prior.",
      },
    ],
    fileSize: "310 KB",
  },
  {
    id: 10,
    memoNo: "MACS/HOL/2025/061",
    title: {
      bn: "পবিত্র ঈদ-উল-আযহা ও গ্রীষ্মকালীন অবকাশ সংক্রান্ত বিজ্ঞপ্তি",
      en: "Holy Eid-ul-Adha & Summer Vacation Holiday Notice",
    },
    category: "holiday",
    catLabel: { bn: "হলিডে", en: "Holiday" },
    date: { bn: "০২ জুন ২০২৫", en: "02 Jun 2025" },
    isoDate: "2025-06-02",
    issuedBy: { bn: "অধ্যক্ষ, ম্যাকস স্কুল এন্ড কলেজ", en: "Principal, MACS School & College" },
    targetAudience: { bn: "সকল শিক্ষার্থী, শিক্ষক ও কর্মচারী", en: "All Students, Teachers & Staff" },
    summary: {
      bn: "পবিত্র ঈদ-উল-আযহা ও গ্রীষ্মকালীন অবকাশ উপলক্ষে নির্ধারিত সময় পর্যন্ত বিদ্যালয়ের শ্রেণি কার্যক্রম বন্ধ থাকবে।",
      en: "Regular classes will remain closed during the scheduled Eid-ul-Adha and summer vacation period.",
    },
    details: [
      {
        bn: "অবকাশ শেষে পূর্বনির্ধারিত ক্লাস রুটিন অনুযায়ী সকাল ৯:০০টায় পাঠদান শুরু হবে।",
        en: "Classes resume at 9:00 AM following the regular routine after vacation.",
      },
    ],
    fileSize: "240 KB",
  },
  {
    id: 11,
    memoNo: "MACS/IMP/2025/055",
    title: {
      bn: "শিক্ষার্থীদের নিয়মিত উপস্থিতি ও স্কুল ড্রেস পরিধান সংক্রান্ত জরুরি নির্দেশনা",
      en: "Mandatory School Uniform & Regular Attendance Guidelines",
    },
    category: "important",
    catLabel: { bn: "ইম্পর্ট্যান্ট", en: "Important" },
    date: { bn: "১৮ মে ২০২৫", en: "18 May 2025" },
    isoDate: "2025-05-18",
    issuedBy: { bn: "শৃঙ্খলা ও তত্ত্বাবধান কমিটি", en: "Discipline & Supervision Committee" },
    targetAudience: { bn: "সকল শিক্ষার্থী ও অভিভাবক", en: "All Students & Guardians" },
    summary: {
      bn: "প্রতিষ্ঠানের সকল শিক্ষার্থীকে নির্ধারিত ইউনিফর্ম ও আইডি কার্ড পরিধান করে সকাল ৮:৪৫ মিনিটের মধ্যে প্রাত্যহিক সমাবেশে উপস্থিত থাকতে হবে।",
      en: "All students must wear proper institutional uniform with ID card and attend morning assembly by 8:45 AM.",
    },
    details: [
      {
        bn: "বিনা অনুমতিতে পরপর ৩ দিন অনুপস্থিত থাকলে অভিভাবকের লিখিত আবেদনপত্র জমা দিতে হবে।",
        en: "A guardian application is required for more than 3 consecutive days of absence.",
      },
    ],
    isUrgent: true,
    fileSize: "275 KB",
  },
  {
    id: 12,
    memoNo: "MACS/EVT/2025/049",
    title: {
      bn: "বার্ষিক বিজ্ঞান মেলা ও আইসিটি প্রজেক্ট প্রদর্শনী ২০২৫",
      en: "Annual Science Fair & ICT Project Exhibition 2025",
    },
    category: "others",
    catLabel: { bn: "অন্যান্য", en: "Others" },
    date: { bn: "২৪ এপ্রিল ২০২৫", en: "24 Apr 2025" },
    isoDate: "2025-04-24",
    issuedBy: { bn: "বিজ্ঞান ও আইসিটি ক্লাব", en: "Science & ICT Club" },
    targetAudience: { bn: "ষষ্ঠ থেকে দশম শ্রেণির শিক্ষার্থী", en: "Students of Class 6–10" },
    summary: {
      bn: "শিক্ষার্থীদের উদ্ভাবনী চিন্তা ও বিজ্ঞানমনস্কতা বিকাশে ক্যাম্পাস প্রাঙ্গণে বার্ষিক বিজ্ঞান ও আইসিটি প্রজেক্ট প্রদর্শনী অনুষ্ঠিত হবে।",
      en: "Annual Science & ICT Project Exhibition will be hosted on campus to foster student innovation.",
    },
    details: [
      {
        bn: "আগ্রহী দলগুলোকে প্রজেক্টের নামসহ আইসিটি ল্যাবে নিবন্ধন সম্পন্ন করতে হবে।",
        en: "Interested teams should register their project titles at the ICT Lab.",
      },
    ],
    fileSize: "390 KB",
  },
  {
    id: 13,
    memoNo: "MACS/HOL/2025/042",
    title: {
      bn: "বাংলা নববর্ষ ১৪৩২ ও পহেলা বৈশাখ উদযাপন এবং সরকারি ছুটি",
      en: "Pohela Boishakh 1432 Celebration & Public Holiday Notice",
    },
    category: "holiday",
    catLabel: { bn: "হলিডে", en: "Holiday" },
    date: { bn: "১২ এপ্রিল ২০২৫", en: "12 Apr 2025" },
    isoDate: "2025-04-12",
    issuedBy: { bn: "সাংস্কৃতিক উপ-কমিটি", en: "Cultural Sub-Committee" },
    targetAudience: { bn: "সকল শিক্ষার্থী ও শিক্ষক", en: "All Students & Teachers" },
    summary: {
      bn: "বাংলা নববর্ষ উপলক্ষে ১৪ এপ্রিল শ্রেণি কার্যক্রম বন্ধ থাকবে এবং সকালে প্রতিষ্ঠানে সাংস্কৃতিক অনুষ্ঠান অনুষ্ঠিত হবে।",
      en: "Regular classes remain closed on April 14 for Pohela Boishakh, with a morning cultural ceremony on campus.",
    },
    details: [
      {
        bn: "সকাল ৯:৩০টায় অডিটোরিয়ামে বর্ষবরণ সংগীত ও আবৃত্তি অনুষ্ঠান অনুষ্ঠিত হবে।",
        en: "Morning cultural songs and recitations start at 9:30 AM in the auditorium.",
      },
    ],
    fileSize: "230 KB",
  },
  {
    id: 14,
    memoNo: "MACS/HOL/2025/036",
    title: {
      bn: "মহান স্বাধীনতা ও জাতীয় দিবস ২৬ মার্চ উপলক্ষে কর্মসূচি ও ছুটি",
      en: "Independence & National Day (26 March) Program & Holiday",
    },
    category: "holiday",
    catLabel: { bn: "হলিডে", en: "Holiday" },
    date: { bn: "২৪ মার্চ ২০২৫", en: "24 Mar 2025" },
    isoDate: "2025-03-24",
    issuedBy: { bn: "অধ্যক্ষ, ম্যাকস স্কুল এন্ড কলেজ", en: "Principal, MACS School & College" },
    targetAudience: { bn: "সকল শিক্ষার্থী, শিক্ষক ও কর্মচারী", en: "All Students, Teachers & Staff" },
    summary: {
      bn: "মহান স্বাধীনতা ও জাতীয় দিবস যথাযোগ্য মর্যাদায় উদযাপন উপলক্ষে পতাকা উত্তোলন, রচনা প্রতিযোগিতা ও আলোচনা সভার আয়োজন করা হয়েছে।",
      en: "Flag hoisting, essay competition, and discussion seminar organized to commemorate Independence & National Day.",
    },
    details: [
      {
        bn: "সকাল ৮:০০টায় জাতীয় পতাকা উত্তোলন ও মুক্তিযুদ্ধ বিষয়ক প্রামাণ্যচিত্র প্রদর্শিত হবে।",
        en: "National flag hoisting begins at 8:00 AM followed by documentary screening.",
      },
    ],
    fileSize: "265 KB",
  },
  {
    id: 15,
    memoNo: "MACS/EXM/2025/029",
    title: {
      bn: "প্রথম সাময়িক মূল্যায়ন পরীক্ষা ও শ্রেণি অভীক্ষা ২০২৫-এর নির্দেশিকা",
      en: "First Term Evaluation & Class Test 2025 Guidelines",
    },
    category: "exam",
    catLabel: { bn: "এক্সাম", en: "Exam" },
    date: { bn: "০৯ মার্চ ২০২৫", en: "09 Mar 2025" },
    isoDate: "2025-03-09",
    issuedBy: { bn: "একাডেমিক শাখা, ম্যাকস স্কুল এন্ড কলেজ", en: "Academic Wing, MACS School & College" },
    targetAudience: { bn: "প্লে থেকে দশম শ্রেণির শিক্ষার্থী", en: "Students of Play – Class 10" },
    summary: {
      bn: "প্রথম সাময়িক শ্রেণি অভীক্ষার সিলেবাস ও নম্বর বণ্টন ওয়েবসাইটের ডাউনলোড কর্নারে প্রকাশ করা হয়েছে।",
      en: "First term class test syllabus and marks distribution have been published in the Download Corner.",
    },
    details: [
      {
        bn: "প্রত্যেক বিষয়ে ২০ নম্বরের শ্রেণি মূল্যায়ন পরীক্ষা শ্রেণিকক্ষে অনুষ্ঠিত হবে।",
        en: "Each subject includes a 20-mark classroom evaluation test.",
      },
    ],
    fileSize: "295 KB",
  },
  {
    id: 16,
    memoNo: "MACS/IMP/2025/021",
    title: {
      bn: "উপবৃত্তি ও মেধাবৃত্তি প্রাপ্ত শিক্ষার্থীদের তথ্য হালনাগাদ বিজ্ঞপ্তি",
      en: "Information Update Notice for Stipend & Merit Scholarship Students",
    },
    category: "important",
    catLabel: { bn: "ইম্পর্ট্যান্ট", en: "Important" },
    date: { bn: "১৮ ফেব্রুয়ারি ২০২৫", en: "18 Feb 2025" },
    isoDate: "2025-02-18",
    issuedBy: { bn: "অফিস প্রশাসন, ম্যাকস স্কুল এন্ড কলেজ", en: "Administration Office, MACS School & College" },
    targetAudience: { bn: "উপবৃত্তিপ্রাপ্ত শিক্ষার্থী ও অভিভাবক", en: "Stipend Recipients & Guardians" },
    summary: {
      bn: "সরকারি উপবৃত্তি ও প্রাতিষ্ঠানিক মেধাবৃত্তি তালিকাভুক্ত শিক্ষার্থীদের জন্ম নিবন্ধন ও অভিভাবকের মোবাইল ব্যাংকিং নম্বর যাচাই করে জমা দেওয়ার অনুরোধ করা হলো।",
      en: "Scholarship recipients must verify and submit updated birth registration and guardian mobile banking details.",
    },
    details: [
      {
        bn: "আগামী ৭ কর্মদিবসের মধ্যে শ্রেণি শিক্ষকের নিকট ফরম পূরণ করে জমা দিতে হবে।",
        en: "Submit completed verification forms to the class teacher within 7 working days.",
      },
    ],
    fileSize: "340 KB",
  },
  {
    id: 17,
    memoNo: "MACS/EVT/2025/014",
    title: {
      bn: "বার্ষিক ক্রীড়া প্রতিযোগিতা ও পুরস্কার বিতরণী অনুষ্ঠান ২০২৫",
      en: "Annual Sports Competition & Prize Distribution Ceremony 2025",
    },
    category: "others",
    catLabel: { bn: "অন্যান্য", en: "Others" },
    date: { bn: "২৮ জানুয়ারি ২০২৫", en: "28 Jan 2025" },
    isoDate: "2025-01-28",
    issuedBy: { bn: "ক্রীড়া ও সহশিক্ষা কমিটি", en: "Sports & Co-Curricular Committee" },
    targetAudience: { bn: "সকল শিক্ষার্থী ও অভিভাবক", en: "All Students & Guardians" },
    summary: {
      bn: "প্রতিষ্ঠানের বার্ষিক ক্রীড়া প্রতিযোগিতা, কুচকাওয়াজ ও পুরস্কার বিতরণী অনুষ্ঠান বিদ্যালয়ের খেলার মাঠে অনুষ্ঠিত হবে।",
      en: "Annual athletics competition, march-past, and prize distribution ceremony will be held on the campus ground.",
    },
    details: [
      {
        bn: "প্রতিযোগিতায় অংশগ্রহণে ইচ্ছুক শিক্ষার্থীদের নিজ নিজ শ্রেণি শিক্ষকের কাছে নাম নিবন্ধন করতে হবে।",
        en: "Students interested in participating must register names with their class teacher.",
      },
    ],
    fileSize: "410 KB",
  },
  {
    id: 18,
    memoNo: "MACS/IMP/2025/003",
    title: {
      bn: "নতুন শিক্ষাবর্ষের বই উৎসব, ক্লাস রুটিন ও সিলেবাস প্রকাশ বিজ্ঞপ্তি",
      en: "New Academic Year Textbook Festival, Class Routine & Syllabus Notice",
    },
    category: "important",
    catLabel: { bn: "ইম্পর্ট্যান্ট", en: "Important" },
    date: { bn: "০১ জানুয়ারি ২০২৫", en: "01 Jan 2025" },
    isoDate: "2025-01-01",
    issuedBy: { bn: "অধ্যক্ষ, ম্যাকস স্কুল এন্ড কলেজ", en: "Principal, MACS School & College" },
    targetAudience: { bn: "সকল শিক্ষার্থী ও অভিভাবক", en: "All Students & Guardians" },
    summary: {
      bn: "নতুন শিক্ষাবর্ষ উপলক্ষে সকল শ্রেণির বিনামূল্যে পাঠ্যবই বিতরণ, নতুন ক্লাস রুটিন ও বার্ষিক সিলেবাস প্রকাশ করা হয়েছে।",
      en: "Free textbook distribution, updated class routines, and annual syllabi have been released for the new academic year.",
    },
    details: [
      {
        bn: "সকল শ্রেণির রুটিন ও সিলেবাস ওয়েবসাইটের ডাউনলোড কর্নার থেকে পিডিএফ আকারে সংগ্রহ করা যাবে।",
        en: "Download class-wise routines and syllabi in PDF format from the website's Download Corner.",
      },
    ],
    fileSize: "365 KB",
  },
];

// Play to Class 9 for Online Admission
export const ADMISSION_CLASSES: Array<{ value: string; label: LocalizedText }> =
  [
    { value: "play", label: { bn: "প্লে", en: "Play" } },
    { value: "nursery", label: { bn: "নার্সারি", en: "Nursery" } },
    { value: "class-1", label: { bn: "প্রথম শ্রেণি (১ম)", en: "Class 1" } },
    { value: "class-2", label: { bn: "দ্বিতীয় শ্রেণি (২য়)", en: "Class 2" } },
    { value: "class-3", label: { bn: "তৃতীয় শ্রেণি (৩য়)", en: "Class 3" } },
    { value: "class-4", label: { bn: "চতুর্থ শ্রেণি (৪র্থ)", en: "Class 4" } },
    { value: "class-5", label: { bn: "পঞ্চম শ্রেণি (৫ম)", en: "Class 5" } },
    { value: "class-6", label: { bn: "ষষ্ঠ শ্রেণি (৬ষ্ঠ)", en: "Class 6" } },
    { value: "class-7", label: { bn: "সপ্তম শ্রেণি (৭ম)", en: "Class 7" } },
    { value: "class-8", label: { bn: "অষ্টম শ্রেণি (৮ম)", en: "Class 8" } },
    { value: "class-9", label: { bn: "নবম শ্রেণি (৯ম)", en: "Class 9" } },
  ];

export const PORTAL_LOGINS: Array<{ value: string; label: LocalizedText }> = [
  {
    value: "admin",
    label: { bn: "অ্যাডমিন ড্যাশবোর্ড", en: "Admin Dashboard" },
  },
  { value: "teacher", label: { bn: "টিচার পোর্টাল", en: "Teacher Portal" } },
  { value: "student", label: { bn: "স্টুডেন্ট পোর্টাল", en: "Student Portal" } },
];

export const SCHOOL_AT_A_GLANCE_FACTS: SchoolAtAGlanceFact[] = [
  {
    id: "fact-est",
    label: { bn: "প্রতিষ্ঠার বছর", en: "Established" },
    value: { bn: "২০০৭", en: "2007" },
    sublabel: {
      bn: "জালালপুর ও একদন্ত শাখা",
      en: "Jalalpur & Ekdanta Branches",
    },
    tone: "emerald",
  },
  {
    id: "fact-students",
    label: { bn: "বর্তমান ছাত্র/ছাত্রী", en: "Current Students" },
    value: { bn: "৬৭০ জন", en: "670" },
    sublabel: {
      bn: "প্রাথমিক ০৭টি • মাধ্যমিক ০৫টি ক্লাস",
      en: "Primary 07 • Secondary 05 Classes",
    },
    tone: "amber",
  },
  {
    id: "fact-faculty",
    label: { bn: "শিক্ষক ও কর্মচারী", en: "Teachers & Staff" },
    value: { bn: "৪২ + ০৪ জন", en: "42 + 04" },
    sublabel: {
      bn: "শিক্ষক মণ্ডলী ৪২ • কর্মচারীবৃন্দ ০৪",
      en: "42 Teachers • 04 Staff Members",
    },
    tone: "sky",
  },
  {
    id: "fact-milestones",
    label: { bn: "বোর্ড পরীক্ষা শুরুর সাল", en: "Board Exam Milestones" },
    value: { bn: "২০১০ • ২০১৪ • ২০১৭", en: "2010 • 2014 • 2017" },
    sublabel: {
      bn: "৫ম (P.E.C.E) • ৮ম (J.S.C) • S.S.C",
      en: "P.E.C.E • J.S.C • S.S.C Start Years",
    },
    tone: "slate",
  },
];

// Official MACS School & College Board Exam Statistics (2014–2026: P.E.C.E, J.S.C, S.S.C)
export const BOARD_EXAM_STATS_DATA: BoardExamStatRow[] = [
  // S.S.C (2020–2026)
  {
    id: "ssc-2020",
    exam: "SSC",
    examLabel: "S.S.C",
    year: "2020",
    students: 17,
    passRate: "100%",
    scholarship: { bn: "০", en: "0" },
    aPlus: 11,
    a: 6,
    aMinus: 0,
    b: 0,
    c: 0,
    f: 0,
    highlightPassRate: true,
  },
  {
    id: "ssc-2021",
    exam: "SSC",
    examLabel: "S.S.C",
    year: "2021",
    students: 26,
    passRate: "100%",
    scholarship: { bn: "০", en: "0" },
    aPlus: 10,
    a: 12,
    aMinus: 3,
    b: 1,
    c: 0,
    f: 0,
    highlightPassRate: true,
  },
  {
    id: "ssc-2022",
    exam: "SSC",
    examLabel: "S.S.C",
    year: "2022",
    students: 35,
    passRate: "94.29%",
    scholarship: {
      bn: "ট্যালেন্টপুল-০১, সাধারণ-০১",
      en: "Talentpool-01, General-01",
    },
    scholarshipHighlight: true,
    aPlus: 23,
    a: 9,
    aMinus: 2,
    b: 0,
    c: 0,
    f: 2,
    highlightPassRate: false,
  },
  {
    id: "ssc-2023",
    exam: "SSC",
    examLabel: "S.S.C",
    year: "2023",
    students: 32,
    passRate: "100%",
    scholarship: { bn: "০", en: "0" },
    aPlus: 11,
    a: 14,
    aMinus: 4,
    b: 3,
    c: 0,
    f: 0,
    highlightPassRate: true,
  },
  {
    id: "ssc-2024",
    exam: "SSC",
    examLabel: "S.S.C",
    year: "2024",
    students: 33,
    passRate: "97%",
    scholarship: { bn: "০", en: "0" },
    aPlus: 10,
    a: 16,
    aMinus: 6,
    b: 0,
    c: 0,
    f: 1,
    highlightPassRate: false,
  },
  {
    id: "ssc-2025",
    exam: "SSC",
    examLabel: "S.S.C",
    year: "2025",
    students: 40,
    passRate: "97.5%",
    scholarship: { bn: "০", en: "0" },
    aPlus: 4,
    a: 21,
    aMinus: 9,
    b: 5,
    c: 0,
    f: 1,
    highlightPassRate: false,
  },
  {
    id: "ssc-2026",
    exam: "SSC",
    examLabel: "S.S.C",
    year: "2026",
    students: 23,
    passRate: "91.3%",
    scholarship: { bn: "অপেক্ষমান", en: "Pending" },
    aPlus: 2,
    a: 9,
    aMinus: 8,
    b: 2,
    c: 0,
    f: 2,
    highlightPassRate: false,
  },

  // J.S.C (2014–2019)
  {
    id: "jsc-2014",
    exam: "JSC",
    examLabel: "J.S.C",
    year: "2014",
    students: 11,
    passRate: "100%",
    scholarship: { bn: "০", en: "0" },
    aPlus: 0,
    a: 7,
    aMinus: 2,
    b: 1,
    c: 1,
    f: 0,
    highlightPassRate: true,
  },
  {
    id: "jsc-2015",
    exam: "JSC",
    examLabel: "J.S.C",
    year: "2015",
    students: 19,
    passRate: "100%",
    scholarship: { bn: "০", en: "0" },
    aPlus: 2,
    a: 15,
    aMinus: 2,
    b: 0,
    c: 0,
    f: 0,
    highlightPassRate: true,
  },
  {
    id: "jsc-2016",
    exam: "JSC",
    examLabel: "J.S.C",
    year: "2016",
    students: 31,
    passRate: "100%",
    scholarship: { bn: "০", en: "0" },
    aPlus: 1,
    a: 28,
    aMinus: 2,
    b: 0,
    c: 0,
    f: 0,
    highlightPassRate: true,
  },
  {
    id: "jsc-2017",
    exam: "JSC",
    examLabel: "J.S.C",
    year: "2017",
    students: 27,
    passRate: "100%",
    scholarship: { bn: "০১", en: "01" },
    scholarshipHighlight: true,
    aPlus: 10,
    a: 11,
    aMinus: 3,
    b: 3,
    c: 0,
    f: 0,
    highlightPassRate: true,
  },
  {
    id: "jsc-2018",
    exam: "JSC",
    examLabel: "J.S.C",
    year: "2018",
    students: 40,
    passRate: "100%",
    scholarship: { bn: "০", en: "0" },
    aPlus: 7,
    a: 24,
    aMinus: 6,
    b: 3,
    c: 0,
    f: 0,
    highlightPassRate: true,
  },
  {
    id: "jsc-2019",
    exam: "JSC",
    examLabel: "J.S.C",
    year: "2019",
    students: 39,
    passRate: "100%",
    scholarship: { bn: "০২", en: "02" },
    scholarshipHighlight: true,
    aPlus: 14,
    a: 22,
    aMinus: 3,
    b: null,
    c: null,
    f: null,
    highlightPassRate: true,
  },

  // P.E.C.E (2015–2019)
  {
    id: "pece-2015",
    exam: "PECE",
    examLabel: "P.E.C.E",
    year: "2015",
    students: 46,
    passRate: "100%",
    scholarship: { bn: "০৩", en: "03" },
    scholarshipHighlight: true,
    aPlus: 20,
    a: 23,
    aMinus: 2,
    b: 1,
    c: 0,
    f: 0,
    highlightPassRate: true,
  },
  {
    id: "pece-2016",
    exam: "PECE",
    examLabel: "P.E.C.E",
    year: "2016",
    students: 46,
    passRate: "100%",
    scholarship: { bn: "০৩", en: "03" },
    scholarshipHighlight: true,
    aPlus: 32,
    a: 13,
    aMinus: 1,
    b: 0,
    c: 0,
    f: 0,
    highlightPassRate: true,
  },
  {
    id: "pece-2017",
    exam: "PECE",
    examLabel: "P.E.C.E",
    year: "2017",
    students: 44,
    passRate: "100%",
    scholarship: { bn: "০২", en: "02" },
    scholarshipHighlight: true,
    aPlus: 9,
    a: 29,
    aMinus: 3,
    b: 3,
    c: 0,
    f: 0,
    highlightPassRate: true,
  },
  {
    id: "pece-2018",
    exam: "PECE",
    examLabel: "P.E.C.E",
    year: "2018",
    students: 35,
    passRate: "100%",
    scholarship: { bn: "০৩", en: "03" },
    scholarshipHighlight: true,
    aPlus: 20,
    a: 15,
    aMinus: 0,
    b: 0,
    c: 0,
    f: 0,
    highlightPassRate: true,
  },
  {
    id: "pece-2019",
    exam: "PECE",
    examLabel: "P.E.C.E",
    year: "2019",
    students: 53,
    passRate: "100%",
    scholarship: { bn: "০", en: "0" },
    aPlus: 20,
    a: 29,
    aMinus: 3,
    b: 1,
    c: null,
    f: null,
    highlightPassRate: true,
  },
];

export const SCHOOL_ACHIEVEMENTS_DATA: SchoolAchievementItem[] = [
  {
    id: "ach-scholarship-merit",
    text: {
      bn: "সরকারি ও এ্যাসোসিয়েশন বৃত্তি পরীক্ষায় গোল্ড মেডেল, ট্যালেন্টপুল বৃত্তিসহ বিভিন্ন পরীক্ষায় কৃতিত্বের স্বাক্ষর রেখেছে।",
      en: "Consistently achieved distinction including Gold Medals and Talentpool Scholarships in Government & Association scholarship exams.",
    },
    tone: "amber",
  },
  {
    id: "ach-2025-96-scholarships",
    year: { bn: "২০২৫", en: "2025" },
    text: {
      bn: "২০২৫ সালের সরকারি ও এ্যাসোসিয়েশন বৃত্তি পরীক্ষায় ৯৬ জনের বৃত্তি প্রাপ্তি।",
      en: "96 students awarded scholarships in the 2025 Government & Association Scholarship Examinations.",
    },
    tone: "emerald",
  },
  {
    id: "ach-scout-president",
    year: { bn: "২০২৪, ২০২৬", en: "2024, 2026" },
    text: {
      bn: "স্কাউট প্রেসিডেন্ট অ্যাওয়ার্ড প্রাপ্তি।",
      en: "Recipient of the prestigious Scout President's Award.",
    },
    tone: "amber",
  },
  {
    id: "ach-2022-ssc-highest",
    year: { bn: "২০২২", en: "2022" },
    text: {
      bn: "২০২২ সালের S.S.C পরীক্ষায় পাবনা জেলায় মেয়েদের মধ্যে সর্বোচ্চ নম্বরের অধিকারী ম্যাকস।",
      en: "MACS secured the highest marks among female candidates in Pabna District in the 2022 S.S.C Examination.",
    },
    tone: "emerald",
  },
  {
    id: "ach-2019-olympiad-project",
    year: { bn: "২০১৯", en: "2019" },
    text: {
      bn: "৪১তম জাতীয় বিজ্ঞান অলিম্পিয়াড-২০১৯ এ প্রকল্প উপস্থাপনায় জুনিয়র গ্রুপে তৃতীয় স্থান।",
      en: "3rd Place (Junior Group) in Project Presentation at the 41st National Science Olympiad 2019.",
    },
    tone: "emerald",
  },
  {
    id: "ach-2019-olympiad-quiz",
    year: { bn: "২০১৯", en: "2019" },
    text: {
      bn: "৪১তম জাতীয় বিজ্ঞান অলিম্পিয়াড-২০১৯ এ কুইজ প্রতিযোগিতায় জুনিয়র গ্রুপে তৃতীয় স্থান।",
      en: "3rd Place (Junior Group) in Quiz Competition at the 41st National Science Olympiad 2019.",
    },
    tone: "emerald",
  },
  {
    id: "ach-2019-volleyball",
    year: { bn: "২০১৯", en: "2019" },
    text: {
      bn: "পাবনা সদর উপজেলা অনূর্ধ্ব-১৬ ভলিবল প্রতিযোগিতায় রানার আপ।",
      en: "Runner-up in the Pabna Sadar Upazila U-16 Volleyball Tournament.",
    },
    tone: "amber",
  },
  {
    id: "ach-2018-pece-highest",
    year: { bn: "২০১৮", en: "2018" },
    text: {
      bn: "২০১৮ সালে P.E.C.E পরীক্ষায় গয়েশপুর কেন্দ্রে সর্বোচ্চ নম্বরের অধিকারী ম্যাকস।",
      en: "MACS achieved the highest marks at Gayeshpur Center in the 2018 P.E.C.E Examination.",
    },
    tone: "emerald",
  },
  {
    id: "ach-2017-debate",
    year: { bn: "২০১৭", en: "2017" },
    text: {
      bn: "ব্লাস্ট মেলায় বিতর্ক প্রতিযোগিতায় চ্যাম্পিয়ন।",
      en: "Champion in the Debate Competition at BLAST Fair.",
    },
    tone: "amber",
  },
  {
    id: "ach-2017-drawing",
    year: { bn: "২০১৭", en: "2017" },
    text: {
      bn: "ব্লাস্ট মেলায় চিত্রাংকন প্রতিযোগিতায় উভয় গ্রুপেই চ্যাম্পিয়ন।",
      en: "Champion in both groups in the Drawing Competition at BLAST Fair.",
    },
    tone: "amber",
  },
  {
    id: "ach-2017-fancydress",
    year: { bn: "২০১৭", en: "2017" },
    text: {
      bn: "ব্লাস্ট মেলায় যেমন খুশি তেমন সাজো প্রতিযোগিতায় চ্যাম্পিয়ন।",
      en: "Champion in the Fancy Dress Competition at BLAST Fair.",
    },
    tone: "amber",
  },
  {
    id: "ach-2010-cricket",
    year: { bn: "২০১০", en: "2010" },
    text: {
      bn: "উপজেলা ভিত্তিক ক্রিকেট খেলায় চ্যাম্পিয়ন।",
      en: "Champion in the Upazila-level Cricket Tournament.",
    },
    tone: "emerald",
  },
];

export const SSC_STATS_DATA: SscStatRow[] = [
  {
    id: "ssc-2023",
    exam: "SSC",
    year: "2023",
    total: 32,
    appeared: 32,
    passed: 32,
    aPlus: 21,
    a: 11,
    aMinus: 0,
    bPlus: 0,
    b: 0,
    bMinus: 0,
    cPlus: 0,
    c: 0,
    cMinus: 0,
    dPlus: 0,
    d: 0,
    f: 0,
    passRate: "100%",
    highlightPassRate: true,
  },
  {
    id: "ssc-2024",
    exam: "SSC",
    year: "2024",
    total: 110,
    appeared: 100,
    passed: 100,
    aPlus: 75,
    a: 15,
    aMinus: 10,
    bPlus: 0,
    b: 0,
    bMinus: 0,
    cPlus: 0,
    c: 0,
    cMinus: 0,
    dPlus: 0,
    d: 0,
    f: 0,
    passRate: "98%",
    highlightPassRate: false,
  },
];

// Leadership Message Tabs (Principal & ICT Cell)
export const LEADERSHIP_PROFILES: LeadershipProfile[] = [
  {
    key: "principal",
    tabLabel: { bn: "অধ্যক্ষের বাণী", en: "Principal's Message" },
    badge: { bn: "প্রিন্সিপাল", en: "Principal" },
    name: { bn: "নুরুল ইসলাম", en: "Nurul Islam" },
    qualification: {
      bn: "এমবিএ, প্রিন্সিপাল (০১/১২/২০০৭ থেকে)",
      en: "MBA, Principal (Since 01/12/2007)",
    },
    tenure: { bn: "০১/১২/২০০৭ - বর্তমান", en: "01/12/2007 - Present" },
    institution: {
      bn: "ম্যাকস স্কুল এন্ড কলেজ",
      en: "MACS School & College",
    },
    heading: { bn: "প্রতিষ্ঠান প্রধানের বাণী", en: "Message from the Principal" },
    quote: {
      bn: "আসসালামু আলাইকুম। সম্মানিত অভিভাবকবৃন্দ, প্রিয় শিক্ষক-শিক্ষিকামণ্ডলী এবং আমার স্নেহের শিক্ষার্থীরা, ম্যাকস স্কুল এন্ড কলেজের পক্ষ থেকে আপনাদের সবাইকে জানাই আন্তরিক শুভেচ্ছা ও স্বাগতম। একজন সচেতন অভিভাবক যখন তাঁর সন্তানের জন্য একটি শিক্ষাপ্রতিষ্ঠান নির্বাচন করেন, তখন তিনি শুধু পাঠ্যবইয়ের পড়াশোনার কথা ভাবেন না; তিনি খোঁজেন এমন একটি নিরাপদ ও অনুপ্রেরণাদায়ক পরিবেশ, যেখানে তাঁর সন্তান পরিপূর্ণ মানুষ হিসেবে গড়ে উঠবে। ম্যাকস স্কুল এন্ড কলেজ প্রতিষ্ঠালগ্ন থেকেই সেই লক্ষ্যকে সামনে রেখে কাজ করে যাচ্ছে।",
      en: "Assalamu Alaikum. Respected guardians, dear teachers, and my beloved students—on behalf of MACS School & College, I extend my heartfelt greetings and welcome to you all. When a conscious guardian chooses an educational institution for their child, they do not think only of textbook studies; they seek a safe and inspiring environment where their child can grow into a complete human being. Since its inception, MACS School & College has been working steadily toward that vision.",
    },
    fullMessage: [
      {
        bn: "আসসালামু আলাইকুম। সম্মানিত অভিভাবকবৃন্দ, প্রিয় শিক্ষক-শিক্ষিকামণ্ডলী এবং আমার স্নেহের শিক্ষার্থীরা, ম্যাকস স্কুল এন্ড কলেজের পক্ষ থেকে আপনাদের সবাইকে জানাই আন্তরিক শুভেচ্ছা ও স্বাগতম।",
        en: "Assalamu Alaikum. Respected guardians, dear teachers, and my beloved students—on behalf of MACS School & College, I extend my heartfelt greetings and warm welcome to you all.",
      },
      {
        bn: "একজন সচেতন অভিভাবক যখন তাঁর সন্তানের জন্য একটি শিক্ষাপ্রতিষ্ঠান নির্বাচন করেন, তখন তিনি শুধু পাঠ্যবইয়ের পড়াশোনার কথা ভাবেন না; তিনি খোঁজেন এমন একটি নিরাপদ ও অনুপ্রেরণাদায়ক পরিবেশ, যেখানে তাঁর সন্তান পরিপূর্ণ মানুষ হিসেবে গড়ে উঠবে। ম্যাকস স্কুল এন্ড কলেজ প্রতিষ্ঠালগ্ন থেকেই সেই লক্ষ্যকে সামনে রেখে কাজ করে যাচ্ছে। আমরা বিশ্বাস করি, প্রকৃত শিক্ষা কেবল পরীক্ষার খাতায় ভালো নম্বর পাওয়ার মধ্যে সীমাবদ্ধ নয়, বরং মেধা, সৃজনশীলতা ও নৈতিক চরিত্রের সমন্বয়ে একটি আলোকিত ভবিষ্যৎ গড়ে তোলাই আমাদের মূল উদ্দেশ্য।",
        en: "When a conscious guardian chooses an educational institution for their child, they do not think only of textbook studies; they look for a safe and inspiring environment where their child will grow into a well-rounded human being. MACS School & College has been dedicated to this goal since its very beginning. We believe that true education is not limited to scoring high marks in examinations—rather, building a bright future by combining talent, creativity, and moral character is our core mission.",
      },
      {
        bn: "আপনারা জেনে আনন্দিত হবেন যে, আমাদের সুপরিকল্পিত পাঠদান পদ্ধতি ও শিক্ষকদের নিবিড় তত্ত্বাবধানের ফলে বিগত বছরগুলোতে ম্যাকস স্কুল এন্ড কলেজের শিক্ষার্থীরা অত্যন্ত চমৎকার একাডেমিক ফলাফল অর্জন করেছে। আমাদের প্রতিষ্ঠানের অন্যতম প্রধান শক্তি হলো আমাদের শিক্ষক-শিক্ষিকামণ্ডলী। তাঁরা অত্যন্ত নৈতিক, দায়িত্বশীল এবং স্নেহশীল; প্রতিটি শিক্ষার্থীর প্রতি তাঁদের আন্তরিক ব্যবহার ও মমতাময় আচরণ শিক্ষার্থীদের শেখার আগ্রহকে বহুগুণ বাড়িয়ে দেয়। তবে আমরা শিক্ষার্থীদের কেবল মুখস্থবিদ্যার মধ্যে আটকে রাখি না। সম্প্রতি আমাদের ক্যাম্পাসে আয়োজিত বিজ্ঞান মেলায় শিক্ষার্থীরা যেভাবে নিজেদের উদ্ভাবনী চিন্তা, কৌতূহল এবং বিজ্ঞানমনস্ক প্রতিভার স্বাক্ষর রেখেছে, তা আমাদের জন্য অত্যন্ত গর্বের। পুঁথিগত বিদ্যার পাশাপাশি বাস্তবমুখী জ্ঞান ও সহশিক্ষা কার্যক্রমে আমরা সমান গুরুত্ব দিয়ে থাকি।",
        en: "You will be pleased to know that through our well-structured teaching methodology and close teacher supervision, MACS School & College students have achieved outstanding academic results over the years. One of our greatest strengths is our faculty—highly ethical, responsible, and affectionate educators whose warm care and encouragement multiply every student's eagerness to learn. Yet we never confine students to rote memorization. The innovative thinking, curiosity, and scientific talent our students showcased at our recent campus Science Fair make us truly proud. Alongside textbook knowledge, we place equal emphasis on practical learning and co-curricular activities.",
      },
      {
        bn: "আধুনিক ও মানসম্মত শিক্ষার পাশাপাশি নৈতিক ও ধর্মীয় মূল্যবোধের চর্চা একজন শিক্ষার্থীকে সৎ ও দায়িত্বশীল নাগরিক হিসেবে গড়ে তোলে। সেই ভাবনা থেকেই আমাদের প্রতিষ্ঠানে প্রতিদিন শিক্ষক ও শিক্ষার্থীদের অংশগ্রহণে জামাতে যোহরের নামাজ আদায়ের নিয়মিত ব্যবস্থা রয়েছে। দৈনিক এই অনুশীলন শিক্ষার্থীদের মধ্যে সময়ানুবর্তিতা, শৃঙ্খলা, পারস্পরিক শ্রদ্ধাবোধ এবং নৈতিক দৃঢ়তা তৈরি করে, যা তাদের সারাজীবনের চলার পথে আলোকবর্তিকা হয়ে থাকে।",
        en: "Alongside modern quality education, practicing moral and religious values shapes a student into an honest and responsible citizen. Guided by this conviction, our institution arranges daily congregational Zuhr prayers with both teachers and students participating together. This daily practice nurtures punctuality, discipline, mutual respect, and moral strength that serve as a guiding light throughout their lives.",
      },
      {
        bn: "সময়ের সাথে তাল মিলিয়ে ম্যাকস স্কুল এন্ড কলেজ এখন সম্পূর্ণ সফটওয়্যার-বেজড আধুনিক ডিজিটাল প্রতিষ্ঠানে রূপান্তরিত হয়েছে। শিক্ষার্থীদের উপস্থিতি, পরীক্ষার ফলাফল ও একাডেমিক যেকোনো তথ্য এখন প্রযুক্তির মাধ্যমে অভিভাবকদের কাছে সহজেই পৌঁছে যাচ্ছে—এমনকি শিক্ষার্থী বা অভিভাবকগণ চাইলে ঘরে বসেই আমাদের ওয়েবসাইট থেকে যেকোনো সময় নিজেরাই এই তথ্যগুলো দেখে নিতে পারবেন। পাশাপাশি, শিক্ষার্থীদের শতভাগ নিরাপত্তা নিশ্চিত করতে পুরো ক্যাম্পাস ও শ্রেণিকক্ষে সার্বক্ষণিক সিসি ক্যামেরার মাধ্যমে পর্যবেক্ষণ করা হয়। এছাড়া শিক্ষার্থীদের যাতায়াতের ভোগান্তি দূর করতে ও নিরাপদে স্কুলে আসা-যাওয়ার জন্য আমাদের রয়েছে নিজস্ব স্কুল বাসের সুব্যবস্থা, যা অভিভাবকদের দুশ্চিন্তা অনেকটাই লাঘব করে।",
        en: "Keeping pace with the times, MACS School & College has transformed into a fully software-based modern digital institution. Student attendance, examination results, and academic updates now reach guardians effortlessly through technology—and students or guardians can check these records anytime from home via our website. Furthermore, to ensure complete safety, the entire campus and all classrooms are monitored 24/7 by CCTV cameras. We also operate our own dedicated school bus service for safe and hassle-free commuting, greatly easing parents' worries.",
      },
      {
        bn: "নিয়মিত মূল্যায়ন, ডিজিটাল ও আধুনিক শিক্ষণ পদ্ধতি, প্রতিটি শিক্ষার্থীর প্রতি ব্যক্তিগত যত্ন এবং নিরাপদ ও শৃঙ্খলাবদ্ধ পরিবেশ—এই সবকিছুই ম্যাকস স্কুল এন্ড কলেজকে অন্যান্য শিক্ষাপ্রতিষ্ঠান থেকে স্বতন্ত্র ও অনন্য করে তুলেছে।",
        en: "Regular assessment, digital and modern teaching methods, individual attention to every learner, and a safe, disciplined environment—all of these set MACS School & College apart as a distinctive and exceptional institution.",
      },
      {
        bn: "আসন্ন নতুন শিক্ষাবর্ষে আপনাদের সন্তানের মেধা ও নৈতিকতার সঠিক বিকাশ ঘটাতে ম্যাকস স্কুল এন্ড কলেজ পরিবার প্রস্তুত। আমি আপনাদের সবাইকে আমাদের ক্যাম্পাস পরিদর্শনের এবং সন্তানের উজ্জ্বল ভবিষ্যৎ নির্মাণে আমাদের সাথে যুক্ত হওয়ার আন্তরিক আহ্বান জানাচ্ছি। আসুন, আমরা সবাই মিলে আগামী দিনের যোগ্য, দক্ষ ও আদর্শ প্রজন্ম গড়ে তুলি।",
        en: "The MACS School & College family is ready to nurture your child's intellect and moral growth in the upcoming academic year. I warmly invite you all to visit our campus and join us in building a bright future for your child. Together, let us raise a capable, skilled, and exemplary generation for tomorrow.",
      },
      {
        bn: "সবাইকে অনেক ধন্যবাদ। আসসালামু আলাইকুম।",
        en: "Thank you all very much. Assalamu Alaikum.",
      },
    ],
    signature: {
      bn: "— নুরুল ইসলাম (এমবিএ), প্রিন্সিপাল, ম্যাকস স্কুল এন্ড কলেজ, জালালপুর, পাবনা সদর, পাবনা।",
      en: "— Nurul Islam (MBA), Principal, MACS School & College, Jalalpur, Pabna Sadar, Pabna.",
    },
    cardGradient: "from-emerald-brand-900 to-emerald-brand-700",
    avatarAccent: "#065F46",
  },
  {
    key: "ict",
    tabLabel: { bn: "আইসিটি এর বাণী", en: "ICT Cell Message" },
    badge: { bn: "আইসিটি কো-অর্ডিনেটর", en: "ICT Coordinator" },
    name: { bn: "মোঃ মাহমুদুল হাসান", en: "Md. Mahmudul Hasan" },
    qualification: {
      bn: "বিএসসি ইন সিএসই, ডিজিটাল ক্যাম্পাস সেল",
      en: "B.Sc in CSE, Digital Campus Cell",
    },
    tenure: { bn: "২০১৮ - বর্তমান", en: "2018 - Present" },
    institution: {
      bn: "ম্যাকস স্কুল এন্ড কলেজ",
      en: "MACS School & College",
    },
    heading: {
      bn: "আইসিটি এর বাণী — ডিজিটাল ক্যাম্পাস সেল",
      en: "Message from the Digital Campus & ICT Cell",
    },
    quote: {
      bn: "“আধুনিক তথ্যপ্রযুক্তির সর্বোচ্চ ব্যবহার নিশ্চিত করতে আমাদের প্রতিষ্ঠানে মাল্টিমিডিয়া ক্লাসরুম (এমএমসি), অনলাইন ভর্তি আবেদন, রিয়েল-টাইম ফলাফল প্রকাশ এবং ডিজিটাল ওয়েব পোর্টালের মাধ্যমে অভিভাবকদের সাথে সার্বক্ষণিক যোগাযোগ ব্যবস্থা চালু করা হয়েছে।”",
      en: "“To maximize modern educational technology, our institution operates Multimedia Classrooms (MMC), online admission applications, real-time result publication, and instant guardian communication through our official digital web portal.”",
    },
    signature: {
      bn: "— মোঃ মাহমুদুল হাসান, আইসিটি কো-অর্ডিনেটর, ম্যাকস স্কুল এন্ড কলেজ, জালালপুর, পাবনা।",
      en: "— Md. Mahmudul Hasan, ICT Coordinator, MACS School & College, Jalalpur, Pabna.",
    },
    cardGradient: "from-slate-900 via-emerald-brand-900 to-emerald-brand-800",
    avatarAccent: "#033629",
  },
];

// Rich Gallery Items with Description, Date, Time (requirement #18)
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-olympiad",
    title: {
      bn: "৪১ সায়েন্স অলিম্পিয়াড প্রাইজ গিভিং সেরিমনি",
      en: "41 Science Olympiad Prize Giving Ceremony",
    },
    description: {
      bn: "৪১তম বিজ্ঞান অলিম্পিয়াডে কৃতিত্বপূর্ণ সাফল্য অর্জনকারী ম্যাকস স্কুল এন্ড কলেজের মেধাবী শিক্ষার্থীদের মাঝে ক্রেস্ট, সনদপত্র ও পুরস্কার বিতরণ অনুষ্ঠান।",
      en: "Prize distribution ceremony honoring talented MACS School & College students with crests and certificates at the 41st Science Olympiad.",
    },
    category: "photo",
    catName: { bn: "ছবিঘর", en: "Photo" },
    eventTag: { bn: "বিজ্ঞান অলিম্পিয়াড", en: "Science Olympiad" },
    date: { bn: "১৮ নভেম্বর ২০২৫", en: "18 Nov 2025" },
    time: { bn: "সকাল ১০:৩০ মি.", en: "10:30 AM" },
    location: {
      bn: "ম্যাকস অডিটোরিয়াম, জালালপুর, পাবনা",
      en: "MACS Auditorium, Jalalpur, Pabna",
    },
    bg: "from-slate-800 to-emerald-brand-900",
    icon: "atom",
    slides: [
      {
        id: "gal-olympiad-1",
        type: "photo",
        title: {
          bn: "৪১ সায়েন্স অলিম্পিয়াড প্রাইজ গিভিং সেরিমনি",
          en: "41 Science Olympiad Prize Giving Ceremony",
        },
        description: {
          bn: "৪১তম বিজ্ঞান অলিম্পিয়াডে কৃতিত্বপূর্ণ সাফল্য অর্জনকারী ম্যাকস স্কুল এন্ড কলেজের মেধাবী শিক্ষার্থীদের মাঝে ক্রেস্ট, সনদপত্র ও পুরস্কার বিতরণ অনুষ্ঠান।",
          en: "Prize distribution ceremony honoring talented MACS School & College students with crests and certificates at the 41st Science Olympiad.",
        },
        eventTag: { bn: "বিজ্ঞান অলিম্পিয়াড", en: "Science Olympiad" },
        date: { bn: "১৮ নভেম্বর ২০২৫", en: "18 Nov 2025" },
        time: { bn: "সকাল ১০:৩০ মি.", en: "10:30 AM" },
        bg: "from-slate-800 to-emerald-brand-900",
        icon: "atom",
      },
      {
        id: "gal-olympiad-2",
        type: "photo",
        title: {
          bn: "বিজ্ঞান প্রজেক্ট প্রদর্শনী ও মূল্যায়ন পর্ব",
          en: "Science Project Exhibition & Judging",
        },
        description: {
          bn: "ক্ষুদে বিজ্ঞানীদের তৈরি উদ্ভাবনী প্রজেক্ট পর্যবেক্ষণ করছেন বিচারকমণ্ডলী ও শিক্ষকবৃন্দ।",
          en: "Judges and faculty members evaluating innovative projects presented by young student scientists.",
        },
        eventTag: { bn: "প্রজেক্ট প্রদর্শনী", en: "Project Showcase" },
        date: { bn: "১৮ নভেম্বর ২০২৫", en: "18 Nov 2025" },
        time: { bn: "সকাল ১১:১৫ মি.", en: "11:15 AM" },
        bg: "from-teal-900 to-emerald-brand-800",
        icon: "atom",
      },
      {
        id: "gal-olympiad-3",
        type: "video",
        title: {
          bn: "অলিম্পিয়াড পুরস্কার বিতরণের হাইলাইট ভিডিও",
          en: "Olympiad Award Ceremony Highlight Video",
        },
        description: {
          bn: "কৃতি শিক্ষার্থীদের হাতে ক্রেস্ট তুলে দেওয়ার মুহূর্ত ও অতিথিদের অনুপ্রেরণামূলক বক্তব্যের সংক্ষিপ্ত ভিডিও ক্লিপ।",
          en: "Short highlight reel capturing award moments and inspiring speeches from guests and teachers.",
        },
        eventTag: { bn: "হাইলাইট ভিডিও", en: "Highlight Video" },
        date: { bn: "১৮ নভেম্বর ২০২৫", en: "18 Nov 2025" },
        time: { bn: "দুপুর ১২:০০ মি.", en: "12:00 PM" },
        duration: { bn: "০২:৪৫ মিনিট", en: "02:45 min" },
        bg: "from-emerald-brand-950 to-slate-900",
        icon: "play-circle",
      },
    ],
  },
  {
    id: "gal-books",
    title: { bn: "বুক গিভিং সেরিমনি", en: "Book Giving Ceremony" },
    description: {
      bn: "নতুন শিক্ষাবর্ষের প্রথম দিনে শিক্ষার্থীদের হাতে নতুন পাঠ্যপুস্তক তুলে দেওয়ার আনন্দঘন বই উৎসব অনুষ্ঠান।",
      en: "Joyful textbook festival handing over brand new curriculum books to students on the opening day of the academic session.",
    },
    category: "photo",
    catName: { bn: "ছবিঘর", en: "Photo" },
    eventTag: { bn: "পাঠ্যপুস্তক উৎসব", en: "Book Festival" },
    date: { bn: "০১ জানুয়ারি ২০২৫", en: "01 Jan 2025" },
    time: { bn: "সকাল ০৯:০০ মি.", en: "09:00 AM" },
    location: {
      bn: "মূল ক্যাম্পাস প্রাঙ্গণ, ম্যাকস স্কুল এন্ড কলেজ",
      en: "Main Campus Grounds, MACS School & College",
    },
    bg: "from-amber-brand-600 to-orange-700",
    icon: "book-open-check",
    slides: [
      {
        id: "gal-books-1",
        type: "photo",
        title: { bn: "বুক গিভিং সেরিমনি", en: "Book Giving Ceremony" },
        description: {
          bn: "নতুন শিক্ষাবর্ষের প্রথম দিনে শিক্ষার্থীদের হাতে নতুন পাঠ্যপুস্তক তুলে দেওয়ার আনন্দঘন বই উৎসব অনুষ্ঠান।",
          en: "Joyful textbook festival handing over brand new curriculum books to students on the opening day of the academic session.",
        },
        eventTag: { bn: "পাঠ্যপুস্তক উৎসব", en: "Book Festival" },
        date: { bn: "০১ জানুয়ারি ২০২৫", en: "01 Jan 2025" },
        time: { bn: "সকাল ০৯:০০ মি.", en: "09:00 AM" },
        bg: "from-amber-brand-600 to-orange-700",
        icon: "book-open-check",
      },
      {
        id: "gal-books-2",
        type: "photo",
        title: {
          bn: "প্রাথমিক শাখার শিক্ষার্থীদের নতুন বই গ্রহণ",
          en: "Primary Wing Students Receiving Textbooks",
        },
        description: {
          bn: "নতুন বই হাতে প্লে থেকে পঞ্চম শ্রেণির শিক্ষার্থীদের উচ্ছ্বসিত গ্রুপ ছবি ও শুভেচ্ছা বিনিময়।",
          en: "Joyful group moments as Play to Class 5 students receive their new books for the academic year.",
        },
        eventTag: { bn: "প্রাথমিক শাখা", en: "Primary Wing" },
        date: { bn: "০১ জানুয়ারি ২০২৫", en: "01 Jan 2025" },
        time: { bn: "সকাল ১০:০০ মি.", en: "10:00 AM" },
        bg: "from-orange-700 to-amber-brand-800",
        icon: "book-open-check",
      },
    ],
  },
  {
    id: "gal-auditorium",
    title: { bn: "ম্যাকস অডিটোরিয়াম অ্যাসেম্বলি", en: "MACS Auditorium Assembly" },
    description: {
      bn: "জাতীয় সংগীত, শপথ পাঠ ও নৈতিক শিক্ষামূলক আলোচনাসহ ম্যাকস অডিটোরিয়ামে অনুষ্ঠিত নিয়মিত শিক্ষার্থী সমাবেশ।",
      en: "Regular student assembly held in the MACS Auditorium featuring the national anthem, oath taking, and moral guidance.",
    },
    category: "photo",
    catName: { bn: "ছবিঘর", en: "Photo" },
    eventTag: { bn: "ম্যাকস অডিটোরিয়াম", en: "MACS Auditorium" },
    date: { bn: "১২ অক্টোবর ২০২৫", en: "12 Oct 2025" },
    time: { bn: "সকাল ০৮:১৫ মি.", en: "08:15 AM" },
    location: {
      bn: "ম্যাকস অডিটোরিয়াম হল, জালালপুর",
      en: "MACS Auditorium Hall, Jalalpur",
    },
    bg: "from-emerald-brand-800 to-teal-700",
    icon: "building-2",
    slides: [
      {
        id: "gal-auditorium-1",
        type: "photo",
        title: { bn: "ম্যাকস অডিটোরিয়াম অ্যাসেম্বলি", en: "MACS Auditorium Assembly" },
        description: {
          bn: "জাতীয় সংগীত, শপথ পাঠ ও নৈতিক শিক্ষামূলক আলোচনাসহ ম্যাকস অডিটোরিয়ামে অনুষ্ঠিত নিয়মিত শিক্ষার্থী সমাবেশ।",
          en: "Regular student assembly held in the MACS Auditorium featuring the national anthem, oath taking, and moral guidance.",
        },
        eventTag: { bn: "ম্যাকস অডিটোরিয়াম", en: "MACS Auditorium" },
        date: { bn: "১২ অক্টোবর ২০২৫", en: "12 Oct 2025" },
        time: { bn: "সকাল ০৮:১৫ মি.", en: "08:15 AM" },
        bg: "from-emerald-brand-800 to-teal-700",
        icon: "building-2",
      },
      {
        id: "gal-auditorium-2",
        type: "video",
        title: {
          bn: "সমাবেশে শপথ পাঠ ও প্রিন্সিপালের বক্তব্য",
          en: "Oath Taking & Principal's Address",
        },
        description: {
          bn: "শিক্ষার্থীদের শৃঙ্খলা ও নৈতিক মূল্যবোধ বিষয়ে প্রিন্সিপাল মহোদয়ের দিকনির্দেশনামূলক বক্তব্যের ভিডিও।",
          en: "Video highlight of the morning oath taking and Principal's guidance on discipline and values.",
        },
        eventTag: { bn: "সমাবেশ ভিডিও", en: "Assembly Video" },
        date: { bn: "১২ অক্টোবর ২০২৫", en: "12 Oct 2025" },
        time: { bn: "সকাল ০৮:৪০ মি.", en: "08:40 AM" },
        duration: { bn: "০৩:১৫ মিনিট", en: "03:15 min" },
        bg: "from-emerald-brand-950 to-teal-900",
        icon: "play-circle",
      },
    ],
  },
  {
    id: "gal-sports",
    title: {
      bn: "অ্যানুয়াল স্পোর্টস এন্ড কালচারাল ইভেন্ট",
      en: "Annual Sports & Cultural Event",
    },
    description: {
      bn: "বার্ষিক ক্রীড়া প্রতিযোগিতা, কুচকাওয়াজ, যেমন খুশি তেমন সাজো এবং শিক্ষার্থীদের মনোজ্ঞ সাংস্কৃতিক পরিবেশনার হাইলাইট ভিডিও।",
      en: "Highlight video of annual athletics, parade march-past, creative competitions, and student cultural performances.",
    },
    category: "video",
    catName: { bn: "ভিডিও", en: "Video" },
    eventTag: {
      bn: "বার্ষিক ক্রীড়া ও সাংস্কৃতিক অনুষ্ঠান",
      en: "Annual Sports & Culture",
    },
    date: { bn: "২২ ফেব্রুয়ারি ২০২৫", en: "22 Feb 2025" },
    time: { bn: "বিকাল ০৩:০০ মি.", en: "03:00 PM" },
    location: {
      bn: "ক্যাম্পাস খেলার মাঠ, জালালপুর, পাবনা",
      en: "Campus Sports Field, Jalalpur, Pabna",
    },
    duration: { bn: "০৪:৩৫ মিনিট", en: "04:35 min" },
    bg: "from-emerald-brand-950 to-indigo-900",
    icon: "play-circle",
    slides: [
      {
        id: "gal-sports-1",
        type: "video",
        title: {
          bn: "অ্যানুয়াল স্পোর্টস এন্ড কালচারাল ইভেন্ট",
          en: "Annual Sports & Cultural Event",
        },
        description: {
          bn: "বার্ষিক ক্রীড়া প্রতিযোগিতা, কুচকাওয়াজ, যেমন খুশি তেমন সাজো এবং শিক্ষার্থীদের মনোজ্ঞ সাংস্কৃতিক পরিবেশনার হাইলাইট ভিডিও।",
          en: "Highlight video of annual athletics, parade march-past, creative competitions, and student cultural performances.",
        },
        eventTag: {
          bn: "বার্ষিক ক্রীড়া ও সাংস্কৃতিক অনুষ্ঠান",
          en: "Annual Sports & Culture",
        },
        date: { bn: "২২ ফেব্রুয়ারি ২০২৫", en: "22 Feb 2025" },
        time: { bn: "বিকাল ০৩:০০ মি.", en: "03:00 PM" },
        duration: { bn: "০৪:৩৫ মিনিট", en: "04:35 min" },
        bg: "from-emerald-brand-950 to-indigo-900",
        icon: "play-circle",
      },
      {
        id: "gal-sports-2",
        type: "photo",
        title: {
          bn: "বার্ষিক ক্রীড়া কুচকাওয়াজ ও মশাল প্রজ্বালন",
          en: "Annual Sports Parade & Torch Lighting",
        },
        description: {
          bn: "উদ্বোধনী পর্বে শিক্ষার্থীদের সুশৃঙ্খল কুচকাওয়াজ ও জাতীয় পতাকা উত্তোলন।",
          en: "Students presenting a disciplined march-past parade during the opening ceremony.",
        },
        eventTag: { bn: "ক্রীড়া উদ্বোধন", en: "Sports Opening" },
        date: { bn: "২২ ফেব্রুয়ারি ২০২৫", en: "22 Feb 2025" },
        time: { bn: "বিকাল ০৩:২০ মি.", en: "03:20 PM" },
        bg: "from-indigo-900 to-emerald-brand-900",
        icon: "building-2",
      },
      {
        id: "gal-sports-3",
        type: "video",
        title: {
          bn: "সাংস্কৃতিক পরিবেশনা ও পুরস্কার বিতরণী",
          en: "Cultural Performances & Prize Distribution",
        },
        description: {
          bn: "সংগীত, নৃত্য ও আবৃত্তিসহ বিজয়ী শিক্ষার্থীদের হাতে ট্রফি তুলে দেওয়ার ভিডিও।",
          en: "Video showcasing student music, dance, recitation, and championship trophy presentation.",
        },
        eventTag: { bn: "সাংস্কৃতিক পর্ব", en: "Cultural Segment" },
        date: { bn: "২২ ফেব্রুয়ারি ২০২৫", en: "22 Feb 2025" },
        time: { bn: "বিকাল ০৪:৪৫ মি.", en: "04:45 PM" },
        duration: { bn: "০৩:৫০ মিনিট", en: "03:50 min" },
        bg: "from-slate-900 to-indigo-950",
        icon: "play-circle",
      },
    ],
  },
];

// 9 Download Categories with dynamic sub-items (requirement #19)
export const DOWNLOAD_CATEGORIES: DownloadCategory[] = [
  {
    id: "dl-1",
    slug: "registration-lottery",
    label: { bn: "১. নিবন্ধন/লটারী তথ্য", en: "1. Registration & Lottery Info" },
    subtitle: {
      bn: "ভর্তি নিবন্ধন ফর্ম, লটারী ফলাফল ও নির্দেশিকা",
      en: "Admission registration forms, lottery results & instructions",
    },
    icon: "download",
    items: [
      {
        id: "dl-1-a",
        title: {
          bn: "প্লে থেকে দশম শ্রেণি ভর্তি নিবন্ধন ফর্ম",
          en: "Play to Class 10 Admission Registration Form",
        },
        classOrGroup: { bn: "প্লে – ১০ম শ্রেণি", en: "Play – Class 10" },
        publishedDate: { bn: "০২ ডিসেম্বর ২০২৫", en: "02 Dec 2025" },
        meta: { bn: "PDF • 420 KB", en: "PDF • 420 KB" },
        fileType: "PDF",
        fileName: "macs-admission-registration-form.txt",
      },
      {
        id: "dl-1-b",
        title: {
          bn: "ভর্তি লটারী মেধাতালিকা ও অপেক্ষমাণ তালিকা",
          en: "Admission Lottery Merit & Waiting List",
        },
        classOrGroup: { bn: "সকল শ্রেণি", en: "All Classes" },
        publishedDate: { bn: "১৫ ডিসেম্বর ২০২৫", en: "15 Dec 2025" },
        meta: { bn: "PDF • 680 KB", en: "PDF • 680 KB" },
        fileType: "PDF",
        fileName: "macs-lottery-merit-list.txt",
      },
      {
        id: "dl-1-c",
        title: {
          bn: "ভর্তি সংক্রান্ত প্রয়োজনীয় কাগজপত্রের চেকলিস্ট",
          en: "Required Documents Checklist for Admission",
        },
        classOrGroup: { bn: "নতুন শিক্ষার্থী", en: "New Applicants" },
        publishedDate: { bn: "০১ ডিসেম্বর ২০২৫", en: "01 Dec 2025" },
        meta: { bn: "PDF • 215 KB", en: "PDF • 215 KB" },
        fileType: "PDF",
        fileName: "macs-admission-checklist.txt",
      },
    ],
  },
  {
    id: "dl-2",
    slug: "online-video-classes",
    label: { bn: "২. অনলাইন ভিডিও ক্লাস", en: "2. Online Video Classes" },
    subtitle: {
      bn: "বিষয়ভিত্তিক রেকর্ডকৃত মাল্টিমিডিয়া ভিডিও লেকচার",
      en: "Subject-wise recorded multimedia video lectures",
    },
    icon: "play-circle",
    items: [
      {
        id: "dl-2-a",
        title: {
          bn: "গণিত: বীজগাণিতিক রাশি ও সূত্রাবলি (লেকচার ০১)",
          en: "Mathematics: Algebraic Expressions & Formulas (Lecture 01)",
        },
        classOrGroup: { bn: "নবম – দশম শ্রেণি", en: "Class 9 – 10" },
        publishedDate: { bn: "২০ নভেম্বর ২০২৫", en: "20 Nov 2025" },
        meta: { bn: "ভিডিও • ২৮ মিনিট", en: "Video • 28 min" },
        fileType: "VIDEO",
        fileName: "macs-math-lecture-01.txt",
      },
      {
        id: "dl-2-b",
        title: {
          bn: "ইংরেজি গ্রামার: টেন্স ও সেন্টেন্স স্ট্রাকচার",
          en: "English Grammar: Tense & Sentence Structure",
        },
        classOrGroup: { bn: "ষষ্ঠ – অষ্টম শ্রেণি", en: "Class 6 – 8" },
        publishedDate: { bn: "১৮ নভেম্বর ২০২৫", en: "18 Nov 2025" },
        meta: { bn: "ভিডিও • ২২ মিনিট", en: "Video • 22 min" },
        fileType: "VIDEO",
        fileName: "macs-english-grammar-video.txt",
      },
      {
        id: "dl-2-c",
        title: {
          bn: "আইসিটি: নাম্বার সিস্টেম ও ডিজিটাল ডিভাইস",
          en: "ICT: Number Systems & Digital Devices",
        },
        classOrGroup: { bn: "নবম – দশম শ্রেণি", en: "Class 9 – 10" },
        publishedDate: { bn: "১০ নভেম্বর ২০২৫", en: "10 Nov 2025" },
        meta: { bn: "ভিডিও • ৩৪ মিনিট", en: "Video • 34 min" },
        fileType: "VIDEO",
        fileName: "macs-ict-digital-device.txt",
      },
    ],
  },
  {
    id: "dl-3",
    slug: "suggestions",
    label: { bn: "৩. সাজেশন", en: "3. Exam Suggestions" },
    subtitle: {
      bn: "বোর্ড ও বার্ষিক পরীক্ষার চূড়ান্ত সাজেশন শিট",
      en: "Final preparation suggestions for board & annual exams",
    },
    icon: "download",
    items: [
      {
        id: "dl-3-a",
        title: {
          bn: "এসএসসি চূড়ান্ত মডেল টেস্ট সাজেশন (বিজ্ঞান বিভাগ)",
          en: "SSC Final Model Test Suggestion (Science Group)",
        },
        classOrGroup: { bn: "দশম শ্রেণি (এসএসসি)", en: "Class 10 (SSC)" },
        publishedDate: { bn: "২৮ নভেম্বর ২০২৫", en: "28 Nov 2025" },
        meta: { bn: "PDF • 1.2 MB", en: "PDF • 1.2 MB" },
        fileType: "PDF",
        fileName: "macs-ssc-science-suggestion.txt",
      },
      {
        id: "dl-3-b",
        title: {
          bn: "বার্ষিক পরীক্ষা সংক্ষিপ্ত সাজেশন (১ম – ৫ম শ্রেণি)",
          en: "Annual Exam Concise Suggestion (Class 1 – 5)",
        },
        classOrGroup: { bn: "প্রাথমিক শাখা", en: "Primary Wing" },
        publishedDate: { bn: "২২ নভেম্বর ২০২৫", en: "22 Nov 2025" },
        meta: { bn: "PDF • 540 KB", en: "PDF • 540 KB" },
        fileType: "PDF",
        fileName: "macs-primary-suggestion.txt",
      },
    ],
  },
  {
    id: "dl-4",
    slug: "daily-lesson-plan",
    label: { bn: "৪. প্রতিদিনের পাঠ বিভাজন", en: "4. Daily Lesson Plans" },
    subtitle: {
      bn: "সাপ্তাহিক ও দৈনিক শ্রেণিভিত্তিক পাঠ পরিকল্পনা",
      en: "Weekly and daily class-wise lesson plans",
    },
    icon: "download",
    items: [
      {
        id: "dl-4-a",
        title: {
          bn: "প্রাথমিক শাখা (১ম–৫ম শ্রেণি) প্রতিদিনের পাঠ বিভাজন",
          en: "Primary Wing (Class 1–5) Daily Lesson Breakdown",
        },
        classOrGroup: { bn: "শ্রেণি ১ম – ৫ম", en: "Class 1 – 5" },
        publishedDate: { bn: "০৫ জানুয়ারি ২০২৫", en: "05 Jan 2025" },
        meta: { bn: "PDF • 490 KB", en: "PDF • 490 KB" },
        fileType: "PDF",
        fileName: "macs-primary-lesson-plan.txt",
      },
      {
        id: "dl-4-b",
        title: {
          bn: "মাধ্যমিক শাখা (৬ষ্ঠ–১০ম শ্রেণি) সাপ্তাহিক পাঠ বিভাজন",
          en: "Secondary Wing (Class 6–10) Weekly Lesson Breakdown",
        },
        classOrGroup: { bn: "শ্রেণি ৬ষ্ঠ – ১০ম", en: "Class 6 – 10" },
        publishedDate: { bn: "০৫ জানুয়ারি ২০২৫", en: "05 Jan 2025" },
        meta: { bn: "PDF • 610 KB", en: "PDF • 610 KB" },
        fileType: "PDF",
        fileName: "macs-secondary-lesson-plan.txt",
      },
    ],
  },
  {
    id: "dl-5",
    slug: "class-routine",
    label: { bn: "৫. ক্লাস রুটিন", en: "5. Class Routine" },
    subtitle: {
      bn: "প্রভাতী ও দিবা শাখার হালনাগাদ ক্লাস রুটিন",
      en: "Updated morning & day shift class schedules",
    },
    icon: "download",
    items: [
      {
        id: "dl-5-a",
        title: {
          bn: "প্রাথমিক শাখা (প্লে–৫ম শ্রেণি) নিয়মিত ক্লাস রুটিন",
          en: "Primary Wing (Play–Class 5) Regular Class Routine",
        },
        classOrGroup: { bn: "প্রভাতী শাখা", en: "Morning Shift" },
        publishedDate: { bn: "১০ জানুয়ারি ২০২৫", en: "10 Jan 2025" },
        meta: { bn: "PDF • 310 KB", en: "PDF • 310 KB" },
        fileType: "PDF",
        fileName: "macs-primary-class-routine.txt",
      },
      {
        id: "dl-5-b",
        title: {
          bn: "মাধ্যমিক শাখা (৬ষ্ঠ–১০ম শ্রেণি) ক্লাস রুটিন",
          en: "Secondary Wing (Class 6–10) Class Routine",
        },
        classOrGroup: { bn: "দিবা শাখা", en: "Day Shift" },
        publishedDate: { bn: "১০ জানুয়ারি ২০২৫", en: "10 Jan 2025" },
        meta: { bn: "PDF • 380 KB", en: "PDF • 380 KB" },
        fileType: "PDF",
        fileName: "macs-secondary-class-routine.txt",
      },
    ],
  },
  {
    id: "dl-6",
    slug: "exam-routine",
    label: { bn: "৬. পরীক্ষার রুটিন", en: "6. Exam Routine" },
    subtitle: {
      bn: "অর্ধবার্ষিক, বার্ষিক ও নির্বাচনী পরীক্ষার সময়সূচি",
      en: "Half-yearly, annual & test examination schedules",
    },
    icon: "download",
    items: [
      {
        id: "dl-6-a",
        title: {
          bn: "বার্ষিক পরীক্ষার চূড়ান্ত সময়সূচি (প্লে–১০ম শ্রেণি)",
          en: "Final Annual Examination Routine (Play–Class 10)",
        },
        classOrGroup: { bn: "প্লে – ১০ম শ্রেণি", en: "Play – Class 10" },
        publishedDate: { bn: "১৫ নভেম্বর ২০২৫", en: "15 Nov 2025" },
        meta: { bn: "PDF • 290 KB", en: "PDF • 290 KB" },
        fileType: "PDF",
        fileName: "macs-annual-exam-routine.txt",
      },
      {
        id: "dl-6-b",
        title: {
          bn: "এসএসসি প্রাক-নির্বাচনী ও নির্বাচনী পরীক্ষার রুটিন",
          en: "SSC Pre-Test & Test Examination Routine",
        },
        classOrGroup: { bn: "দশম শ্রেণি", en: "Class 10" },
        publishedDate: { bn: "০৫ অক্টোবর ২০২৫", en: "05 Oct 2025" },
        meta: { bn: "PDF • 265 KB", en: "PDF • 265 KB" },
        fileType: "PDF",
        fileName: "macs-ssc-test-routine.txt",
      },
    ],
  },
  {
    id: "dl-7",
    slug: "syllabus",
    label: { bn: "৭. সিলেবাস", en: "7. Academic Syllabus" },
    subtitle: {
      bn: "এনসিটিবি অনুমোদিত শ্রেণিভিত্তিক সম্পূর্ণ সিলেবাস",
      en: "Complete NCTB-aligned class-wise syllabus",
    },
    icon: "download",
    items: [
      {
        id: "dl-7-a",
        title: {
          bn: "প্রাথমিক স্তর (১ম–৫ম শ্রেণি) বার্ষিক সিলেবাস",
          en: "Primary Level (Class 1–5) Annual Syllabus",
        },
        classOrGroup: { bn: "শ্রেণি ১ম – ৫ম", en: "Class 1 – 5" },
        publishedDate: { bn: "০১ জানুয়ারি ২০২৫", en: "01 Jan 2025" },
        meta: { bn: "PDF • 820 KB", en: "PDF • 820 KB" },
        fileType: "PDF",
        fileName: "macs-primary-syllabus.txt",
      },
      {
        id: "dl-7-b",
        title: {
          bn: "মাধ্যমিক স্তর (৬ষ্ঠ–১০ম শ্রেণি) সম্পূর্ণ সিলেবাস",
          en: "Secondary Level (Class 6–10) Complete Syllabus",
        },
        classOrGroup: { bn: "শ্রেণি ৬ষ্ঠ – ১০ম", en: "Class 6 – 10" },
        publishedDate: { bn: "০১ জানুয়ারি ২০২৫", en: "01 Jan 2025" },
        meta: { bn: "PDF • 1.4 MB", en: "PDF • 1.4 MB" },
        fileType: "PDF",
        fileName: "macs-secondary-syllabus.txt",
      },
    ],
  },
  {
    id: "dl-8",
    slug: "holiday-list",
    label: { bn: "৮. ছুটির তালিকা", en: "8. Holiday Calendar" },
    subtitle: {
      bn: "শিক্ষা মন্ত্রণালয় ও প্রতিষ্ঠানের বার্ষিক ছুটির ক্যালেন্ডার",
      en: "Ministry of Education & institutional annual holiday calendar",
    },
    icon: "download",
    items: [
      {
        id: "dl-8-a",
        title: {
          bn: "বার্ষিক সরকারি ও একাডেমিক ছুটির পূর্ণাঙ্গ তালিকা",
          en: "Complete Annual Government & Academic Holiday List",
        },
        classOrGroup: { bn: "সকল শাখা", en: "All Wings" },
        publishedDate: { bn: "০১ জানুয়ারি ২০২৫", en: "01 Jan 2025" },
        meta: { bn: "PDF • 340 KB", en: "PDF • 340 KB" },
        fileType: "PDF",
        fileName: "macs-annual-holiday-list.txt",
      },
    ],
  },
  {
    id: "dl-9",
    slug: "previous-questions",
    label: { bn: "৯. বিগত বছরগুলোর প্রশ্ন", en: "9. Previous Year Questions" },
    subtitle: {
      bn: "বিগত বোর্ড ও বার্ষিক পরীক্ষার প্রশ্নব্যাংক আর্কাইভ",
      en: "Archive of previous board & annual exam question papers",
    },
    icon: "download",
    fullSpan: true,
    items: [
      {
        id: "dl-9-a",
        title: {
          bn: "এসএসসি বোর্ড প্রশ্নব্যাংক (২০২২ – ২০২৪, সকল বিষয়)",
          en: "SSC Board Question Bank (2022 – 2024, All Subjects)",
        },
        classOrGroup: { bn: "দশম শ্রেণি (এসএসসি)", en: "Class 10 (SSC)" },
        publishedDate: { bn: "১০ অক্টোবর ২০২৫", en: "10 Oct 2025" },
        meta: { bn: "PDF • 2.4 MB", en: "PDF • 2.4 MB" },
        fileType: "PDF",
        fileName: "macs-ssc-question-bank.txt",
      },
      {
        id: "dl-9-b",
        title: {
          bn: "প্রাথমিক ও মাধ্যমিক বার্ষিক পরীক্ষার বিগত প্রশ্নপত্র",
          en: "Primary & Secondary Previous Annual Exam Questions",
        },
        classOrGroup: { bn: "শ্রেণি ১ম – ৯ম", en: "Class 1 – 9" },
        publishedDate: { bn: "১২ অক্টোবর ২০২৫", en: "12 Oct 2025" },
        meta: { bn: "PDF • 1.8 MB", en: "PDF • 1.8 MB" },
        fileType: "PDF",
        fileName: "macs-annual-previous-questions.txt",
      },
    ],
  },
];

export const EXTERNAL_PORTAL_LINKS: ExternalPortalLink[] = [
  {
    id: "link-mmc",
    label: { bn: "এমএমসি লগইন", en: "MMC Login" },
    href: "https://mmc.e-service.gov.bd/",
  },
  {
    id: "link-dshe",
    label: { bn: "ডিএসএইচই", en: "DSHE" },
    href: "https://dshe.gov.bd/",
  },
  {
    id: "link-nctb",
    label: { bn: "এনসিটিবি", en: "NCTB" },
    href: "https://nctb.gov.bd/",
  },
  {
    id: "link-teachers",
    label: { bn: "শিক্ষক বাতায়ন", en: "Teachers Portal" },
    href: "https://teachers.gov.bd/",
  },
  {
    id: "link-banbeis",
    label: { bn: "ব্যানবেইস", en: "BANBEIS" },
    href: "https://banbeis.gov.bd/",
  },
  {
    id: "link-rajshahi",
    label: { bn: "রাজশাহী এডুকেশন বোর্ড", en: "Rajshahi Education Board" },
    href: "https://rajshahieducationboard.gov.bd/",
  },
  {
    id: "link-moedu",
    label: { bn: "মিনিস্ট্রি অফ এডুকেশন", en: "Ministry of Education" },
    href: "https://moedu.gov.bd/",
  },
  {
    id: "link-dhaka",
    label: { bn: "ঢাকা এডুকেশন বোর্ড", en: "Dhaka Education Board" },
    href: "https://dhakaeducationboard.gov.bd/",
  },
  {
    id: "link-bmeb",
    label: { bn: "মাদ্রাসা এডুকেশন বোর্ড", en: "Madrasah Education Board" },
    href: "https://bmeb.gov.bd/",
  },
  {
    id: "link-nu",
    label: { bn: "ন্যাশনাল ইউনিভার্সিটি", en: "National University" },
    href: "https://www.nu.ac.bd/",
  },
  {
    id: "link-nu-notice",
    label: { bn: "এনইউ নোটিশ", en: "NU Notice" },
    href: "https://www.nu.ac.bd/recent-news-notice.php",
  },
  {
    id: "link-nu-result",
    label: { bn: "এনইউ রেজাল্ট", en: "NU Result" },
    href: "http://results.nu.ac.bd/",
  },
];
