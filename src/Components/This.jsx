import { useState } from 'react'
import { Code2, Palette, Zap, Layout, ArrowUpRight } from 'lucide-react'
import SEO from './SEO'
import CaseStudyLayout from './case-study/CaseStudyLayout'
import CaseStudyTabs from './case-study/CaseStudyTabs'
import CaseStudySection from './case-study/CaseStudySection'
import Card from './ui/Card'
import Button from './ui/Button'

const TECH_STACK = [
  { icon: Code2, name: 'React 19 + Vite 7', detail: 'Component architecture, prerendered static HTML, and hydrated routes' },
  { icon: Palette, name: 'Tailwind CSS 4', detail: 'Deep Royal Blue & Nordic Steel design tokens with audited contrast' },
  { icon: Layout, name: 'React Router 7', detail: 'Nested case-study routes, hash anchors, and a static 404 page' },
  { icon: Zap, name: 'Cloudflare', detail: 'Static asset hosting with explicit cache, security, and redirect rules' },
]

const TABS = [
  { id: 'about', label: 'About' },
  { id: 'tech', label: 'Tech' },
  { id: 'features', label: 'Features' },
]

export default function This() {
  const [activeTab, setActiveTab] = useState('about')

  return (
    <>
      <SEO
        title="How This Portfolio Is Built | Samrat Parajuli"
        description="This portfolio website built with React, Vite, and Tailwind CSS. Explore the architecture and design philosophy behind samratparajuli.com."
        ogUrl="https://samratparajuli.com/projects/this"
        ogType="website"
        imageAlt="Developer portfolio built with React and Vite by Samrat Parajuli"
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://samratparajuli.com/' },
              { '@type': 'ListItem', position: 2, name: 'Projects', item: 'https://samratparajuli.com/projects' },
              { '@type': 'ListItem', position: 3, name: 'This Portfolio', item: 'https://samratparajuli.com/projects/this' },
            ],
          },
          {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            '@id': 'https://samratparajuli.com/projects/this#app',
            name: 'Developer Portfolio',
            applicationCategory: 'WebApplication',
            operatingSystem: 'Web',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
            description: 'This portfolio website built with React, Vite, and Tailwind CSS. Explore the architecture and design philosophy behind samratparajuli.com.',
            url: 'https://samratparajuli.com/',
            codeRepository: 'https://github.com/SamratVsn/devPortfoli0',
            author: { '@id': 'https://samratparajuli.com/#person' },
          },
        ]}
      />

      <CaseStudyLayout
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'Projects', to: '/projects' },
          { label: 'This Portfolio' },
        ]}
        title="A restrained portfolio engineered for clarity."
        summary="A prerendered React and Vite site built around a Deep Royal Blue and Nordic Steel palette, honest case studies, and performance budgets enforced in CI."
        actions={[
          {
            href: 'https://github.com/SamratVsn/devPortfoli0',
            label: 'View Full Source',
            icon: ArrowUpRight,
            primary: true,
          },
        ]}
      >
        <CaseStudyTabs tabs={TABS} active={activeTab} onChange={setActiveTab} />

        {activeTab === 'about' && (
          <div className="space-y-10">
            <CaseStudySection title="Design Philosophy">
              <p className="max-w-2xl text-pretty text-body text-slate-400">
                The core goal is a low-friction portfolio that stays readable. Every route is prerendered
                to static HTML, then hydrated on the client, so search crawlers and visitors get real
                markup without waiting on JavaScript. The palette is fixed to Deep Royal Blue and Nordic
                Steel, with contrast audited in CI so hierarchy never depends on guesswork.
              </p>
            </CaseStudySection>

            <CaseStudySection title="User Experience Flow">
              <div className="space-y-3">
                {[
                  { num: '01', text: 'Router Entry Point Initialization' },
                  { num: '02', text: 'Lazy Load Assets & Components' },
                  { num: '03', text: 'Viewport Synchronization & State Management' },
                  { num: '04', text: 'Smooth Transitions & Animations' },
                ].map((item) => (
                  <div key={item.num} className="flex items-start gap-4">
                    <span className="text-small font-semibold tabular-nums text-slate-500">{item.num}</span>
                    <p className="pt-0.5 text-small text-slate-400">{item.text}</p>
                  </div>
                ))}
              </div>
            </CaseStudySection>
          </div>
        )}

        {activeTab === 'tech' && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {TECH_STACK.map((tech) => (
              <Card key={tech.name} interactive>
                <div className="flex items-start gap-4">
                  <div className="rounded-control bg-elevated p-2 text-slate-400">
                    <tech.icon size={24} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="mb-1 text-h4 font-semibold text-paper">{tech.name}</h3>
                    <p className="text-small text-slate-400">{tech.detail}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {activeTab === 'features' && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {[
              { title: 'Static-first routing', detail: 'Every route is prerendered to HTML with a matching 404 page; React Router hydrates in place and handles hash anchors.' },
              { title: 'Restrained motion', detail: 'CSS-only entrance and route feedback that collapses under prefers-reduced-motion, with Framer Motion kept off the home page bundle.' },
              { title: 'Responsive design', detail: 'A fluid layout built on shared section, container, and typography primitives that adapts from mobile to ultrawide.' },
              { title: 'Accessible palette', detail: 'Fixed Deep Royal Blue and Nordic Steel tokens with verified WCAG AA contrast for text, controls, and states.' },
            ].map((feat, i) => (
              <Card key={feat.title} interactive>
                <p className="mb-3 text-small font-medium text-slate-500">
                  Feature {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="mb-2 text-h4 font-semibold text-paper">{feat.title}</h3>
                <p className="text-small text-slate-400">{feat.detail}</p>
              </Card>
            ))}
          </div>
        )}

        <CaseStudySection
          title="Interested in the architecture?"
          className="border-t border-border pt-12"
        >
          <p className="max-w-measure text-body text-slate-400">
            This codebase covers prerendering, hydration, SEO schema, performance budgets, and a Cloudflare
            static deployment. Feel free to explore the source and architecture.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              href="https://github.com/SamratVsn/devPortfoli0"
              variant="primary"
            >
              View Full Source <ArrowUpRight size={15} aria-hidden="true" />
            </Button>
            <Button to="/contact" variant="secondary">
              Get in Touch
            </Button>
          </div>
        </CaseStudySection>
      </CaseStudyLayout>
    </>
  )
}
