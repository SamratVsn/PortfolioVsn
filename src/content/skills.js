// Shared technical-skills content. Used by the homepage skills section and the
// About page so the stack is described once and stays in sync.
export const SKILL_GROUPS = [
  {
    title: "Android development",
    description: "The platform and the UI toolkit I build with every day.",
    items: [
      { name: "Kotlin", note: "Primary language" },
      { name: "Jetpack Compose", note: "Declarative UI" },
      { name: "Material 3", note: "Theming and components" },
      { name: "Android SDK", note: "Platform APIs" },
      { name: "Navigation Compose", note: "In-app routing" },
    ],
  },
  {
    title: "Architecture & development",
    description: "How state, data, and dependencies are organised.",
    items: [
      { name: "MVVM", note: "State holders" },
      { name: "Clean Architecture", note: "Layers and boundaries" },
      { name: "Coroutines", note: "Async work" },
      { name: "Flow", note: "Reactive data streams" },
      { name: "Hilt", note: "Dependency injection" },
      { name: "Room", note: "Local persistence" },
      { name: "DataStore", note: "Preferences" },
    ],
  },
  {
    title: "Backend & tools",
    description: "The services and workspace around the app.",
    items: [
      { name: "Firebase", note: "Firestore and Auth" },
      { name: "Retrofit / OkHttp", note: "REST clients" },
      { name: "Git", note: "Version control" },
      { name: "GitHub", note: "Source and releases" },
      { name: "Android Studio", note: "Build and debug" },
    ],
  },
];
