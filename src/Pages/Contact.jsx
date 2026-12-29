import { useState, useRef, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Github, Linkedin, MapPin, ArrowUpRight, ArrowRight } from 'lucide-react';
import emailjs from '@emailjs/browser';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import SEO from '../Components/SEO';
import BackgroundFX from '../Components/BackgroundFX';
import PageHeader from '../Components/PageHeader';
import Container from '../Components/ui/Container';
import { SITE, SOCIAL } from '../content/site';

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const CONTACT_CHANNELS = [
  {
    icon: Mail,
    label: 'Email',
    value: SITE.email,
    hint: 'Best way to reach me',
    href: `mailto:${SITE.email}`,
    external: false,
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/SamratVsn',
    hint: 'Source code and releases',
    href: 'https://github.com/SamratVsn',
    external: true,
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/samratvsn',
    hint: 'Connect professionally',
    href: 'https://www.linkedin.com/in/samratvsn/',
    external: true,
  },
];

const EMAILJS_CONFIGURED = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

const FORM_FIELD_CLASS =
  'min-h-11 w-full rounded-control border border-border-control bg-canvas px-3.5 py-2.5 text-body text-paper placeholder:text-slate-500 transition-colors focus:border-accent-soft focus:outline-none focus:ring-2 focus:ring-accent-soft/40';

const LABEL_CLASS = 'mb-2 block text-small font-medium text-slate-400';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '', website: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(null);
  const [invalid, setInvalid] = useState({});

  const mountedRef = useRef(true);
  const feedbackTimerRef = useRef(null);
  const formDataRef = useRef(formData);

  useEffect(() => {
    formDataRef.current = formData;
  }, [formData]);

  useEffect(() => {
    return () => {
      mountedRef.current = false;
      if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    };
  }, []);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear a field's error as soon as the visitor edits it, so the message
    // does not linger while the corrected value is being typed.
    setInvalid(prev => (prev[name] ? { ...prev, [name]: undefined } : prev));
  }, []);

  const validate = useCallback(() => {
    const current = formDataRef.current;
    const next = {};
    if (!current.name.trim()) next.name = 'Enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(current.email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (!current.message.trim()) next.message = 'Write a short message.';
    return next;
  }, []);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();

    // Honeypot: real visitors never fill this off-screen field. Pretend the
    // message succeeded so bots get no signal and no EmailJS request is made.
    if (formDataRef.current.website) {
      setSending(false);
      setSent(true);
      return;
    }

    // Validate here rather than relying on the browser's native tooltips, so
    // every error is rendered once, associated with its field via
    // aria-describedby, and announced through the live status region.
    const next = validate();
    setInvalid(next);
    if (Object.keys(next).length) {
      setSending(false);
      return;
    }

    setError(null);
    if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);

    // Preflight: if the EmailJS build config is missing, fail fast and send the
    // visitor to the direct email fallback instead of a guaranteed error.
    if (!EMAILJS_CONFIGURED) {
      setSending(false);
      setError(
        'The contact form is not configured right now. Please email me directly.'
      );
      return;
    }

    setSending(true);

    const { name, email, message } = formDataRef.current;
    const payload = { name, email, message, time: new Date().toLocaleString() };
    emailjs.send(SERVICE_ID, TEMPLATE_ID, payload, { publicKey: PUBLIC_KEY })
      .then(() => {
        if (!mountedRef.current) return;
        setSending(false);
        setSent(true);
        setFormData({ name: '', email: '', message: '', website: '' });

        if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
        feedbackTimerRef.current = setTimeout(() => {
          if (mountedRef.current) setSent(false);
        }, 5000);
      })
      .catch((err) => {
        console.error('EmailJS error:', err);
        if (!mountedRef.current) return;
        setSending(false);
        setError('Message failed to send. Please try again or email directly.');

        if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
        feedbackTimerRef.current = setTimeout(() => {
          if (mountedRef.current) setError(null);
        }, 5000);
      });
  }, [validate]);

  const title = 'Contact Samrat Parajuli | Software & Android Engineer';
  const description =
    'Get in touch with Samrat Parajuli (SamratVsn), a software and Android engineer and Computer Engineering student at NCE (IOE, Lalitpur) — open to Android, Flutter, and Kotlin backend work, projects, and collaboration.';

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-canvas text-slate-300 selection:bg-accent/20 selection:text-paper">
      <SEO
        title={title}
        description={description}
        ogUrl={`${SITE.origin}/contact`}
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            '@id': `${SITE.origin}/contact#webpage`,
            url: `${SITE.origin}/contact`,
            name: title,
            description,
            isPartOf: { '@id': `${SITE.origin}/#website` },
            about: { '@id': `${SITE.origin}/#person` },
            mainEntity: {
              '@type': 'Person',
              '@id': `${SITE.origin}/#person`,
              name: SITE.name,
              email: `mailto:${SITE.email}`,
              url: SITE.url,
              sameAs: SOCIAL.map((item) => item.href),
            },
          },
        ]}
      />

      <Header />
      <BackgroundFX />

      <main id="main-content" className="relative pb-20 pt-10 sm:pt-14">
        <Container>
          <PageHeader
            title="Let's build something resilient."
            description="Have an Android, Flutter, or Kotlin backend project, or an idea worth building? Send a note below. I read everything and reply when I can."
          />

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">

            {/* LEFT — Direct channels */}
            <div className="min-w-0">
              <ul className="border-t border-border">
                {CONTACT_CHANNELS.map((channel) => (
                  <li key={channel.label} className="border-b border-border">
                    <a
                      href={channel.href}
                      {...(channel.external
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      className="group flex min-h-11 items-center gap-3 py-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-control border border-border bg-surface text-slate-400 transition-colors group-hover:border-accent-border group-hover:text-accent-text">
                        <channel.icon size={15} aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-small text-slate-500">
                          {channel.label}
                        </span>
                        <span className="mt-0.5 block truncate text-small font-medium text-paper transition-colors group-hover:text-accent-text">
                          {channel.value}
                        </span>
                      </span>
                      <ArrowUpRight
                        size={15}
                        aria-hidden="true"
                        className="shrink-0 text-slate-500 transition-colors group-hover:text-accent-text"
                      />
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex items-start gap-3">
                <MapPin size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-steel" />
                <div>
                  <p className="text-small font-medium text-paper">Lalitpur, Nepal</p>
                  <p className="mt-0.5 text-small text-slate-500">
                    Open to remote work and collaboration.
                  </p>
                </div>
              </div>

            </div>

            {/* RIGHT — Form */}
            <div className="min-w-0">
              <div className="rounded-panel border border-border bg-surface p-6 sm:p-8">
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <p role="status" aria-live="polite" className="sr-only">
                    {sending ? 'Sending your message.' : ''}
                  </p>

                  {/* Honeypot field — visually hidden and skipped by keyboard tab order. */}
                  <div className="sr-only">
                    <label htmlFor="website">Website</label>
                    <input
                      id="website"
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.website}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className={LABEL_CLASS}>
                        Your name
                      </label>
                      <input
                        id="name"
                        type="text"
                        name="name"
                        autoComplete="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        aria-invalid={invalid.name ? 'true' : undefined}
                        aria-describedby={invalid.name ? 'name-error' : undefined}
                        placeholder="Your name"
                        className={FORM_FIELD_CLASS}
                      />
                      {invalid.name && (
                        <p id="name-error" className="mt-2 text-small text-red-300">
                          {invalid.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className={LABEL_CLASS}>
                        Your email
                      </label>
                      <input
                        id="email"
                        type="email"
                        name="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        aria-invalid={invalid.email ? 'true' : undefined}
                        aria-describedby={invalid.email ? 'email-error' : undefined}
                        placeholder="you@example.com"
                        className={FORM_FIELD_CLASS}
                      />
                      {invalid.email && (
                        <p id="email-error" className="mt-2 text-small text-red-300">
                          {invalid.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className={LABEL_CLASS}>
                      What&apos;s on your mind?
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="6"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      aria-invalid={invalid.message ? 'true' : undefined}
                      aria-describedby={invalid.message ? 'message-error' : undefined}
                      placeholder="Tell me about the project, the role, or just say hello."
                      className={`${FORM_FIELD_CLASS} resize-none`}
                    />
                    {invalid.message && (
                      <p id="message-error" className="mt-2 text-small text-red-300">
                        {invalid.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-4 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-small text-slate-500">
                      No newsletter. No follow-up sequence. Messages are delivered
                      via EmailJS — see the{' '}
                      <Link
                        to="/privacy"
                        className="rounded-control text-slate-400 underline decoration-border-strong underline-offset-2 transition-colors hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
                      >
                        Privacy Policy
                      </Link>
                      .
                    </p>
                    <button
                      type="submit"
                      disabled={sending}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-control bg-accent px-5 text-small font-semibold text-ink transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft disabled:pointer-events-none disabled:opacity-60"
                    >
                      {sending ? 'Sending…' : 'Send message'}
                      {!sending && <ArrowRight size={15} aria-hidden="true" />}
                    </button>
                  </div>

                  {sent && (
                    <div
                      role="status"
                      aria-live="polite"
                      className="rounded-control border border-accent-border bg-accent-muted p-4"
                    >
                      <p className="text-small font-medium text-accent-text">
                        Message sent. Thank you.
                      </p>
                      <p className="mt-1 text-small text-slate-400">
                        I&apos;ll get back to you soon.
                      </p>
                    </div>
                  )}

                  {error && (
                    <div
                      role="alert"
                      className="rounded-control border border-red-900/40 bg-red-950/30 p-4"
                    >
                      <p className="text-small font-medium text-red-300">
                        {error}
                      </p>
                      <p className="mt-1 text-small text-slate-400">
                        You can also email{' '}
                        <a
                          href={`mailto:${SITE.email}`}
                          className="rounded-control text-accent-text underline decoration-accent-border underline-offset-2 hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
                        >
                          {SITE.email}
                        </a>
                        .
                      </p>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>

          {/* Bottom note */}
          <div className="mt-16 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-measure text-small leading-relaxed text-slate-400">
              Prefer email? Write to{' '}
              <a
                href={`mailto:${SITE.email}`}
                className="rounded-control font-medium text-paper underline decoration-border-strong underline-offset-2 transition-colors hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
              >
                {SITE.email}
              </a>{' '}
              and I&apos;ll reply from there.
            </p>
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-control text-small font-medium text-slate-300 transition-colors hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
            >
              <Mail size={14} aria-hidden="true" />
              Email me directly
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
