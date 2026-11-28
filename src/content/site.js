// Single source of truth for who this site is about.
//
// Everything visitor-facing that names the person, role, or contact details
// derives from this file: the SEO head builder, the prerendered JSON-LD, the
// header, the footer, the hero, About, Contact, llms.txt and the README.
// Keeping it here means the identity can only change in one place.

export const IDENTITY = "Android Developer & Computer Engineering Student";

// Used where the full identity would crowd a compact lockup (site header).
export const IDENTITY_SHORT = "Android Developer";

export const SPECIALTY = "Android — Kotlin, Jetpack Compose";

// Prose form of the same specialism, for sentences that shouldn't repeat an
// em dash.
export const SPECIALTY_PLAIN = "Android development with Kotlin and Jetpack Compose";

export const TAGLINE =
  "I build modern Android applications, study how the software works underneath, and share what I learn.";

export const SITE_TITLE =
  "Samrat Parajuli — Android Developer & Computer Engineering Student";

export const SITE_DESCRIPTION =
  "Portfolio of Samrat Parajuli (SamratVsn), an Android developer and Computer Engineering student at National College of Engineering, Nepal. Building Android apps with Kotlin and Jetpack Compose, and sharing the learning journey.";

export const SITE_IMAGE_ALT =
  "Samrat Parajuli (SamratVsn) — Android Developer & Computer Engineering Student";

export const SITE = {
  name: "Samrat Parajuli",
  alternateName: "SamratVsn",
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  imageAlt: SITE_IMAGE_ALT,
  origin: "https://www.samratparajuli0.com.np",
  url: "https://www.samratparajuli0.com.np/",
  image: "https://www.samratparajuli0.com.np/og/og-default.jpg",
  twitter: "@SamratVsn",
  email: "samratvsn@gmail.com",
  blog: "https://blog.samratparajuli0.com.np/",
  location: {
    locality: "Kathmandu",
    country: "NP",
  },
};

export const SOCIAL = [
  { label: "GitHub", href: "https://github.com/SamratVsn" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/samratvsn/" },
  { label: "Google Developer Profile", href: "https://g.dev/samratparajuli" },
  { label: "X", href: "https://x.com/SamratVsn" },
  { label: "Medium", href: "https://medium.com/@samratvsn" },
  { label: "Facebook", href: "https://facebook.com/samratvsn" },
];

export const KNOWS_ABOUT = [
  "Android development",
  "Kotlin",
  "Jetpack Compose",
  "Material 3",
  "Android SDK",
  "Navigation Compose",
  "MVVM",
  "Clean Architecture",
  "Coroutines",
  "Flow",
  "Hilt",
  "Room",
  "DataStore",
  "Firebase",
  "Retrofit",
  "OkHttp",
  "Git",
  "GitHub",
];

// Site-wide entities. These are emitted on every route by seoHead.js so the
// Person and WebSite always describe the current positioning, even on pages
// that only add page-specific schema.
export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE.origin}/#person`,
    name: SITE.name,
    alternateName: SITE.alternateName,
    description:
      "Android developer and Computer Engineering student at National College of Engineering, Nepal. Builds Android applications with Kotlin and Jetpack Compose, and writes about the learning journey.",
    url: SITE.url,
    image: `${SITE.origin}/profile-400.jpg`,
    jobTitle: "Android Developer",
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "National College of Engineering, Nepal",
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
    publisher: { "@id": `${SITE.origin}/#person` },
  };
}
