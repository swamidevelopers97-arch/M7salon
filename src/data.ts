/**
/** M7 Salon & Academy site content. */

export const BUSINESS = {
  name: "M7 Salon & Academy",
  nameDevanagari: "एम7 सैलून & एकेडमी",
  category: "Salon & Academy",
  tagline: "Your Beauty. Our Passion. Our Signature.",
  intro: "A new address for style, beauty & confidence.",
  founders: "By Mangesh Wagh & Prasad Gayke",
  rating: 5,
  reviewCount: 34,
  phoneDisplay: "+91 78877 77409",
  phoneHref: "tel:+917887777409",
  whatsapp:
    "https://wa.me/917887777409?text=Hello%20M7%20Salon%20%26%20Academy%2C%20I%20would%20like%20to%20book%20an%20appointment.",
  instagramHandle: "mongz_d_hair",
  instagram: "https://www.instagram.com/mongz_d_hair/",
  reel: "https://www.instagram.com/reel/DgbtbEgyLZ4/",
  addressLines: [
    "Shop No. 07, 08, Ground Floor,",
    "Bombay Heights Building,",
    "In Front of Renuka Mata Mandir,",
    "Kaman Beed Bypass Road,",
    "Chhatrapati Sambhajinagar, Maharashtra – 431009",
  ],
  plusCode: "V82Q+56 Chhatrapati Sambhajinagar, Maharashtra",
  mapsEmbed:
    "https://www.google.com/maps?q=Shop%20No%2007%2008%20Bombay%20Heights%20Building%20Kaman%20Beed%20Bypass%20Road%20Chhatrapati%20Sambhajinagar%20Maharashtra%20431009&output=embed",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=M7%20Salon%20%26%20Academy%2C%20Bombay%20Heights%2C%20Kaman%20Beed%20Bypass%20Road%2C%20Chhatrapati%20Sambhajinagar",
  hoursNote: "Open · Closes 10 PM",
};

export const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Our Work" },
  { href: "#academy", label: "Academy" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

/* Hero background reel — the original M7 Instagram Reel.
   Drop the exported MP4 at public/videos/m7-hero.mp4 and it plays automatically. */
export const HERO_VIDEO = {
  src: "videos/m7-hero.mp4",
  poster: "images/hero-poster.jpg",
  sourceLabel: "M7 Instagram Reel",
  sourceUrl: BUSINESS.reel,
};

/** Services named in verified M7 material (the announcement post and Google reviews). */
export const SERVICES = [
  {
    id: "haircut",
    title: "Hair Cutting & Hairstyling",
    description:
      "Haircuts and hairstyling are the heart of the chair at M7 — praised by guests for the detailing of the finish and the way the team listens to what you ask for.",
  },
  {
    id: "colour",
    title: "Hair Colouring",
    description:
      "Colour work carried out with care and detail, with guests specifically appreciating the team's finishing and the hygiene maintained through every service.",
  },
  {
    id: "beauty",
    title: "Hair & Beauty Services",
    description:
      "Premium hair and beauty services, from everyday grooming to occasion looks, in a calm and hygienic studio.",
  },
];

export const WORK_SLOTS = [
  { id: "w1", label: "Haircut & Hairstyle", src: "images/work-01.jpg", span: "wide" },
  { id: "w2", label: "Hair Colouring", src: "images/work-02.jpg", span: "tall" },
  { id: "w3", label: "Hair Transformation", src: "images/work-03.jpg", span: "tall" },
  { id: "w4", label: "Salon Atmosphere", src: "images/work-04.jpg", span: "tall" },
  { id: "w5", label: "Professional Work", src: "images/work-05.jpg", span: "tall" },
  { id: "w6", label: "Inside M7", src: "images/work-06.jpg", span: "tall" },
];

export const CERTIFICATE_SLOTS = [
  { id: "c1", label: "Certificate", src: "images/certificate-01.jpg" },
  { id: "c2", label: "Achievement", src: "images/certificate-02.jpg" },
  { id: "c3", label: "Recognition", src: "images/certificate-03.jpg" },
];

export const PROFESSIONAL_BRANDS = [
  { id: "shills", name: "Shills Professional" },
  { id: "alga", name: "Alga Apothecary" },
  { id: "lotus", name: "Lotus Professional" },
  { id: "loreal", name: "L'Oréal Professionnel" },
  { id: "wella", name: "Wella Professionals" },
  { id: "schwarzkopf", name: "Schwarzkopf Professional" },
  { id: "matrix", name: "Matrix" },
  { id: "olaplex", name: "Olaplex" },
  { id: "moroccanoil", name: "Moroccanoil" },
] as const;

export type BrandId = (typeof PROFESSIONAL_BRANDS)[number]["id"];

export const ACADEMY = {
  title: "Trained on the same floor it is taught on.",
  body: "M7 is a salon and an academy — a place where hair professionals are trained alongside the studio's own guests.",
};

/* Genuine Google reviews, quoted as posted. */
export const REVIEWS = [
  {
    name: "Husam Mohammed",
    meta: "1 review · 3 photos",
    when: "2 weeks ago",
    rating: 5,
    text: "Hair cut me and colouring me bahut hi detailing me bahut accha kam karti hai team M7 or hygiene Bahut hi acchi hai thank u 👍🏻",
    translation:
      "The M7 team does extremely detailed work in both hair cut and colouring, and the hygiene is very good. Thank you.",
    themes: ["Haircut", "Colouring", "Hygiene"],
  },
  {
    name: "Dipak Narale",
    meta: "2 reviews · 2 photos",
    when: "a week ago",
    rating: 5,
    text: "⭐⭐⭐⭐⭐ Had an amazing experience at M7 Salon! The salon has a great ambience.",
    translation: null,
    themes: ["Ambience", "Experience"],
  },
  {
    name: "shubham pawar",
    meta: "1 review",
    when: "a week ago",
    rating: 5,
    text: "Had a wonderful experience at M7 Salon & Academy! The staff is very friendly, polite and professional. The service was excellent, and I am really happy with the overall experience. The staff understood my requirements perfectly and provided great service. Highly recommended! Will definitely visit again. 😊",
    translation: null,
    themes: ["Staff behaviour", "Professionalism", "Service"],
  },
];

export const REVIEW_QUOTES = [
  {
    text: "Best saloon sambhajinagar Best staff best service 🌻",
    source: "Google review",
  },
  {
    text: "The staff is nice and polite. Had a great experience.",
    source: "Google review",
  },
  {
    text: "A special appreciation for Prasad (Hairstylist) for his outstanding work.",
    source: "Google review",
  },
];

export const REVIEW_THEMES = [
  "Staff behaviour",
  "Haircut quality",
  "Hair colouring",
  "Hygiene",
  "Ambience",
  "Customer experience",
];

export const OWNER_REPLY =
  "Thank you for taking the time to share your valuable feedback! We truly appreciate your trust and support.";
