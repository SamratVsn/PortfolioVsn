// Single source of truth for who this site is about.
//
// Everything visitor-facing that names the person, role, or contact details
// derives from this file: the SEO head builder, the prerendered JSON-LD, the
// header, the footer, the hero, About, Contact, llms.txt and the README.
// Keeping it here means the identity can only change in one place.

export const IDENTITY = "Software & Android Engineer";

// Used where the full identity would crowd a compact lockup (site header).
export const IDENTITY_SHORT = "Software & Android Engineer";

export const SPECIALTY =
  "Android with Kotlin and Jetpack Compose, Flutter clients, and Kotlin Spring Boot services";

export const SPECIALTY_PLAIN =
  "Native Android with Kotlin and Jetpack Compose, cross-platform Flutter clients, and Kotlin Spring Boot services";

export const TAGLINE =
  "I engineer resilient software from Kotlin to the core — native Android, cross-platform clients, and the services behind them — and share what I learn along the way.";

export const SITE_TITLE = "Samrat Parajuli — Software & Android Engineer";

export const SITE_DESCRIPTION =
  "Portfolio of Samrat Parajuli (SamratVsn), a software and Android engineer and first-semester Computer Engineering student at National College of Engineering (IOE, Lalitpur). Builds Android apps with Kotlin and Jetpack Compose, Flutter clients, and Kotlin Spring Boot services; creates Kotlin Talks and writes in public.";

export const SITE_IMAGE_ALT =
  "Samrat Parajuli (SamratVsn) — Software & Android Engineer";

export const SITE = {
  name: "Samrat Parajuli",
  alternateName: "SamratVsn",
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  imageAlt: SITE_IMAGE_ALT,
  origin: "https://samratparajuli.com",
  url: "https://samratparajuli.com/",
  image: "https://samratparajuli.com/og/og-default.jpg",
  twitter: "@SamratVsn",
  email: "samratvsn@gmail.com",
  blog: "https://blog.samratparajuli0.com.np/",
  location: {
    locality: "Lalitpur",
    country: "NP",
  },
};

// Order is intentional: the first entries are the profiles most visitors look
// for, and Person.sameAs carries all five to search engines.
export const SOCIAL = [
  { label: "GitHub", href: "https://github.com/SamratVsn" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/samratvsn/" },
  { label: "Medium", href: "https://medium.com/@samratvsn" },
  { label: "Dev.to", href: "https://dev.to/samratvsn" },
  { label: "X", href: "https://x.com/SamratVsn" },
];

export const KNOWS_ABOUT = [
  "Android development",
  "Kotlin",
  "Jetpack Compose",
  "Material 3",
  "MVVM",
  "Clean Architecture",
  "Room",
  "Hilt",
  "Coroutines",
  "Flow",
  "Firebase",
  "Firestore",
  "Flutter",
  "Dart",
  "Kotlin Spring Boot",
  "React",
  "Vite",
  "Tailwind CSS",
  "Supabase",
  "Kotlin data structures and algorithms",
];

const PERSON_ID = `${SITE.origin}/#person`;

// Site-wide entities. These are emitted on every route by seoHead.js so the
// Person and WebSite always describe the current positioning, even on pages
// that only add page-specific schema.
export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: SITE.name,
    alternateName: SITE.alternateName,
    description:
      "Software and Android engineer and first-semester Computer Engineering student at National College of Engineering (IOE, Lalitpur). Builds native Android apps with Kotlin and Jetpack Compose, Flutter clients, and Kotlin Spring Boot services; creator of Kotlin Talks and writes in public.",
    url: SITE.url,
    image: `${SITE.origin}/profile-400.jpg`,
    jobTitle: "Software & Android Engineer",
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "National College of Engineering (IOE, Lalitpur)",
    },
    email: `mailto:${SITE.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE.location.locality,
      addressCountry: SITE.location.country,
    },
    sameAs: SOCIAL.map((social) => social.href),
    knowsAbout: KNOWS_ABOUT,
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.origin}/#website`,
    name: SITE.name,
    alternateName: SITE.alternateName,
    url: SITE.url,
    inLanguage: "en",
    publisher: { "@id": PERSON_ID },
  };
}

// Selected builds are emitted on the home page as CreativeWork /
// SoftwareSourceCode entities alongside the Person and ProfilePage.
// Only claims and URLs already published on this site are included.
export function creativeWorkSchemas() {
  return [
    {
      "@context": "https://schema.org",
      "@type": ["SoftwareSourceCode", "CreativeWork"],
      "@id": `${SITE.origin}/projects/avalokan#source`,
      name: "Avalokan",
      description:
        "Native Android heritage explorer for Nepal's places, stories, and the map that connects them, with a Nepal-only MapLibre/OpenFreeMap map, device-local Add Places, and a Firestore-backed Room cache for offline use.",
      url: `${SITE.origin}/projects/avalokan`,
      codeRepository: "https://github.com/SamratVsn/Avalokan",
      programmingLanguage: "Kotlin",
      author: { "@id": PERSON_ID },
    },
    {
      "@context": "https://schema.org",
      "@type": ["SoftwareSourceCode", "CreativeWork"],
      "@id": `${SITE.origin}/projects/todo#source`,
      name: "Tasks",
      description:
        "Local-first Android task manager with Pomodoro focus sessions, Room persistence, and a Jetpack Compose interface. Released from v1.1.0 through v2.1.0.",
      url: `${SITE.origin}/projects/todo`,
      codeRepository: "https://github.com/SamratVsn/Tasks",
      programmingLanguage: "Kotlin",
      author: { "@id": PERSON_ID },
    },
    {
      "@context": "https://schema.org",
      "@type": ["SoftwareSourceCode", "CreativeWork"],
      "@id": `${SITE.origin}/projects/themovie#source`,
      name: "The Movie App",
      description:
        "TMDB client in Kotlin and Jetpack Compose with layered caching, a DataStore watchlist, and Firebase authentication.",
      url: `${SITE.origin}/projects/themovie`,
      codeRepository: "https://github.com/SamratVsn/TheMovie",
      programmingLanguage: "Kotlin",
      author: { "@id": PERSON_ID },
    },
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      "@id": `${SITE.origin}/#sankalpa`,
      name: "Sankalpa",
      description:
        "A daily intention and reflection app pairing a quiet morning resolve with an evening review, built around an offline-first Android data layer.",
      creator: { "@id": PERSON_ID },
    },
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      "@id": `${SITE.origin}/#gsea-nepal`,
      name: "GSEA Nepal",
      description:
        "A React, Vite, Tailwind CSS, and Supabase web build for the GSEA Nepal community.",
      creator: { "@id": PERSON_ID },
    },
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      "@id": `${SITE.origin}/#viram`,
      name: "Viram",
      description:
        "A personal exhibition project: a simple React front end backed by Supabase.",
      creator: { "@id": PERSON_ID },
    },
  ];
}
