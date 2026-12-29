// Shared technical-skills content. Used by the homepage skills section and the
// About page so the stack is described once and stays in sync.
export const SKILL_GROUPS = [
  {
    title: "Native Android",
    description: "The Kotlin stack I use to ship Android apps end to end.",
    items: [
      { name: "Kotlin", note: "Primary language" },
      { name: "Jetpack Compose", note: "UI and state" },
      { name: "Material 3", note: "Theming and components" },
      { name: "MVVM & Clean Architecture", note: "Layer boundaries" },
      { name: "Coroutines & Flow", note: "Async and streams" },
      { name: "Room", note: "Offline cache" },
      { name: "Hilt", note: "Dependency injection" },
      { name: "Firebase & Firestore", note: "Auth and sync" },
      { name: "DataStore", note: "Local preferences" },
      { name: "Retrofit & OkHttp", note: "REST clients" },
    ],
  },
  {
    title: "Client & web",
    description: "Cross-platform clients, services, and web builds.",
    items: [
      { name: "Flutter", note: "Cross-platform client" },
      { name: "Dart", note: "Flutter language" },
      { name: "Kotlin Spring Boot", note: "Backend services" },
      { name: "React", note: "Web UI" },
      { name: "Vite", note: "Build tooling" },
      { name: "Tailwind CSS", note: "Design system styling" },
      { name: "Supabase", note: "Auth and data" },
      { name: "REST APIs", note: "Service boundaries" },
    ],
  },
  {
    title: "Foundations & practice",
    description: "The fundamentals and habits underneath the frameworks.",
    items: [
      { name: "Kotlin DSA", note: "Data structures & algorithms" },
      { name: "C & binary I/O", note: "Low-level foundations" },
      { name: "Java", note: "JVM fundamentals" },
      { name: "Git & GitHub", note: "Source and releases" },
      { name: "Android Studio & Gradle", note: "Build and debug" },
      { name: "Testing & debugging", note: "Evidence over guesses" },
      { name: "Technical writing", note: "Kotlin Talks and essays" },
    ],
  },
];
