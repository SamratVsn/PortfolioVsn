import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Bookmark,
  BookOpen,
  Check,
  Cloud,
  Compass,
  Database,
  Github,
  Layers,
  Lock,
  Map,
  MapPin,
  Mountain,
  Palette,
  Plus,
  ShieldCheck,
  Smartphone,
  User,
  WifiOff,
} from 'lucide-react'
import SEO from './SEO'
import Lightbox from './Lightbox'
import Container from './ui/Container'
import Card from './ui/Card'
import Eyebrow from './ui/Eyebrow'
import StatusPill from './ui/StatusPill'
import CaseStudyTabs from './case-study/CaseStudyTabs'
import CaseStudySection from './case-study/CaseStudySection'
import ScreenshotGallery from './case-study/ScreenshotGallery'
import DecisionList from './case-study/DecisionList'
import DataModelTable from './case-study/DataModelTable'
import { AsideCard, SpecList, TagList } from './case-study/CaseStudyAside'
import { getProject } from '../data/projects'
import { image } from '../content/images'
import ResponsiveImage from './ui/ResponsiveImage'

const REPO_URL = 'https://github.com/SamratVsn/Avalokan'
const RELEASES_URL = 'https://github.com/SamratVsn/Avalokan/releases'
const SITE = 'https://samratparajuli.com'
const avalokan = getProject('avalokan')

/* Heritage palette pulled from the app's own design system */
const SAGE = 'var(--p-accent-soft)'
const TERRA = 'var(--p-terra)'

const SPECS = [
  { label: 'Platform', value: 'Android · min SDK 24 · target SDK 37' },
  { label: 'Language', value: 'Kotlin 2.2.10 · Java 11' },
  { label: 'UI', value: 'Jetpack Compose (BOM 2026.02.01) · Material 3 1.4.0' },
  { label: 'Architecture', value: 'MVVM + Repository (offline-first)' },
  { label: 'Dependency injection', value: 'Hilt 2.60.1 (KSP)' },
  { label: 'Local storage', value: 'Room 3.0.3 · Preferences DataStore 1.1.7' },
  { label: 'Cloud', value: 'Firebase Auth · Firestore' },
  { label: 'Map', value: 'MapLibre Native 13.9.0 (OpenGL) · OpenFreeMap' },
  { label: 'Location', value: 'Fused Location 21.3.0 · on-device Haversine' },
  { label: 'Auth UX', value: 'Credential Manager 1.3.0 + Google ID 1.1.1' },
  { label: 'Navigation', value: 'Navigation Compose 2.10.1' },
  { label: 'Images', value: 'Coil 2.6.0' },
  { label: 'Build', value: 'AGP 9.5.3 · Gradle 9.6.0' },
  { label: 'Testing', value: 'JUnit 4 · Turbine · coroutines-test · Compose UI Test' },
]

const FEATURES = [
  {
    icon: Mountain,
    title: 'Explore heritage',
    detail:
      'Historical, cultural, spiritual, and natural places with descriptions, significance, and sourced practical information shown only when a source is recorded.',
  },
  {
    icon: Map,
    title: 'Nepal on the map',
    detail:
      'A MapLibre Native vector map using OpenFreeMap tiles, bounded to Nepal, with the user’s location, heritage pins, and user-added place pins.',
  },
  {
    icon: MapPin,
    title: 'Tap a pin for its story',
    detail:
      'Selecting a heritage or local pin opens an info card with name, category, region, distance, description or significance, provenance, and a View place action.',
  },
  {
    icon: Compass,
    title: 'Find what’s nearby',
    detail:
      'Nearby Heritage sorts places nearest first with on-device Haversine distance, category and radius filters, and recovery paths for every location state.',
  },
  {
    icon: Plus,
    title: 'Add Places',
    detail:
      'A local form for a heritage place you know: name, category, district, optional province and locality, coordinates, description, and significance. It appears across Map, Discover, Home, and detail.',
  },
  {
    icon: BookOpen,
    title: 'Read stories',
    detail:
      'Story of the Day plus a full editorial reader, with save and like actions. Updates is now a stories-only feed opened from the Home bell.',
  },
  {
    icon: Layers,
    title: 'Discover with search',
    detail:
      'Search, category and region filters, sorting, recommended places, and heritage cards with save toggles that stay responsive offline.',
  },
  {
    icon: Bookmark,
    title: 'Save & collect',
    detail:
      'Bookmark places, mark places as visited, and like or save stories. Lists work locally first and sync to the account document when signed in.',
  },
  {
    icon: User,
    title: 'Your profile',
    detail:
      'Display name, bio, avatar, saved places, visited places, saved stories, and derived stats. Name, bio, and avatar sync to users/{uid}; the library reconciles separately.',
  },
  {
    icon: Lock,
    title: 'Optional account',
    detail:
      'Anonymous by default; upgrade any time through email/password or Google Sign-In, with credentials linked to the anonymous user when possible.',
  },
  {
    icon: WifiOff,
    title: 'Offline-first content',
    detail:
      'Places and stories stream from Firestore into Room, so lists and details keep their last good state without a signal. Map tiles are fetched live from OpenFreeMap and are not offline-downloaded.',
  },
  {
    icon: ShieldCheck,
    title: 'Honest provenance',
    detail:
      'User-added places are marked Added by you and Unverified, with no invented rating, classification badge, or practical facts. Failed email sign-ins are rate-limited on-device.',
  },
  {
    icon: Smartphone,
    title: 'Edge-to-edge Compose',
    detail:
      'A floating bottom navigation bar with Home, Discover, Map, and Profile, window insets handled properly, and an 8dp spacing grid across every screen.',
  },
]

const SCREENS = [
  {
    src: image('avalokan-home'),
    label: 'Home',
    desc: 'Story of the Day, Explore by category, the Nearby Heritage shelf, and the updates bell.',
  },
  {
    src: image('avalokan-discover'),
    label: 'Discover',
    desc: 'Search, category and region filters, sorting, heritage cards, and save toggles.',
  },
  {
    src: image('avalokan-place-detail'),
    label: 'Place details',
    desc: 'Bhaktapur Durbar Square with classification, region, description, visited, and save actions.',
  },
  {
    src: image('avalokan-add-place'),
    label: 'Add Places',
    desc: 'A local place form with category chips and the on-device note: it stays on this device.',
  },
]

const CHANGED = [
  {
    area: 'Events',
    before: 'Separate Events screen, featured festival card, upcoming list, booking links, and favourite events.',
    after: 'Removed end to end: UI, routes, strings, repositories, fakes, Firestore rules, and the Room events table.',
  },
  {
    area: 'Map',
    before: 'Not present.',
    after: 'Nepal-only MapLibre Native map with OpenFreeMap vector tiles, user marker, heritage pins, and user-place pins.',
  },
  {
    area: 'Nearby',
    before: 'Not part of the core discovery flow.',
    after: 'Nearby Heritage sorted by on-device distance, with category and radius filters.',
  },
  {
    area: 'User places',
    before: 'Not present.',
    after: 'Settings → Add Places saves a place locally and shows it across Map, Discover, Home, and Place detail.',
  },
  {
    area: 'Map pin detail',
    before: 'Not present.',
    after: 'Tapping a pin opens an info card with name, category, region, distance, description, and provenance.',
  },
  {
    area: 'Map styling',
    before: 'Not present.',
    after: 'Bundled 27-layer minimalist style in the Avalokan palette; third-party POI clutter such as schools, shops, hospitals, and transit stops is removed.',
  },
  {
    area: 'Updates',
    before: 'Stories and events.',
    after: 'Stories only.',
  },
  {
    area: 'Profile & library',
    before: 'Saved places, visited places, favourite events, saved stories.',
    after: 'Saved places, visited places, liked and saved stories — no event favourites.',
  },
  {
    area: 'Database',
    before: 'Room v10 with places, stories, and events.',
    after: 'Room v11 with places and stories; migration 10 → 11 drops events while preserving cached content.',
  },
  {
    area: 'Map dependency',
    before: 'Not present.',
    after: 'MapLibre Native Android 13.9.0 (OpenGL artifact) + OpenFreeMap; no map API key.',
  },
]

const LAYERS = [
  {
    name: 'UI layer',
    detail:
      'Home · Discover · Map · Nearby Heritage · Place detail · Add Places · Profile · Settings · Login — Compose screens with ViewModels.',
  },
  {
    name: 'Repository layer',
    detail:
      'Place · Story · Nearby/map · User repositories merge Firestore, Room, and local user places into one state stream for the ViewModels.',
  },
  {
    name: 'Data layer',
    detail:
      'Firestore snapshot listeners feed Room for offline reads. User-added places live in a separate user_places DataStore, outside the disposable cache.',
  },
  {
    name: 'Session & preferences',
    detail:
      'AuthRepository wraps Firebase Auth; PreferencesStore holds theme, notifications, avatar, and library IDs in DataStore. UserLibrarySync reconciles signed-in collections.',
  },
]

const PALETTE = [
  { name: 'Forest green', hex: '#1B4332' },
  { name: 'Sage', hex: '#6B8F7A' },
  { name: 'Sand', hex: '#E8D7B7' },
  { name: 'Terracotta', hex: '#C86F4A' },
  { name: 'Warm ivory', hex: '#F5F3ED' },
]

const ROADMAP_DONE = [
  'Main UI screens, design system, and floating bottom navigation',
  'Hilt DI, ViewModels, and Navigation Compose',
  'Firestore repositories with an offline-first Room cache',
  'Data-driven Home, Discover, Story reader, and detail screens',
  'Firebase Auth — anonymous, email/password, Google',
  'Profile read/write and account library sync',
  'Search, category and region filters, sorting, saves, and visited places',
  'MapLibre + OpenFreeMap Map screen with Nepal-only camera bounds',
  'Custom 27-layer Avalokan map style with POI clutter removed',
  'Heritage and user-place pins with tap-to-open info cards',
  'Nearby Heritage with on-device distance and location recovery',
  'Settings → Add Places backed by a dedicated user_places DataStore',
  'Room 10 → 11 migration dropping the retired events cache',
  'Events removed end to end and Updates reduced to stories',
]

const ROADMAP_NEXT = [
  'Publish the signed v2.0.0 APK and release notes',
  'Physical-device visual QA for map rendering, pin taps, and location states',
  'Optional offline map regions (tiles currently require a network)',
  'Cloud sync or export for user-added places, which are device-local today',
  'Green the full unit suite before calling the release fully verified',
]

const TECH_STACK = [
  'Kotlin',
  'Jetpack Compose',
  'Material 3',
  'Hilt',
  'Room',
  'DataStore',
  'Firebase Auth',
  'Firestore',
  'MapLibre Native',
  'OpenFreeMap',
  'OpenMapTiles',
  'Fused Location',
  'Coroutines & Flow',
  'Navigation Compose',
  'Coil',
  'Credential Manager',
]

const DEVELOPER = [
  { label: 'Developer', value: 'Samrat Parajuli' },
  { label: 'GitHub', value: 'github.com/SamratVsn', href: 'https://github.com/SamratVsn' },
  { label: 'Portfolio', value: 'samratparajuli.com', href: 'https://samratparajuli.com' },
  { label: 'LinkedIn', value: 'Samrat Parajuli', href: 'https://www.linkedin.com/in/samratvsn/' },
  { label: 'Latest public release', value: 'v1.0.0 — 27 Oct 2026', href: 'https://github.com/SamratVsn/Avalokan/releases/tag/v1.0.0' },
  { label: 'Status', value: 'Android · v2.0 in preparation' },
]

const RELATED = [
  {
    title: 'Kathmandu My-City',
    blurb: 'The earlier Material 3 love letter to Kathmandu — the app that started the heritage thread.',
    path: '/projects/kathmandu',
    tag: 'Compose · Material 3',
  },
  {
    title: 'Tasks',
    blurb: 'Offline-first task management with Room, DataStore, and Pomodoro focus sessions.',
    path: '/projects/todo',
    tag: 'Compose · Room',
  },
]

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'features', label: 'Features' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'roadmap', label: 'Roadmap' },
]

const OVERVIEW_ITEMS = [
  'Explore heritage — historical, cultural, spiritual, and natural places with descriptions and sourced practical information',
  'See Nepal on the map — a MapLibre vector map bounded to Nepal, with location, heritage pins, and local-place pins',
  'Tap a pin for its story — an info card with name, category, region, distance, description, and provenance',
  'Find what’s nearby — places sorted nearest first using on-device Haversine distance, with category and radius filters',
  'Read stories — Story of the Day plus a full editorial reader, with save and like actions',
  'Discover places — search, category and region chips, sorting, recommended places, and save toggles',
  'Add Places — a local form for a known heritage place with honest Added by you · Unverified provenance',
  'Save & collect — saved and visited places plus liked and saved stories; local-first and synced when signed in',
  'Your profile — name, bio, avatar, saved places, visited places, saved stories, and derived stats',
  'Account (optional) — anonymous by default, upgrade any time with email/password or Google',
  'Updates — an in-app stories-only feed opened from the Home bell',
  'Offline-first content — places and stories stay readable from Room; map tiles are fetched live from OpenFreeMap',
]

export default function Avalokan() {
  const [activeTab, setActiveTab] = useState('overview')
  const [selectedImage, setSelectedImage] = useState(null)

  return (
    <div className="min-h-screen bg-canvas font-sans text-slate-300 selection:bg-accent/30">
      <SEO
        title="Avalokan 2.0 — Nepal Heritage & Map Android App | Samrat Parajuli"
        description="Avalokan 2.0 is a native Android heritage explorer for Nepal — a Nepal-only MapLibre and OpenFreeMap map, places, cultural stories, Nearby Heritage, and device-local Add Places, built with Kotlin, Jetpack Compose, and an offline-first Room cache."
        ogUrl={`${SITE}/projects/avalokan`}
        ogImage={`${SITE}/media/avalokan-og.jpg`}
        ogType="website"
        imageAlt="Avalokan — Nepal heritage explorer app for Android"
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
              { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE}/projects` },
              { '@type': 'ListItem', position: 3, name: 'Avalokan', item: `${SITE}/projects/avalokan` },
            ],
          },
          {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            '@id': `${SITE}/projects/avalokan#app`,
            name: 'Avalokan',
            applicationCategory: 'TravelApplication',
            operatingSystem: 'Android',
            softwareVersion: '2.0 (in preparation)',
            description:
              'Avalokan 2.0 is a native Android heritage explorer for Nepal — a Nepal-only MapLibre and OpenFreeMap map, places, cultural stories, Nearby Heritage, and device-local Add Places, built with Kotlin, Jetpack Compose, Firebase, and an offline-first Room cache.',
            url: REPO_URL,
            sameAs: RELEASES_URL,
            image: `${SITE}/media/avalokan-og.jpg`,
            author: { '@id': `${SITE}/#person` },
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
            },
            keywords:
              'Avalokan, Avalokan 2.0, Nepal heritage app, Nepal map app, MapLibre, OpenFreeMap, Kotlin, Jetpack Compose, Firebase, Room, Hilt, offline-first Android',
          },
          {
            '@context': 'https://schema.org',
            '@type': 'SoftwareSourceCode',
            '@id': `${SITE}/projects/avalokan#source`,
            name: 'Avalokan',
            description:
              'Kotlin and Jetpack Compose source for the Avalokan Android heritage explorer, including its MapLibre/OpenFreeMap Map screen and device-local Add Places store.',
            codeRepository: REPO_URL,
            programmingLanguage: 'Kotlin',
            runtimePlatform: 'Android',
            author: { '@id': `${SITE}/#person` },
          },
        ]}
      />

      {/* ═══ Hero ═══ */}
      <section className="relative overflow-hidden border-b border-border">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(27,67,50,0.4) 0%, rgba(14,19,17,0) 62%)',
          }}
        />
        <Container className="relative py-12 sm:py-16">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-small text-slate-500">
              <li><Link to="/" className="rounded-control transition-colors hover:text-slate-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft">Home</Link></li>
              <li aria-hidden="true" className="text-slate-700">/</li>
              <li><Link to="/projects" className="rounded-control transition-colors hover:text-slate-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft">Projects</Link></li>
              <li aria-hidden="true" className="text-slate-700">/</li>
              <li><span aria-current="page" className="text-slate-400">Avalokan</span></li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Copy */}
            <div className="lg:col-span-7">
              <div className="mb-5 flex flex-wrap items-center gap-2.5">
                <StatusPill tone="accent">Avalokan 2.0</StatusPill>
                <StatusPill tone="neutral">Android · v2.0 in preparation</StatusPill>
              </div>

              <Eyebrow className="mb-3">
                अवलोकन · to observe
              </Eyebrow>

              <h1 className="hero-enter text-display font-bold text-paper">
                Avalokan
                <span style={{ color: TERRA }}>.</span>
              </h1>

              <p className="mt-4 max-w-measure text-body-lg font-medium text-slate-300">
                One place for Nepal’s places, stories, and the map that connects them.
              </p>
              <p className="mt-3 max-w-measure text-body text-slate-400">
                Avalokan brings Nepal’s heritage together in one native Android app: explore
                places on a map built for Nepal, read editorial stories, see what’s nearby, add
                places you know, and optionally sign in to sync a profile and library with
                Firestore. Places and stories stream into an offline-first Room cache, so the app
                still reads well on a mountain road with one bar of signal.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-control px-5 py-2.5 text-small font-semibold transition-all motion-safe:active:scale-[0.97]"
                  style={{ backgroundColor: 'var(--p-accent)', color: 'var(--p-ink)' }}
                >
                  <Github size={15} aria-hidden="true" /> View source on GitHub
                </a>
                <a
                  href={RELEASES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-control border border-border-strong px-5 py-2.5 text-small font-semibold text-slate-200 transition-all hover:border-border-strong hover:text-paper motion-safe:active:scale-[0.97]"
                >
                  Release history <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
              <p className="mt-3 text-small text-slate-400">
                v2.0 in preparation · Android 7.0+ · MapLibre + OpenFreeMap · offline-first content
              </p>
            </div>

            {/* Logo poster */}
            <div className="lg:col-span-5">
              <div className="hero-enter-visual relative mx-auto max-w-[300px] lg:max-w-[360px]">
                <div className="relative overflow-hidden rounded-panel border border-border-strong bg-paper">
                  <ResponsiveImage
                    image={image('avalokan-logo')}
                    alt="Avalokan logo — Nepal heritage explorer"
                    sizes="(min-width: 1024px) 360px, 300px"
                    className="h-auto w-full object-contain"
                    loading="eager"
                  />
                </div>
                <p className="mt-4 text-center text-small text-slate-400">
                  Nepal’s places, stories, and map
                </p>
              </div>
            </div>
          </div>

          {/* Quick stats */}
          <dl className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { k: '2', v: 'Firestore content collections' },
              { k: '27', v: 'Layers in bundled map style' },
              { k: '10 → 11', v: 'Room migration dropping events' },
              { k: 'API 24+', v: 'Android support' },
            ].map((stat) => (
              <div key={stat.v} className="rounded-card border border-border bg-surface px-4 py-3">
                <dd className="text-h4 font-bold tracking-tight text-paper">{stat.k}</dd>
                <dt className="mt-0.5 text-label tracking-normal text-slate-400">{stat.v}</dt>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Container className="py-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          {/* ═══ Main ═══ */}
          <div className="min-w-0 space-y-12 lg:col-span-2">
            {/* What changed */}
            <CaseStudySection title="What changed in Avalokan 2.0">
              <p className="text-body text-slate-400">
                Avalokan 2.0 is the update that makes the app spatial. Events have been retired
                and replaced by a real, Nepal-only map experience built on MapLibre Native Android
                and OpenFreeMap vector tiles, alongside local place contributions that live on the
                device.
              </p>
              <div className="overflow-hidden rounded-card border border-border bg-surface">
                <div className="hidden grid-cols-[0.65fr_1fr_1.35fr] gap-4 border-b border-border bg-elevated px-4 py-3 font-mono text-label font-medium uppercase tracking-label text-slate-500 sm:grid">
                  <span>Area</span>
                  <span>Avalokan 1.0.0</span>
                  <span>Avalokan 2.0</span>
                </div>
                {CHANGED.map((item) => (
                  <div
                    key={item.area}
                    className="grid gap-2 border-t border-border px-4 py-3.5 first:border-t-0 sm:grid-cols-[0.65fr_1fr_1.35fr] sm:gap-4 sm:first:border-t-0"
                  >
                    <p className="text-small font-semibold text-paper">{item.area}</p>
                    <p className="text-small leading-relaxed text-slate-500">
                      <span className="font-medium text-slate-400 sm:hidden">1.0.0: </span>
                      {item.before}
                    </p>
                    <p className="text-small leading-relaxed text-slate-300">
                      <span className="font-medium text-slate-400 sm:hidden">2.0: </span>
                      {item.after}
                    </p>
                  </div>
                ))}
              </div>
            </CaseStudySection>

            {/* Intro */}
            <CaseStudySection title="One place for Nepal’s places, stories, and the map that connects them">
              <p className="text-body text-slate-400">
                Nepal holds centuries of history, living traditions, sacred places, architectural
                wonders, and local knowledge passed down through communities. Finding the stories
                behind those places — and understanding what is around you — usually means
                searching across many different sources.
              </p>
              <p className="text-body text-slate-400">
                Avalokan brings those experiences together in one app: explore heritage
                destinations on a map made for Nepal, read editorial stories, see what’s nearby,
                save places to a personal collection, add places you know about, and optionally
                sign in to sync a profile and library with Firestore. Places and stories stream
                from Cloud Firestore into an offline-first Room cache, so the app still reads well
                on a mountain road with one bar of signal.
              </p>

              <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                <Card variant="quiet" padding="sm">
                  <p className="mb-2 text-small font-semibold" style={{ color: SAGE }}>
                    Content that feels curated
                  </p>
                  <p className="text-small text-slate-400">
                    Places and stories are separate Firestore collections, each with its own
                    editorial layout. User-added places are clearly separated from curated content
                    and carry honest provenance instead of invented authority.
                  </p>
                </Card>
                <Card variant="quiet" padding="sm">
                  <p className="mb-2 text-small font-semibold" style={{ color: TERRA }}>
                    Designed after the landscape
                  </p>
                  <p className="text-small text-slate-400">
                    Forest green, sage, sand, and terracotta with Montserrat and Inter — an earthy
                    system built to make heritage feel present, not archival. The map uses the same
                    palette: warm paper, muted greens, soft blue water, and forest-green labels.
                  </p>
                </Card>
              </div>
            </CaseStudySection>

            {/* Tabs */}
            <div>
              <CaseStudyTabs tabs={TABS} active={activeTab} onChange={setActiveTab} />

              <div className="min-h-[400px]">
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    <p className="text-body text-slate-400">
                      Avalokan is a single-activity Compose app organised around a repository layer
                      that hides two sources: Cloud Firestore and a device-local Room/DataStore
                      layer. Snapshot listeners keep Firestore live, Room keeps the last known good
                      state on disk, and ViewModels expose one state stream to the UI — so screens
                      never care where the data came from.
                    </p>
                    <p className="text-body text-slate-400">
                      2.0 adds a third kind of data: places the user creates on the device. Those
                      are not written into the disposable Firestore cache. They live in a dedicated{' '}
                      <code className="font-mono text-small text-slate-300">user_places</code>{' '}
                      DataStore, survive cache clears and preference resets, and merge into the
                      catalogue flow with honest provenance.
                    </p>

                    <div className="space-y-4">
                      <h3 className="text-h4 font-semibold text-paper">Core experience</h3>
                      <ul className="space-y-3 text-small text-slate-400">
                        {OVERVIEW_ITEMS.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <Check size={15} aria-hidden="true" className="mt-0.5 shrink-0" style={{ color: SAGE }} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-card border border-border bg-surface p-5">
                      <p className="mb-1 text-small font-medium text-slate-300">The name matters</p>
                      <p className="text-small text-slate-400">
                        <em>Avalokan</em> (अवलोकन) means observation — looking closely at something
                        with attention. That&apos;s the whole product thesis: look at Nepal properly,
                        then tell its stories well. In 2.0 the map literally puts that observation on
                        screen: you can see where Nepal&apos;s heritage sits, see yourself in relation
                        to it, and add places you have observed yourself.
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === 'features' && (
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {FEATURES.map((feature) => (
                      <Card key={feature.title} variant="quiet" interactive>
                        <div className="flex items-start gap-3">
                          <feature.icon size={19} aria-hidden="true" className="mt-0.5 shrink-0" style={{ color: SAGE }} />
                          <div>
                            <h4 className="mb-1 text-h4 font-semibold text-paper">{feature.title}</h4>
                            <p className="text-small text-slate-400">{feature.detail}</p>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}

                {activeTab === 'architecture' && (
                  <div className="space-y-6">
                    <div className="space-y-4">
                      <h3 className="flex items-center gap-2 text-h4 font-semibold text-paper">
                        <Layers size={16} aria-hidden="true" style={{ color: SAGE }} /> Layered by responsibility
                      </h3>
                      <div className="space-y-3">
                        {LAYERS.map((layer) => (
                          <Card key={layer.name} variant="quiet" padding="sm">
                            <p className="mb-1 text-small font-semibold text-paper">{layer.name}</p>
                            <p className="text-small text-slate-400">{layer.detail}</p>
                          </Card>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="flex items-center gap-2 text-h4 font-semibold text-paper">
                        <Database size={16} aria-hidden="true" style={{ color: SAGE }} /> Offline-first flow
                      </h3>
                      <pre className="overflow-x-auto rounded-card border border-border bg-canvas p-4 font-mono text-label tracking-normal leading-relaxed text-slate-400 sm:text-small">
                        <code>{`UI → ViewModel → Repository
├── Room           // curated places + stories, instant first paint
├── UserPlaceStore // user-added places in their own DataStore
└── Firestore      // snapshot listeners merge into Room

// listeners log errors and keep the last good UI state
// map tiles are fetched live from OpenFreeMap, not offline-downloaded`}</code>
                      </pre>
                    </div>

                    <div className="space-y-4">
                      <h3 className="flex items-center gap-2 text-h4 font-semibold text-paper">
                        <Cloud size={16} aria-hidden="true" style={{ color: SAGE }} /> Project structure
                      </h3>
                      <pre className="overflow-x-auto rounded-card border border-border bg-canvas p-4 font-mono text-label tracking-normal leading-relaxed text-slate-400 sm:text-small">
                        <code>{`app/src/main/java/com/example/avalokan/
├── MainActivity.kt          // entry, edge-to-edge, theme
├── AvalokanApp.kt           // scaffold, floating nav, NavHost
├── AvalokanApplication.kt   // Hilt + anonymous auth bootstrap
├── data/
│   ├── di/ · local/ · auth/ · firestore/
│   ├── place/ · story/ · user/ · location/
│   ├── AvalokanDatabase.kt
│   └── AvalokanMigrations.kt
└── ui/
    ├── home/ · discover/ · map/ · nearby/
    ├── addplace/ · detail/ · updates/
    ├── profile/ · settings/ · auth/
    └── components/ · navigation/ · theme/`}</code>
                      </pre>
                    </div>
                  </div>
                )}

                {activeTab === 'roadmap' && (
                  <div className="space-y-7">
                    <div className="space-y-3">
                      <h3 className="flex items-center gap-2 text-h4 font-semibold text-paper">
                        <Check size={16} aria-hidden="true" style={{ color: SAGE }} /> Implemented in 2.0
                      </h3>
                      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {ROADMAP_DONE.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 rounded-control border border-border bg-surface p-3">
                            <Check size={14} aria-hidden="true" className="mt-0.5 shrink-0" style={{ color: SAGE }} />
                            <span className="text-small leading-snug text-slate-400">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-3">
                      <h3 className="flex items-center gap-2 text-h4 font-semibold text-paper">
                        Next up
                      </h3>
                      <ul className="space-y-2.5">
                        {ROADMAP_NEXT.map((item) => (
                          <li key={item} className="flex items-start gap-3 rounded-control border border-border p-3">
                            <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: TERRA }} />
                            <span className="text-small leading-snug text-slate-400">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <CaseStudySection title="Decisions behind the cache, map, and local places">
              <p className="text-body text-slate-400">
                Avalokan&apos;s hardest problems are not only visual. They are about which source the
                interface reads, when cached data may be replaced, where user-created places belong,
                and how to remove a retired feature without leaving fragments behind. These are the
                decisions implemented in the codebase today.
              </p>
              <DecisionList decisions={avalokan?.decisions} />
            </CaseStudySection>

            <CaseStudySection title="The entities behind the app">
              <p className="text-body text-slate-400">
                Two Room tables mirror the Firestore content collections, backed by a small sync
                layer, a separate DataStore for places the user adds, and device-local preferences.
                Events are no longer an entity, collection, or screen. This is the subset that
                explains how the app is put together, not a full schema dump.
              </p>
              <DataModelTable
                entities={avalokan?.dataModel}
                caption="Avalokan Room entities, sync layer, device-local user places, and preferences"
              />
            </CaseStudySection>

            {/* Screens */}
            <ScreenshotGallery
              screenshots={SCREENS}
              onSelect={setSelectedImage}
              columns={4}
              title="Screens"
              caption="Captured on a 1080×2340 Android emulator from the 2.0 build"
            />

            {/* Design system */}
            <section className="space-y-5">
              <h2 className="text-h3 font-semibold text-paper">Design system</h2>
              <div className="flex flex-wrap gap-2">
                {PALETTE.map((color) => (
                  <div key={color.hex} className="flex items-center gap-2.5 rounded-control border border-border bg-surface px-3 py-2">
                    <span aria-hidden="true" className="h-6 w-6 rounded-control border border-border-strong" style={{ backgroundColor: color.hex }} />
                    <span className="text-small text-slate-300">{color.name}</span>
                    <span className="font-mono text-label tracking-normal text-slate-400">{color.hex}</span>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 gap-3 text-small sm:grid-cols-2">
                {[
                  { icon: Palette, k: 'Typography', v: 'Montserrat headings, Inter body' },
                  { icon: Layers, k: 'Layout', v: '8dp grid, floating bottom bar' },
                  { icon: Smartphone, k: 'Window', v: 'Edge-to-edge with correct insets' },
                  { icon: Map, k: 'Map style', v: 'Warm paper, muted greens, soft blue water, terracotta roads, forest-green labels — no POI clutter' },
                ].map((item) => (
                  <Card key={item.k} variant="quiet" padding="md">
                    <item.icon size={16} aria-hidden="true" style={{ color: SAGE }} className="mb-2" />
                    <p className="mb-1 text-small font-medium text-slate-400">{item.k}</p>
                    <p className="text-small text-slate-300">{item.v}</p>
                  </Card>
                ))}
              </div>
            </section>
          </div>

          {/* ═══ Sidebar ═══ */}
          <aside aria-label="Project details" className="space-y-6 lg:col-span-1">
            <AsideCard title="Technical stack" className="border-accent-border">
              <SpecList items={SPECS} />
            </AsideCard>

            <AsideCard title="Built with">
              <TagList items={TECH_STACK} />
            </AsideCard>

            <AsideCard title="Developer & source">
              <SpecList items={DEVELOPER} />
            </AsideCard>

            <div className="rounded-card border border-border bg-surface p-4">
              <p className="text-small font-semibold text-paper">Avalokan 2.0</p>
              <p className="mt-1 text-small leading-relaxed text-slate-400">
                Release packaging is in preparation. The public v1.0.0 build remains available on
                the GitHub releases page.
              </p>
            </div>

            <a
              href={RELEASES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-card border border-border bg-surface p-4 transition-all hover:border-border-strong"
            >
              <span className="text-small font-medium text-slate-300">Release history on GitHub</span>
              <ArrowUpRight size={16} aria-hidden="true" className="text-slate-400 transition-colors group-hover:text-paper" />
            </a>

            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-card border border-border-strong bg-surface p-4 text-small font-semibold text-slate-200 transition-all hover:border-border-strong hover:text-paper motion-safe:active:scale-[0.97]"
            >
              <Github size={16} aria-hidden="true" /> Open on GitHub
            </a>

            <a
              href={`${REPO_URL}#readme`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-card border border-border bg-surface p-4 transition-all hover:border-border-strong"
            >
              <span className="text-small font-medium text-slate-300">Read the full README</span>
              <ArrowUpRight size={16} aria-hidden="true" className="text-slate-400 transition-colors group-hover:text-paper" />
            </a>
          </aside>
        </div>

        {/* ═══ Related ═══ */}
        <section className="mt-16 border-t border-border pt-10">
          <div className="mb-6 flex items-end justify-between gap-4">
            <h2 className="text-h3 font-semibold tracking-tight text-paper">Related projects</h2>
            <Link
              to="/projects"
              className="hidden items-center gap-1 text-small font-medium transition-colors hover:gap-2 sm:inline-flex"
              style={{ color: SAGE }}
            >
              All projects <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {RELATED.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="group rounded-card border border-border bg-surface p-5 transition-all hover:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="mb-1.5 text-small text-slate-400">
                      {item.tag}
                    </p>
                    <h3 className="mb-1.5 font-semibold text-paper transition-colors group-hover:text-accent-soft">
                      {item.title}
                    </h3>
                    <p className="text-small leading-relaxed text-slate-400">{item.blurb}</p>
                  </div>
                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-slate-400 transition-all motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5 group-hover:text-paper"
                  />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </Container>

      {/* ═══ Lightbox ═══ */}
      {selectedImage && (
        <Lightbox image={selectedImage} onClose={() => setSelectedImage(null)} />
      )}
    </div>
  )
}
