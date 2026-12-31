// Four-side content and build notes shared by the home page, About, and the
// projects index. Kept separate from case-study data so a build that does not
// have a full case-study route can still appear honestly with its
// architecture and trade-off.

import { SITE } from "./site";

// Architecture and trade-off notes for every build shown on the home page.
// The first three match the documented decisions in src/data/projects.js.
export const BUILD_NOTES = {
  avalokan: {
    label: "Native Android · v2.0 in preparation",
    architecture:
      "Firestore snapshot listeners write into Room; Hilt binds repositories and ViewModels expose one local state stream; a dedicated user_places DataStore holds places added on device; MapLibre draws OpenFreeMap tiles inside Nepal's bounds.",
    tradeoff:
      "Offline-first first paint costs a Room schema and mapping layer for every synced collection, and map tiles still need a network. Local user places survive cache clears by staying outside Room, but remain device-scoped and unsynced.",
  },
  todo: {
    label: "Native Android · v1.1.0 → v2.1.0",
    architecture:
      "Compose screens sit over ViewModels and a Room-backed repository; manual AppContainer DI and DataStore preferences keep the single-module app simple.",
    tradeoff:
      "Local-only storage keeps the app fast and private, but there is no multi-device sync and the wiring is checked by hand rather than by an annotation processor.",
  },
  themovie: {
    label: "Native Android · TMDB client",
    architecture:
      "Retrofit and OkHttp handle networking with an in-memory TTL fallback; DataStore holds the watchlist and Firebase Auth owns identity.",
    tradeoff:
      "Two cache layers keep reads resilient, but only the first page lives in memory and any API key shipped in the APK can be extracted.",
  },
  sankalpa: {
    label: "Android · In progress",
    architecture:
      "A small Compose app with a single repository over Room, so a morning resolve and an evening review read from the same local source of truth.",
    tradeoff:
      "Local-first storage keeps the practice private and fast, at the cost of cross-device sync. The data model stays deliberately smaller than a full habit tracker.",
  },
  gsea: {
    label: "Web · React, Vite, Tailwind CSS, Supabase",
    architecture:
      "A static React and Vite front end with Tailwind CSS, backed by Supabase auth and data for the GSEA Nepal community.",
    tradeoff:
      "Supabase shortens the path to a working backend, but row-level policies and auth rules become part of the application contract and need to be tested like any other code.",
  },
  viram: {
    label: "Personal project · React + Supabase",
    architecture:
      "A simple React front end backed by Supabase for data, kept deliberately small for an exhibition.",
    tradeoff:
      "A hosted backend keeps the build simple and quick to deploy, at the cost of depending on Supabase policies and limits instead of a custom service layer.",
  },
  "client-build": {
    label: "Client work · Under NDA",
    architecture:
      "Not disclosed — the client and implementation details are covered by an NDA.",
    tradeoff:
      "Details can only be published once the client allows disclosure, so nothing is shown yet.",
  },
};

// Builds without a dedicated case-study route yet. They are labelled by what
// they are; no release link is shown until a public URL exists.
export const CURRENT_BUILDS = [
  {
    id: "sankalpa",
    name: "Sankalpa",
    kind: "Android · Compose",
    status: "In progress",
    summary:
      "A daily intention and reflection app: set a resolve in the morning, return to it quietly at night.",
    stack: ["Kotlin", "Jetpack Compose", "Room"],
  },
  {
    id: "gsea",
    name: "GSEA Nepal",
    kind: "Web platform",
    status: "Client / community build",
    summary:
      "A community web build using a static React front end on Supabase for auth and data.",
    stack: ["React", "Vite", "Tailwind CSS", "Supabase"],
  },
  {
    id: "viram",
    name: "Viram",
    kind: "Personal project",
    status: "Exhibition build",
    summary:
      "A personal project for an exhibition — a simple React front end on Supabase, built to be shown rather than shipped as a product.",
    stack: ["React", "Supabase"],
  },
  {
    id: "client-build",
    name: "Client build",
    kind: "Client work",
    status: "Under NDA",
    summary:
      "A client project in progress. The client, stack, and scope are covered by an NDA, so no further details can be shown yet.",
    stack: [],
  },
];

// The four sides of the site. Used on the home page's About block and on the
// About page so the same short description appears everywhere.
export const FOUR_SIDES = [
  {
    id: "developer",
    label: "Developer",
    title: "Resilient software, from Kotlin to the core.",
    body: "Native Android with Kotlin and Jetpack Compose, cross-platform Flutter clients, Kotlin Spring Boot services, and React/Vite web builds.",
  },
  {
    id: "student",
    label: "Student",
    title: "First-semester Computer Engineering at NCE.",
    body: "Studying at National College of Engineering (IOE, Lalitpur) after NEB Grade 12, with Kotlin DSA and open-source preparation alongside coursework.",
  },
  {
    id: "creator",
    label: "Content Creator",
    title: "Kotlin Talks, build-in-public notes, essays.",
    body: "Short-form Kotlin explainers on Instagram Reels, Facebook, and X; Android and student reflections on LinkedIn; long-form writing on Medium, Dev.to, and the blog.",
  },
  {
    id: "ethos",
    label: "Inner Compass",
    title: "Engineering as a daily practice.",
    body: "Reading spiritual books, quiet reflection, and a simple sitting practice keep the work grounded. Understated on the outside, steady on the inside.",
  },
];

export const STUDENT = {
  institution: "National College of Engineering (IOE, Lalitpur)",
  status: "First-semester Bachelor of Computer Engineering",
  previous: "NEB Grade 12 graduate",
  facts: [
    {
      label: "Now",
      value: "First-semester Computer Engineering, NCE (IOE, Lalitpur)",
    },
    { label: "Before", value: "NEB Grade 12 graduate" },
    { label: "Class", value: "Former Class Representative" },
    { label: "Speaking", value: "BarCamp Kathmandu speaker" },
    { label: "Open source", value: "GSoC 2027 preparation" },
  ],
  note: "Coursework in C, mathematics, and digital logic sits alongside Kotlin data structures and algorithms, Android architecture, and open-source preparation. GSoC 2027 is preparation, not a claim — nothing is listed as a contribution until it is public.",
};

export const CREATOR = {
  channels: [
    {
      id: "kotlin-talks",
      name: "Kotlin Talks by Samrat",
      format: "Short-form video · Instagram Reels, Facebook, X",
      body: "Small, practical Kotlin explainers for people learning Android. Episode 3 covers type inference — what the compiler can work out on its own, and when to write the type anyway.",
      feature: "Episode 3 · Type inference",
      links: [
        {
          label: "Watch Episode 3 on Instagram",
          href: "https://www.instagram.com/p/DhhxThNPgp_/",
        },
        { label: "Follow on X", href: "https://x.com/SamratVsn" },
      ],
    },
    {
      id: "linkedin",
      name: "LinkedIn",
      format: "Build-in-public notes · student reflections",
      body: "What I am shipping and what it taught me, takeaways from DevFest Nepal, CNCF Kathmandu, and Hive Talks, and honest notes from first-semester engineering.",
      links: [{ label: "Connect on LinkedIn", href: "https://www.linkedin.com/in/samratvsn/" }],
    },
    {
      id: "essays",
      name: "Essays & long-form",
      format: "Medium · Dev.to · personal blog",
      body: "Longer writing on Android architecture, learning in public, and the habits behind the code.",
      links: [
        { label: "Medium", href: "https://medium.com/@samratvsn" },
        { label: "Dev.to", href: "https://dev.to/samratvsn" },
        { label: "Blog", href: SITE.blog },
      ],
    },
  ],
};

export const ETHOS = {
  statement: "The work is a practice, not a performance.",
  intro:
    "The inner side of the work is quiet: attention, patience, and honesty about what I know. Reading spiritual books and a simple sitting practice keep that steady. Nothing here is preached; it is simply how the work is approached.",
  principles: [
    {
      title: "Intention",
      body: "Start from why the work matters before reaching for tools. A clear intention makes the technical decisions easier.",
    },
    {
      title: "Patience",
      body: "Resilient software is built in small, examined passes. Understanding a problem well is part of the work, not a delay before it.",
    },
    {
      title: "Humility",
      body: "Keep the ego out of the architecture. Read the error, question the assumption, and change the design when the evidence asks for it.",
    },
    {
      title: "Sadhana",
      body: "Reading spiritual books and daily sitting practice train the same attention that debugging and study ask for. The cushion and the editor are not separate.",
    },
  ],
  pairings: [
    {
      name: "Sankalpa",
      meaning: "Resolve",
      body: "A daily intention — decide what matters before opening the editor, then return to it in the evening.",
    },
    {
      name: "Avalokan",
      meaning: "Clear seeing",
      body: "Observation before conclusion — look at the data, the user, and the error as they are before deciding what to build.",
    },
  ],
};
