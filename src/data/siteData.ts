import type {
  AboutFeature,
  ApprovalCodeCard,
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
  PrincipalRecord,
  PresidentRecord,
  ResultCategoryKey,
  SscStatRow,
  StaffMember,
  StudentResult,
  TickerItem,
} from "@/types";

export function tText(text: LocalizedText, lang: Language): string {
  return text[lang];
}

export const SITE_INFO = {
  name: {
    bn: "ম্যাকস স্কুল এন্ড কলেজ",
    en: "MACS School And College",
  },
  shortName: {
    bn: "ম্যাকস স্কুল এন্ড কলেজ",
    en: "MACS School & College",
  },
  establishedBadge: {
    bn: "ইএসটি. ২০০৭",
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
  email: "macsinfo17@gmail.com",
  emailHref: "mailto:macsinfo17@gmail.com",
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
    gallery: { bn: "দৃশ্যাবলী", en: "Gallery" },
    results: { bn: "ফলাফল", en: "Results" },
    links: { bn: "লিংক সমূহ", en: "Links" },
    notices: { bn: "নোটিশ", en: "Notices" },
    login: { bn: "লগইন", en: "Login" },
    portalLogin: { bn: "পোর্টাল লগইন", en: "Portal Login" },
    download: { bn: "ডাউনলোড", en: "Download" },
    mobileApp: { bn: "মোবাইল অ্যাপ", en: "Mobile App" },
    menu: { bn: "মেনু", en: "Menu" },
    onlineForm: { bn: "অনলাইন ফর্মফিলাপ", en: "Online Form Fill-up" },
    formDownload: { bn: "ফর্ম ডাউনলোড", en: "Download Form" },
    admissionGoingOn: { bn: "এডমিশন গোয়িং অন", en: "Admission Going On" },
    latestUpdate: { bn: "সর্বশেষ আপডেট", en: "Latest Updates" },
  },
  hero: {
    pillPrefix: {
      bn: "জালালপুর, পাবনা সদর • ইনস্টিটিউট কোড:",
      en: "Jalalpur, Pabna Sadar • Institute Code:",
    },
    titleStart: {
      bn: "মানসম্মত শিক্ষা, নৈতিক মূল্যবোধ ও ",
      en: "Quality Education, Moral Values & ",
    },
    titleHighlight: {
      bn: "আধুনিক প্রযুক্তির",
      en: "Modern Technology",
    },
    titleEnd: {
      bn: " সমন্বয়ে গড়া প্রিয় বিদ্যাপীঠ",
      en: " in One Trusted Institution",
    },
    description: {
      bn: "শিক্ষার্থীদের মেধা বিকাশ, শৃঙ্খলাবোধ এবং সৃজনশীল নেতৃত্ব গঠনে পাবনা সদরের একটি বিশ্বস্ত ও আধুনিক শিক্ষাপ্রতিষ্ঠান।",
      en: "is a trusted and modern educational institution in Pabna Sadar dedicated to nurturing talent, discipline, and creative leadership.",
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
    othersTab: { bn: "আদার্স", en: "Others" },
  },
  resultSearch: {
    badge: { bn: "রিয়েল-টাইম রেজাল্ট পোর্টাল", en: "Real-Time Result Portal" },
    heading: { bn: "ডায়নামিক ফলাফল অনুসন্ধান", en: "Dynamic Result Search" },
    classLabel: { bn: "শ্রেণি নির্বাচন করুন", en: "Select Class" },
    classSearchPlaceholder: { bn: "শ্রেণি খুঁজুন...", en: "Search class..." },
    yearLabel: { bn: "শিক্ষাবর্ষ / সাল", en: "Academic Year" },
    rollLabel: {
      bn: "রোল নম্বর (ডেমো: 101 বা 102)",
      en: "Roll Number (Demo: 101 or 102)",
    },
    rollPlaceholder: { bn: "রোল লিখুন (101)", en: "Enter Roll (101)" },
    submitBtn: { bn: "ফলাফল দেখুন", en: "View Result" },
  },
  ssc: {
    badge: { bn: "বোর্ড পরীক্ষার পরিসংখ্যান", en: "Board Exam Statistics" },
    heading: {
      bn: "আমাদের সফলতার ইতিহাস (এসএসসি)",
      en: "Our History of Success (SSC)",
    },
    actionBtn: { bn: "ব্যক্তিগত মার্কশিট দেখুন", en: "View Personal Marksheet" },
  },
  records: {
    heading: { bn: "প্রতিষ্ঠানের তথ্যাবলি", en: "Institutional Information" },
    tabPrincipals: {
      bn: "প্রধান শিক্ষকবৃন্দের তালিকা",
      en: "List of Principals",
    },
    tabPresidents: { bn: "সভাপতিবৃন্দের তালিকা", en: "List of Presidents" },
    tabStaff: {
      bn: "শিক্ষক-কর্মচারী সংক্রান্ত তথ্য",
      en: "Teachers & Staff Directory",
    },
    tabCodes: { bn: "অনুমোদন সংক্রান্ত তথ্য", en: "Approval & Codes" },
    totalTeachers: { bn: "মোট শিক্ষক", en: "Total Teachers" },
    totalStaff: { bn: "মোট কর্মচারী", en: "Total Staff" },
    totalWorkforce: { bn: "সর্বমোট জনবল", en: "Total Workforce" },
    filterAll: { bn: "সকল জনবল", en: "All Members" },
    filterTeachers: { bn: "শিক্ষকমণ্ডলী", en: "Teachers" },
    filterStaff: { bn: "কর্মচারীবৃন্দ", en: "Office & Support Staff" },
    personUnit: { bn: "জন", en: "Members" },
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
      bn: "এডমিশন গোয়িং অন — নতুন শিক্ষাবর্ষে অনলাইন ভর্তি আবেদন চলছে",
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
    value: { bn: "১,২০০+ শিক্ষার্থী", en: "1,200+ Students" },
    label: { bn: "প্লে থেকে দ্বাদশ শ্রেণি পর্যন্ত", en: "Play to Class XII" },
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
    id: "slide-auditorium",
    badge: { bn: "ম্যাকস ক্যাম্পাস ও অডিটোরিয়াম", en: "MACS Campus & Auditorium" },
    title: {
      bn: "ম্যাকস অডিটোরিয়াম ও ক্যাম্পাস",
      en: "MACS Auditorium & Campus",
    },
    subtitle: {
      bn: "জালালপুর, পাবনা সদরে সুশৃঙ্খল প্রাত্যহিক সমাবেশ ও আধুনিক একাডেমিক পরিবেশ।",
      en: "Disciplined daily assemblies and a modern learning environment in Jalalpur, Pabna Sadar.",
    },
    gradient: "from-emerald-brand-900 via-emerald-brand-800 to-teal-900",
    accent: { bn: "ম্যাকস অডিটোরিয়াম", en: "MACS Auditorium" },
  },
  {
    id: "slide-olympiad",
    badge: { bn: "বিজ্ঞান ও উদ্ভাবন", en: "Science & Innovation" },
    title: {
      bn: "৪১ সায়েন্স অলিম্পিয়াড প্রাইজ গিভিং সেরিমনি",
      en: "41 Science Olympiad Prize Giving Ceremony",
    },
    subtitle: {
      bn: "৪১তম বিজ্ঞান অলিম্পিয়াডে বিজয়ী শিক্ষার্থীদের পুরস্কার বিতরণ ও সংবর্ধনা।",
      en: "Awarding and honoring winners of the 41st Science Olympiad.",
    },
    gradient: "from-slate-900 via-emerald-brand-900 to-cyan-900",
    accent: { bn: "সায়েন্স অলিম্পিয়াড", en: "Science Olympiad" },
  },
  {
    id: "slide-ceremony",
    badge: { bn: "বর্ষপূর্তি উদযাপন", en: "Anniversary Celebration" },
    title: { bn: "১৯তম ইয়ার সেরিমনি", en: "19th Year Ceremony" },
    subtitle: {
      bn: "ম্যাকস স্কুল এন্ড কলেজের ১৯তম বর্ষপূর্তি উপলক্ষে আলোচনা সভা ও সাংস্কৃতিক অনুষ্ঠান।",
      en: "Discussion seminar, alumni reunion, and cultural showcase marking 19 glorious years.",
    },
    gradient: "from-emerald-brand-950 via-emerald-brand-800 to-amber-brand-900",
    accent: { bn: "১৯তম ইয়ার সেরিমনি", en: "19th Year Ceremony" },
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
    title: {
      bn: "নতুন শিক্ষাবর্ষে ভর্তি ও অনলাইন ফর্মফিলাপ সংক্রান্ত জরুরি বিজ্ঞপ্তি",
      en: "Urgent Notice Regarding New Session Admission & Online Form Fill-up",
    },
    category: "important",
    catLabel: { bn: "ইম্পর্ট্যান্ট", en: "Important" },
    date: { bn: "০২ ডিসেম্বর ২০২৫", en: "02 Dec 2025" },
    summary: {
      bn: 'ম্যাকস স্কুল এন্ড কলেজে নতুন শিক্ষাবর্ষে ভর্তি কার্যক্রম শুরু হয়েছে। আগ্রহী অভিভাবকগণ ওয়েবসাইটের "অনলাইন ফর্মফিলাপ" বাটন থেকে আবেদন সম্পন্ন করতে পারবেন।',
      en: 'Admission for the new academic session has commenced at MACS School & College. Guardians may complete applications using the "Online Form Fill-up" button.',
    },
  },
  {
    id: 2,
    title: {
      bn: "বার্ষিক পরীক্ষার ফলাফল প্রকাশ ও মার্কশিট বিতরণ সংক্রান্ত নোটিশ",
      en: "Annual Examination Result Publication & Marksheet Distribution Notice",
    },
    category: "exam",
    catLabel: { bn: "এক্সাম", en: "Exam" },
    date: { bn: "০১ ডিসেম্বর ২০২৫", en: "01 Dec 2025" },
    summary: {
      bn: "প্রতিষ্ঠানের বার্ষিক পরীক্ষার ফলাফল প্রকাশিত হয়েছে। শিক্ষার্থীরা রোল নম্বর দিয়ে অনলাইন থেকে একাডেমিক ট্রান্সক্রিপ্ট সংগ্রহ করতে পারবে।",
      en: "Annual examination results are now published. Students can search and print their academic transcript online using their roll number.",
    },
  },
  {
    id: 3,
    title: {
      bn: "শীতকালীন অবকাশ ও জাতীয় দিবস উপলক্ষে শ্রেণি কার্যক্রম বন্ধ প্রসঙ্গে",
      en: "Class Suspension Notice for Winter Vacation & National Observance",
    },
    category: "holiday",
    catLabel: { bn: "হলিডে", en: "Holiday" },
    date: { bn: "২৫ নভেম্বর ২০২৫", en: "25 Nov 2025" },
    summary: {
      bn: "শিক্ষা মন্ত্রণালয়ের ছুটির তালিকা অনুযায়ী নির্ধারিত তারিখে বিদ্যালয়ের নিয়মিত শ্রেণি কার্যক্রম বন্ধ থাকবে।",
      en: "Regular classes will remain closed on the scheduled dates as per the Ministry of Education holiday calendar.",
    },
  },
  {
    id: 4,
    title: {
      bn: "১৯তম ইয়ার সেরিমনি ও মেরিট স্টুডেন্ট অ্যাওয়ার্ড সেরিমনিতে উপস্থিতি প্রসঙ্গে",
      en: "Attendance Notice for 19th Year Ceremony & Merit Student Award Ceremony",
    },
    category: "others",
    catLabel: { bn: "আদার্স", en: "Others" },
    date: { bn: "১৪ আগস্ট ২০২৫", en: "14 Aug 2025" },
    summary: {
      bn: "প্রতিষ্ঠানের ১৯তম বর্ষপূর্তি ও কৃতি শিক্ষার্থী সংবর্ধনা অনুষ্ঠানে সকল শিক্ষার্থীকে নির্ধারিত ইউনিফর্মে উপস্থিত থাকার জন্য নির্দেশ প্রদান করা হলো।",
      en: "All students are instructed to attend the 19th Year Ceremony and Merit Student Award Ceremony in full institutional uniform.",
    },
  },
];

export const RESULT_CATEGORY_ITEMS: Array<{
  key: ResultCategoryKey;
  label: LocalizedText;
}> = [
  { key: "board", label: { bn: "বোর্ড পরীক্ষা", en: "Board Exam" } },
  { key: "admission", label: { bn: "ভর্তি পরীক্ষা", en: "Admission Exam" } },
  {
    key: "institute",
    label: { bn: "প্রতিষ্ঠানের পরীক্ষা", en: "Institute Exam" },
  },
  { key: "online", label: { bn: "অনলাইন পরীক্ষা", en: "Online Exam" } },
];

// 6 options -> automatically enables search filter inside SearchableSelect (> 5 rule)
export const RESULT_CLASSES: Array<{ value: string; label: LocalizedText }> = [
  {
    value: "class-10",
    label: { bn: "দশম শ্রেণি (এসএসসি)", en: "Class 10 (SSC)" },
  },
  { value: "class-9", label: { bn: "নবম শ্রেণি", en: "Class 9" } },
  { value: "class-8", label: { bn: "অষ্টম শ্রেণি", en: "Class 8" } },
  { value: "class-7", label: { bn: "সপ্তম শ্রেণি", en: "Class 7" } },
  { value: "class-6", label: { bn: "ষষ্ঠ শ্রেণি", en: "Class 6" } },
  { value: "class-11", label: { bn: "একাদশ শ্রেণি", en: "Class 11" } },
];

// 3 options -> clean dropdown without search bar (<= 5 rule)
export const RESULT_YEARS: Array<{ value: string; label: LocalizedText }> = [
  { value: "2025", label: { bn: "২০২৫", en: "2025" } },
  { value: "2024", label: { bn: "২০২৪", en: "2024" } },
  { value: "2023", label: { bn: "২০২৩", en: "2023" } },
];

// Class 1 to Class 5 for Online Admission (requirement #14)
export const ADMISSION_CLASSES: Array<{ value: string; label: LocalizedText }> =
  [
    { value: "class-1", label: { bn: "প্রথম শ্রেণি (১ম)", en: "Class 1" } },
    { value: "class-2", label: { bn: "দ্বিতীয় শ্রেণি (২য়)", en: "Class 2" } },
    { value: "class-3", label: { bn: "তৃতীয় শ্রেণি (৩য়)", en: "Class 3" } },
    { value: "class-4", label: { bn: "চতুর্থ শ্রেণি (৪র্থ)", en: "Class 4" } },
    { value: "class-5", label: { bn: "পঞ্চম শ্রেণি (৫ম)", en: "Class 5" } },
  ];

export const PORTAL_LOGINS: Array<{ value: string; label: LocalizedText }> = [
  {
    value: "admin",
    label: { bn: "অ্যাডমিন ড্যাশবোর্ড", en: "Admin Dashboard" },
  },
  { value: "teacher", label: { bn: "টিচার পোর্টাল", en: "Teacher Portal" } },
  { value: "student", label: { bn: "স্টুডেন্ট পোর্টাল", en: "Student Portal" } },
];

export const RESULTS_DB: Record<string, StudentResult> = {
  "101": {
    name: { bn: "তানভীর আহমেদ", en: "Tanvir Ahmed" },
    roll: "101",
    gpa: "5.00",
    grade: "A+",
    status: { bn: "পাসড", en: "PASSED" },
    subjects: [
      {
        code: "101",
        name: { bn: "বাংলা", en: "Bangla" },
        marks: 92,
        grade: "A+",
        gp: "5.00",
      },
      {
        code: "107",
        name: { bn: "ইংরেজি", en: "English" },
        marks: 88,
        grade: "A+",
        gp: "5.00",
      },
      {
        code: "109",
        name: { bn: "গণিত", en: "Mathematics" },
        marks: 96,
        grade: "A+",
        gp: "5.00",
      },
      {
        code: "136",
        name: { bn: "পদার্থবিজ্ঞান", en: "Physics" },
        marks: 91,
        grade: "A+",
        gp: "5.00",
      },
      {
        code: "137",
        name: { bn: "রসায়ন", en: "Chemistry" },
        marks: 89,
        grade: "A+",
        gp: "5.00",
      },
      {
        code: "154",
        name: { bn: "তথ্য ও যোগাযোগ প্রযুক্তি (আইসিটি)", en: "ICT" },
        marks: 95,
        grade: "A+",
        gp: "5.00",
      },
    ],
  },
  "102": {
    name: { bn: "নুসরাত জাহান মীম", en: "Nusrat Jahan Mim" },
    roll: "102",
    gpa: "4.88",
    grade: "A",
    status: { bn: "পাসড", en: "PASSED" },
    subjects: [
      {
        code: "101",
        name: { bn: "বাংলা", en: "Bangla" },
        marks: 85,
        grade: "A+",
        gp: "5.00",
      },
      {
        code: "107",
        name: { bn: "ইংরেজি", en: "English" },
        marks: 78,
        grade: "A",
        gp: "4.00",
      },
      {
        code: "109",
        name: { bn: "গণিত", en: "Mathematics" },
        marks: 88,
        grade: "A+",
        gp: "5.00",
      },
      {
        code: "136",
        name: { bn: "পদার্থবিজ্ঞান", en: "Physics" },
        marks: 83,
        grade: "A+",
        gp: "5.00",
      },
      {
        code: "137",
        name: { bn: "রসায়ন", en: "Chemistry" },
        marks: 84,
        grade: "A+",
        gp: "5.00",
      },
      {
        code: "154",
        name: { bn: "তথ্য ও যোগাযোগ প্রযুক্তি (আইসিটি)", en: "ICT" },
        marks: 92,
        grade: "A+",
        gp: "5.00",
      },
    ],
  },
};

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

// All 3 Leadership Tabs with complete Profile Box & Name (requirement #17)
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
      bn: "“শ্রদ্ধেয় শিক্ষকবৃন্দ, প্রিয় শিক্ষার্থীবৃন্দ, সম্মানিত অভিভাবক ও সুধীজন—ম্যাকস স্কুল এন্ড কলেজে আপনাদের সবাইকে আন্তরিক স্বাগতম। ২০০৭ সালে প্রতিষ্ঠার পর থেকে আমরা এমন একটি শিক্ষাবান্ধব পরিবেশ গড়ে তুলতে কাজ করছি যেখানে প্রতিটি শিক্ষার্থী জ্ঞান, চরিত্র ও মেধার পূর্ণ বিকাশ ঘটাতে পারে।”",
      en: "“Dear respected teachers, beloved students, honorable guardians, and distinguished guests—it gives me immense pleasure to welcome you all to MACS School & College. Since our inception in 2007, we have been dedicated to fostering an environment where curiosity thrives, character is built, and every learner achieves their highest potential.”",
    },
    signature: {
      bn: "— নুরুল ইসলাম (এমবিএ), প্রিন্সিপাল, ম্যাকস স্কুল এন্ড কলেজ, জালালপুর, পাবনা সদর, পাবনা।",
      en: "— Nurul Islam (MBA), Principal, MACS School & College, Jalalpur, Pabna Sadar, Pabna.",
    },
    cardGradient: "from-emerald-brand-900 to-emerald-brand-700",
    avatarAccent: "#065F46",
  },
  {
    key: "president",
    tabLabel: { bn: "সভাপতির বাণী", en: "President's Message" },
    badge: { bn: "চেয়ারম্যান", en: "Chairman" },
    name: { bn: "মোঃ আব্দুর রহমান", en: "Md. Abdur Rahman" },
    qualification: {
      bn: "সভাপতি, পরিচালনা পর্ষদ (২০০৭ থেকে)",
      en: "Chairman, Governing Body (Since 2007)",
    },
    tenure: { bn: "২০০৭ - বর্তমান", en: "2007 - Present" },
    institution: {
      bn: "ম্যাকস স্কুল এন্ড কলেজ",
      en: "MACS School & College",
    },
    heading: {
      bn: "সভাপতির বাণী — পরিচালনা পর্ষদ",
      en: "Message from the Governing Body President",
    },
    quote: {
      bn: "“শিক্ষাই জাতির মেরুদণ্ড। জালালপুর ও পাবনা সদরের শিক্ষার্থীদের আধুনিক ও যুগোপযোগী শিক্ষায় শিক্ষিত করার মহান ব্রত নিয়ে ২০০৭ সালে ম্যাকস স্কুল এন্ড কলেজ প্রতিষ্ঠিত হয়েছে। পরিচালনা পর্ষদ, শিক্ষক ও অভিভাবকদের সম্মিলিত প্রচেষ্টায় প্রতিষ্ঠানটি উত্তরোত্তর সাফল্যের শিখরে এগিয়ে যাচ্ছে।”",
      en: "“Education is the backbone of a nation. MACS School & College was founded in 2007 with the noble vision of delivering modern, value-driven education to students in Jalalpur and Pabna Sadar. Through the joint dedication of our governing body, teachers, and guardians, we continue rising toward excellence.”",
    },
    signature: {
      bn: "— মোঃ আব্দুর রহমান, সভাপতি, পরিচালনা পর্ষদ, ম্যাকস স্কুল এন্ড কলেজ, জালালপুর, পাবনা।",
      en: "— Md. Abdur Rahman, Chairman, Governing Body, MACS School & College, Jalalpur, Pabna.",
    },
    cardGradient: "from-emerald-brand-950 via-emerald-brand-800 to-teal-800",
    avatarAccent: "#047857",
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
      bn: "“আধুনিক তথ্যপ্রযুক্তির সর্বোচ্চ ব্যবহার নিশ্চিত করতে আমাদের প্রতিষ্ঠানে মাল্টিমিডিয়া ক্লাসরুম (এমএমসি), অনলাইন ভর্তি আবেদন, রিয়েল-টাইম ফলাফল প্রকাশ এবং মোবাইল অ্যাপের মাধ্যমে অভিভাবকদের সাথে সার্বক্ষণিক যোগাযোগ ব্যবস্থা চালু করা হয়েছে।”",
      en: "“To maximize modern educational technology, our institution operates Multimedia Classrooms (MMC), online admission applications, real-time result publication, and instant guardian communication through our official mobile app.”",
    },
    signature: {
      bn: "— মোঃ মাহমুদুল হাসান, আইসিটি কো-অর্ডিনেটর, ম্যাকস স্কুল এন্ড কলেজ, জালালপুর, পাবনা।",
      en: "— Md. Mahmudul Hasan, ICT Coordinator, MACS School & College, Jalalpur, Pabna.",
    },
    cardGradient: "from-slate-900 via-emerald-brand-900 to-emerald-brand-800",
    avatarAccent: "#033629",
  },
];

export const PRINCIPALS_DATA: PrincipalRecord[] = [
  {
    serial: "1",
    name: { bn: "নুরুল ইসলাম", en: "Nurul Islam" },
    qualification: { bn: "এমবিএ", en: "MBA" },
    designation: { bn: "প্রিন্সিপাল", en: "Principal" },
    tenure: { bn: "০১/১২/২০০৭ - বর্তমান", en: "01/12/2007 - Present" },
    status: { bn: "কর্মরত", en: "Active" },
  },
];

export const PRESIDENTS_DATA: PresidentRecord[] = [
  {
    serial: "1",
    name: {
      bn: "মোঃ আব্দুর রহমান (সভাপতি, পরিচালনা পর্ষদ)",
      en: "Md. Abdur Rahman (Chairman, Governing Body)",
    },
    tenure: { bn: "২০০৭ - বর্তমান", en: "2007 - Present" },
    status: { bn: "দায়িত্বরত", en: "Serving" },
  },
];

// Detailed Teachers & Staff Directory Table (requirement #8)
export const STAFF_MEMBERS_DATA: StaffMember[] = [
  {
    id: "st-1",
    serial: "০১",
    name: { bn: "নুরুল ইসলাম", en: "Nurul Islam" },
    qualification: { bn: "এমবিএ", en: "MBA" },
    roleType: "teacher",
    designation: { bn: "প্রিন্সিপাল", en: "Principal" },
    departmentOrClass: { bn: "সকল শ্রেণি (প্রশাসনিক ও একাডেমিক)", en: "All Classes (Admin & Academic)" },
    subjectOrDuty: { bn: "প্রতিষ্ঠান প্রধান ও একাডেমিক তত্ত্বাবধান", en: "Head of Institution & Supervision" },
    joined: { bn: "০১/১২/২০০৭", en: "01/12/2007" },
    status: { bn: "কর্মরত", en: "Active" },
  },
  {
    id: "st-2",
    serial: "০২",
    name: { bn: "মোঃ রফিকুল ইসলাম", en: "Md. Rafiqul Islam" },
    qualification: { bn: "এমএসসি (গণিত)", en: "M.Sc (Mathematics)" },
    roleType: "teacher",
    designation: { bn: "সিনিয়র শিক্ষক", en: "Senior Teacher" },
    departmentOrClass: { bn: "শ্রেণি ৮ম – ১০ম (বিজ্ঞান)", en: "Class 8 – 10 (Science)" },
    subjectOrDuty: { bn: "উচ্চতর গণিত ও সাধারণ গণিত", en: "Higher & General Mathematics" },
    joined: { bn: "১৫/০১/২০১০", en: "15/01/2010" },
    status: { bn: "কর্মরত", en: "Active" },
  },
  {
    id: "st-3",
    serial: "০৩",
    name: { bn: "ফারহানা ইয়াসমিন", en: "Farhana Yasmin" },
    qualification: { bn: "এমএ (ইংরেজি)", en: "M.A (English)" },
    roleType: "teacher",
    designation: { bn: "সিনিয়র শিক্ষক", en: "Senior Teacher" },
    departmentOrClass: { bn: "শ্রেণি ৬ষ্ঠ – ১০ম", en: "Class 6 – 10" },
    subjectOrDuty: { bn: "ইংরেজি প্রথম ও দ্বিতীয় পত্র", en: "English 1st & 2nd Paper" },
    joined: { bn: "০১/০৩/২০১২", en: "01/03/2012" },
    status: { bn: "কর্মরত", en: "Active" },
  },
  {
    id: "st-4",
    serial: "০৪",
    name: { bn: "মোঃ কামরুল হাসান", en: "Md. Kamrul Hasan" },
    qualification: { bn: "এমএসসি (পদার্থবিজ্ঞান)", en: "M.Sc (Physics)" },
    roleType: "teacher",
    designation: { bn: "সহকারী শিক্ষক", en: "Assistant Teacher" },
    departmentOrClass: { bn: "শ্রেণি ৯ম – ১২শ (বিজ্ঞান)", en: "Class 9 – 12 (Science)" },
    subjectOrDuty: { bn: "পদার্থবিজ্ঞান ও বিজ্ঞান ল্যাব", en: "Physics & Science Lab" },
    joined: { bn: "১০/০৭/২০১৫", en: "10/07/2015" },
    status: { bn: "কর্মরত", en: "Active" },
  },
  {
    id: "st-5",
    serial: "০৫",
    name: { bn: "তাসলিমা খাতুন", en: "Taslima Khatun" },
    qualification: { bn: "এমএ (বাংলা)", en: "M.A (Bangla)" },
    roleType: "teacher",
    designation: { bn: "সহকারী শিক্ষক", en: "Assistant Teacher" },
    departmentOrClass: { bn: "শ্রেণি ১ম – ৫ম (প্রাথমিক শাখা)", en: "Class 1 – 5 (Primary Wing)" },
    subjectOrDuty: { bn: "বাংলা, নৈতিক শিক্ষা ও শ্রেণি শিক্ষক", en: "Bangla, Ethics & Class Teacher" },
    joined: { bn: "০৫/০২/২০১৬", en: "05/02/2016" },
    status: { bn: "কর্মরত", en: "Active" },
  },
  {
    id: "st-6",
    serial: "০৬",
    name: { bn: "মোঃ মাহমুদুল হাসান", en: "Md. Mahmudul Hasan" },
    qualification: { bn: "বিএসসি ইন সিএসই", en: "B.Sc in CSE" },
    roleType: "teacher",
    designation: { bn: "আইসিটি শিক্ষক ও কো-অর্ডিনেটর", en: "ICT Teacher & Coordinator" },
    departmentOrClass: { bn: "শ্রেণি ৬ষ্ঠ – ১২শ ও আইসিটি ল্যাব", en: "Class 6 – 12 & ICT Lab" },
    subjectOrDuty: { bn: "তথ্য ও যোগাযোগ প্রযুক্তি (আইসিটি)", en: "ICT & Digital Campus Cell" },
    joined: { bn: "০১/০৬/২০১৮", en: "01/06/2018" },
    status: { bn: "কর্মরত", en: "Active" },
  },
  {
    id: "st-7",
    serial: "০৭",
    name: { bn: "নাজমুল হক", en: "Nazmul Haque" },
    qualification: { bn: "এমবিএস (হিসাববিজ্ঞান)", en: "MBS (Accounting)" },
    roleType: "staff",
    designation: { bn: "হিসাবরক্ষক ও অফিস সহকারী", en: "Accountant & Office Assistant" },
    departmentOrClass: { bn: "প্রশাসনিক ও হিসাব শাখা", en: "Accounts & Administration Office" },
    subjectOrDuty: { bn: "শিক্ষার্থী বেতন, ভর্তি ফর্ম ও হিসাব সংরক্ষণ", en: "Tuition Fees, Admission & Accounts" },
    joined: { bn: "১২/০৪/২০১৩", en: "12/04/2013" },
    status: { bn: "কর্মরত", en: "Active" },
  },
  {
    id: "st-8",
    serial: "০৮",
    name: { bn: "মোঃ সোহেল রানা", en: "Md. Sohel Rana" },
    qualification: { bn: "ডিপ্লোমা ইন কম্পিউটার", en: "Diploma in Computer" },
    roleType: "staff",
    designation: { bn: "ল্যাব সহায়ক (আইসিটি ও বিজ্ঞান)", en: "Lab Assistant (ICT & Science)" },
    departmentOrClass: { bn: "কম্পিউটার ও বিজ্ঞান ল্যাব ভবন", en: "Computer & Science Lab Block" },
    subjectOrDuty: { bn: "মাল্টিমিডিয়া প্রজেক্টর ও ল্যাব রক্ষণাবেক্ষণ", en: "Multimedia & Lab Maintenance" },
    joined: { bn: "২০/০৮/২০১৯", en: "20/08/2019" },
    status: { bn: "কর্মরত", en: "Active" },
  },
  {
    id: "st-9",
    serial: "০৯",
    name: { bn: "মোঃ আজিজুল হাকিম", en: "Md. Azizul Hakim" },
    qualification: { bn: "এইচএসসি", en: "HSC" },
    roleType: "staff",
    designation: { bn: "অফিস সহায়ক ও ক্যাম্পাস তত্ত্বাবধায়ক", en: "Office Support & Campus Caretaker" },
    departmentOrClass: { bn: "মূল ভবন ও নিরাপত্তা গেট", en: "Main Building & Security Gate" },
    subjectOrDuty: { bn: "ক্যাম্পাস নিরাপত্তা, শৃঙ্খলা ও দাপ্তরিক সহায়তা", en: "Campus Security & Office Support" },
    joined: { bn: "০১/০১/২০১১", en: "01/01/2011" },
    status: { bn: "কর্মরত", en: "Active" },
  },
];

export const APPROVAL_CODE_CARDS: ApprovalCodeCard[] = [
  {
    id: "code-inst",
    label: { bn: "ইনস্টিটিউট কোড", en: "Institute Code" },
    value: { bn: "T374I1S1000", en: "T374I1S1000" },
    highlighted: true,
  },
  {
    id: "code-est",
    label: { bn: "স্থাপিত", en: "Established" },
    value: { bn: "২০০৭ (2007)", en: "2007" },
  },
  {
    id: "code-eiin",
    label: { bn: "ইআইআইএন নং", en: "EIIN No" },
    value: { bn: "বোর্ড অনুমোদিত", en: "Board Approved" },
  },
  {
    id: "code-board",
    label: { bn: "স্কুল ও কলেজ কোড", en: "Education Board" },
    value: { bn: "রাজশাহী শিক্ষা বোর্ড", en: "Rajshahi Education Board" },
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
          bn: "প্রাথমিক শাখা (১ম–৫ম শ্রেণি) ভর্তি নিবন্ধন ফর্ম",
          en: "Primary Wing (Class 1–5) Admission Registration Form",
        },
        classOrGroup: { bn: "শ্রেণি ১ম – ৫ম", en: "Class 1 – 5" },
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
        classOrGroup: { bn: "একাদশ – দ্বাদশ শ্রেণি", en: "Class 11 – 12" },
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
          bn: "প্রাথমিক শাখা (১ম–৫ম শ্রেণি) নিয়মিত ক্লাস রুটিন",
          en: "Primary Wing (Class 1–5) Regular Class Routine",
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
          bn: "মাধ্যমিক ও কলেজ শাখা (৬ষ্ঠ–১২শ) ক্লাস রুটিন",
          en: "Secondary & College (Class 6–12) Class Routine",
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
          bn: "বার্ষিক পরীক্ষার চূড়ান্ত সময়সূচি (১ম–৯ম শ্রেণি)",
          en: "Final Annual Examination Routine (Class 1–9)",
        },
        classOrGroup: { bn: "শ্রেণি ১ম – ৯ম", en: "Class 1 – 9" },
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

export const MOBILE_APP_INFO = {
  title: {
    bn: "ম্যাকস অফিশিয়াল মোবাইল অ্যাপ",
    en: "MACS Official Mobile App",
  },
  description: {
    bn: "অভিভাবক ও শিক্ষার্থীদের জন্য ম্যাকস স্কুল এন্ড কলেজের অ্যান্ড্রয়েড মোবাইল অ্যাপ রয়েছে। অ্যাপের মাধ্যমে প্রতিদিনের অ্যাটেনডেন্স, পরীক্ষার ফলাফল, নোটিশ ও বেতন সংক্রান্ত তথ্য তাৎক্ষণিক জানা যায়।",
    en: "MACS School & College provides an official Android mobile app for guardians and students to track daily attendance, exam results, notices, and tuition fee updates instantly.",
  },
} as const;
