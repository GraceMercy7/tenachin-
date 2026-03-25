import { Navbar } from '@/components/Navbar';
import { ScrollToTop } from '@/components/ScrollToTop';
import type { ReactNode } from 'react';

function SectionHeading({
  eyebrow,
  title,
  description
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      {eyebrow ? (
        <div className="inline-flex flex-col items-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-700">
            {eyebrow}
          </p>
          <span
            aria-hidden="true"
            className="mt-2 h-1 w-10 rounded-full bg-gradient-to-r from-sky-500 to-blue-700"
          />
        </div>
      ) : null}
      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}

function Card({
  title,
  description,
  icon
}: {
  title: string;
  description: string;
  icon: ReactNode;
}) {
  return (
    <div className="surface-md transition-transform hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white/90 hover:shadow-lg hover:shadow-slate-900/10">
      <div className="flex items-start gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-100 to-white text-sky-700">
          {icon}
        </div>
        <div>
          <h3 className="text-base font-semibold text-slate-950">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
        </div>
      </div>
    </div>
  );
}

function HeroPreview() {
  return (
    <div className="relative">
      <div aria-hidden="true" className="pointer-events-none absolute -inset-2 rounded-[2rem] bg-gradient-to-br from-sky-200/60 via-white/30 to-indigo-200/50 blur-xl" />

      <div className="relative surface p-6 hover:shadow-lg hover:shadow-slate-900/10 sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-600">
              Care coordination
            </p>
            <p className="mt-2 text-base font-semibold text-slate-950">Operational snapshot</p>
          </div>
          <div className="hidden items-center gap-2 rounded-full border border-slate-200/70 bg-white/70 px-3 py-1.5 text-xs font-semibold text-slate-700 backdrop-blur sm:flex">
            <span className="inline-flex h-2 w-2 rounded-full bg-sky-500" aria-hidden="true" />
            Live
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200/70 bg-white/70 p-4 shadow-sm shadow-slate-900/5 ring-1 ring-slate-900/5">
            <p className="text-xs font-semibold text-slate-600">Typical response</p>
            <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">&lt; 30m</p>
            <p className="mt-2 text-xs text-slate-600">Urgent cases often under 10m</p>
          </div>

          <div className="rounded-2xl border border-slate-200/70 bg-white/70 p-4 shadow-sm shadow-slate-900/5 ring-1 ring-slate-900/5">
            <p className="text-xs font-semibold text-slate-600">Channels supported</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {['App', 'Voice', 'SMS'].map((label) => (
                <span
                  key={label}
                  className="inline-flex items-center rounded-full border border-slate-200/70 bg-white/70 px-3 py-1 text-xs font-semibold text-slate-800"
                >
                  {label}
                </span>
              ))}
            </div>
            <p className="mt-2 text-xs text-slate-600">Designed for low-connectivity contexts</p>
          </div>
        </div>

        <div className="mt-5 rounded-2xl border border-slate-200/70 bg-gradient-to-b from-white/70 to-sky-50/40 p-4 shadow-sm shadow-slate-900/5 ring-1 ring-slate-900/5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-slate-700">Load trend</p>
            <p className="text-xs font-semibold text-slate-600">Last 7 days</p>
          </div>

          <div className="mt-3 h-28 w-full">
            <svg
              viewBox="0 0 480 120"
              className="h-full w-full"
              fill="none"
              aria-hidden="true"
              preserveAspectRatio="none"
            >
              <path d="M0 110H480" className="stroke-slate-200" strokeWidth="2" />
              <path
                d="M12 86C60 70 86 96 124 82C166 65 182 42 224 54C270 66 280 88 318 78C354 69 372 44 404 38C438 31 456 44 468 52"
                className="stroke-sky-600"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M12 86C60 70 86 96 124 82C166 65 182 42 224 54C270 66 280 88 318 78C354 69 372 44 404 38C438 31 456 44 468 52L468 120H12Z"
                className="fill-sky-600/10"
              />
            </svg>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3">
            {[{ k: 'Connected', v: 'Fast' }, { k: 'Follow-ups', v: 'Structured' }, { k: 'Referrals', v: 'Coordinated' }].map(
              (item) => (
              <div
                key={item.k}
                className="rounded-2xl border border-slate-200/70 bg-white/70 p-3 text-center"
              >
                <p className="text-[11px] font-semibold text-slate-600">{item.k}</p>
                <p className="mt-1 text-sm font-semibold text-slate-950">{item.v}</p>
              </div>
              )
            )}
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-slate-200/70 bg-white/60 p-4 backdrop-blur">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
            Built for real-world constraints
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Offline-friendly workflows, multilingual support, and clinician-first tooling — ready for
            community programs and national scale.
          </p>
        </div>
      </div>

      <div className="pointer-events-none absolute -bottom-6 -left-6 hidden h-24 w-24 rounded-3xl bg-sky-200/50 md:block" />
      <div className="pointer-events-none absolute -top-6 -right-6 hidden h-28 w-28 rounded-3xl bg-slate-200/60 md:block" />
    </div>
  );
}

function SectionBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute -top-40 left-1/2 h-[26rem] w-[26rem] -translate-x-1/2 rounded-full bg-sky-200/60 blur-3xl" />
      <div className="absolute -bottom-64 -right-40 h-[32rem] w-[32rem] rounded-full bg-indigo-200/55 blur-3xl" />
      <div className="absolute -bottom-56 -left-44 h-[28rem] w-[28rem] rounded-full bg-blue-100/65 blur-3xl" />
    </div>
  );
}

export default function Page() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <main>
        {/* HOME */}
        <section
          id="home"
          className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute -top-48 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-sky-200/60 blur-3xl" />
            <div className="absolute -bottom-56 -right-32 h-[30rem] w-[30rem] rounded-full bg-indigo-200/60 blur-3xl" />
            <div className="absolute -bottom-48 -left-40 h-[26rem] w-[26rem] rounded-full bg-blue-100/70 blur-3xl" />
          </div>

          <div className="relative container-app section-pad-hero">
            <div className="grid items-center gap-10 md:grid-cols-2">
              <div>
                <p className="pill">Telehealth that works in real life</p>
                <h1 className="mt-6 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                  Connect patients with{' '}
                  <span className="bg-gradient-to-r from-sky-600 to-blue-700 bg-clip-text text-transparent">
                    doctors
                  </span>{' '}
                  — quickly, safely, and inclusively.
                </h1>
                <p className="mt-6 text-base leading-relaxed text-slate-600">
                  Tenachin is a multilingual telehealth platform that brings expert-led care to
                  everyone — urban or rural, online or offline — through app, phone, or SMS.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {[
                    'Offline-friendly',
                    'Multilingual access',
                    'Clinician-first workflows'
                  ].map((chip) => (
                    <span
                      key={chip}
                      className="inline-flex items-center rounded-full border border-slate-200/70 bg-white/70 px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm shadow-slate-900/5 backdrop-blur"
                    >
                      {chip}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href="#contact"
                    className="btn-primary"
                  >
                    Request a demo
                  </a>
                  <a
                    href="#services"
                    className="btn-secondary"
                  >
                    See what we offer
                  </a>
                </div>

                <dl className="mt-10 grid grid-cols-3 gap-4 rounded-2xl border border-slate-200/70 bg-white/75 p-5 shadow-sm shadow-slate-900/5 ring-1 ring-slate-900/5 backdrop-blur">
                  <div>
                    <dt className="text-xs font-semibold text-slate-600">Availability</dt>
                    <dd className="mt-1 text-sm font-semibold text-slate-950">24/7</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-600">Access</dt>
                    <dd className="mt-1 text-sm font-semibold text-slate-950">App/Call/SMS</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-600">Languages</dt>
                    <dd className="mt-1 text-sm font-semibold text-slate-950">Multilingual</dd>
                  </div>
                </dl>
              </div>

              <HeroPreview />
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="bg-white">
          <div className="container-app section-pad">
            <SectionHeading
              eyebrow="How it works"
              title="Simple. Fast. Inclusive."
              description="Get care in minutes — designed to work across connectivity levels and languages."
            />

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              <Card
                title="Step 1: Get started"
                description="Start in the app, call for voice support, or use SMS when data is limited."
                icon={
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M12 2a7 7 0 00-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 00-7-7z"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                    <path
                      d="M12 12a3 3 0 100-6 3 3 0 000 6z"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                  </svg>
                }
              />
              <Card
                title="Step 2: Share your concern"
                description="Describe symptoms and request the right service — with referrals when available."
                icon={
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M7 8h10M7 12h6M9 20h6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M9 4h6a2 2 0 012 2v14H7V6a2 2 0 012-2z"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                  </svg>
                }
              />
              <Card
                title="Step 3: Get connected"
                description="Connect to a certified GP or specialist by video, voice, or chat — your choice."
                icon={
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M16 12a4 4 0 10-8 0"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M12 16c-4 0-7 2-7 4v2h14v-2c0-2-3-4-7-4z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M18 8h3v6h-3"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                }
              />
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section
          id="about"
          className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white"
        >
          <SectionBackdrop />
          <div className="container-app section-pad">
            <div className="grid gap-10 md:grid-cols-2 md:items-start">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">
                  About
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                  Who we are
                </h2>
                <p className="mt-5 text-base leading-relaxed text-slate-600">
                  Tenachin is built by doctors, engineers, and public health experts. We connect
                  people to trusted clinicians and help health systems deliver care faster,
                  safer, and at scale — without leaving patients behind.
                </p>

                <ul className="mt-8 space-y-3 text-sm text-slate-700">
                  {[
                    'Launched in Ethiopia. Built for Africa.',
                    'Designed for continuity: triage, consults, referrals, follow-ups.',
                    'Inclusive access: app, call center, and SMS.'
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-sky-100 text-sky-700">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <path
                            d="M20 6L9 17l-5-5"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="surface p-8">
                <h3 className="text-base font-semibold text-slate-950">What we deliver</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Patient-centered care across urgent, chronic, and mental health needs — plus
                  prescriptions, referrals, and remote specialist collaboration.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {[
                    { t: 'Secure by design', d: 'Privacy-first workflows and role-based access.' },
                    { t: 'Clinically grounded', d: 'Protocols that reflect frontline realities.' },
                    { t: 'Multi-channel', d: 'Works online and offline via app, calls, and SMS.' },
                    { t: 'Built to scale', d: 'Ready for communities, institutions, and national programs.' }
                  ].map((item) => (
                    <div
                      key={item.t}
                      className="rounded-2xl border border-slate-200/70 bg-white/70 p-4 shadow-sm shadow-slate-900/5 ring-1 ring-slate-900/5 backdrop-blur"
                    >
                      <p className="text-sm font-semibold text-slate-950">{item.t}</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.d}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section
          id="services"
          className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white"
        >
          <SectionBackdrop />
          <div className="container-app section-pad">
            <SectionHeading
              eyebrow="Services"
              title="Care delivery, workforce support, and health systems enablement"
              description="We partner with governments, NGOs, academic institutions, and private providers to deliver scalable, digitally-enabled healthcare."
            />

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <Card
                title="Service integration"
                description="Integrate with existing workflows and systems to deliver care end-to-end."
                icon={
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M8 7h8M8 12h8M8 17h8"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M6 4h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2z"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                  </svg>
                }
              />
              <Card
                title="Training & capacity building"
                description="Train clinical and digital teams to adopt tools confidently and safely."
                icon={
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M4 19h16"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M8 17V7l4-2 4 2v10"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                  </svg>
                }
              />
              <Card
                title="Research & data collaboration"
                description="Partner on research, monitoring, and evidence to guide decisions."
                icon={
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M4 19V5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M4 19h16"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M8 15l3-3 3 2 4-6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                }
              />
              <Card
                title="Technology development"
                description="Build and iterate platforms that support secure, reliable delivery."
                icon={
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M12 2l4 7-4 7-4-7 4-7z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M4 22h16"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                }
              />
              <Card
                title="Community engagement"
                description="Design with communities so solutions fit language, culture, and access needs."
                icon={
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M9 11a4 4 0 100-8 4 4 0 000 8z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M22 21v-2a4 4 0 00-3-3.87"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M16 3.13a4 4 0 010 7.75"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                }
              />
              <Card
                title="Policy & system strengthening"
                description="Support policy, governance, and sustainable digital health design."
                icon={
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M12 2l8 4v6c0 5-3.5 9.5-8 10-4.5-.5-8-5-8-10V6l8-4z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9 12l2 2 4-4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                }
              />
            </div>
          </div>
        </section>

        {/* TEAM */}
        <section
          id="team"
          className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white"
        >
          <SectionBackdrop />
          <div className="container-app section-pad">
            <SectionHeading
              eyebrow="Team"
              title="Multidisciplinary by design"
              description="Doctors, engineers, and public health experts building trustworthy care pathways — together."
            />

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { name: 'Clinical Leadership', role: 'Patient safety, protocols, specialist network' },
                { name: 'Technology', role: 'Platform reliability, security, integrations' },
                { name: 'Public Health', role: 'Programs, research, community partnerships' },
                { name: 'Operations', role: 'Call center workflows, quality monitoring' },
                { name: 'Partnerships', role: 'Government/NGO collaboration, scale-up' },
                { name: 'Support', role: 'Training, onboarding, continuous improvement' }
              ].map((member) => (
                <div
                  key={member.name}
                  className="surface-md hover:border-slate-300 hover:bg-white/90 hover:shadow-lg hover:shadow-slate-900/10"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-sky-700">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path
                          d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                        <path
                          d="M12 11a4 4 0 100-8 4 4 0 000 8z"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-950">{member.name}</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">{member.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white">
          <SectionBackdrop />
          <div className="container-app section-pad">
            <SectionHeading
              eyebrow="Testimonials"
              title="What people say about Tenachin"
              description="Real-world stories from clinicians and patients — highlighting fast connection and specialist support."
            />

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {[
                {
                  name: 'Nurse (ICU)',
                  meta: 'Remote specialist guidance',
                  text:
                    '“Through Tenachin, we connected with an expert within minutes and stabilized a high-risk patient. It strengthened teamwork and saved time.”'
                },
                {
                  name: 'Patient',
                  meta: 'Follow-up without travel',
                  text:
                    '“My follow-up care was handled from home — reminders, wound checks, and support — without risky travel back and forth.”'
                },
                {
                  name: 'Anesthesia team',
                  meta: 'Perioperative checklists',
                  text:
                    '“It feels like having a world-class perioperative team in your pocket. Clear checklists and timely consults improved outcomes.”'
                }
              ].map((t) => (
                <figure
                  key={t.name}
                  className="surface-md hover:border-slate-300 hover:bg-white/90 hover:shadow-lg hover:shadow-slate-900/10"
                >
                  <blockquote className="text-sm leading-relaxed text-slate-700">
                    {t.text}
                  </blockquote>
                  <figcaption className="mt-5">
                    <p className="text-sm font-semibold text-slate-950">{t.name}</p>
                    <p className="mt-1 text-xs text-slate-600">{t.meta}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white"
        >
          <SectionBackdrop />
          <div className="container-app section-pad">
            <SectionHeading
              eyebrow="Contact"
              title="Let’s build the future of care"
              description="Reach us directly — or connect through our channels."
            />

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <div className="surface p-8">
                <h3 className="text-base font-semibold text-slate-950">Contact details</h3>
                <dl className="mt-6 space-y-5 text-sm">
                  <div>
                    <dt className="font-semibold text-slate-900">Phone</dt>
                    <dd className="mt-1 text-slate-700">
                      <a className="hover:underline" href="tel:+251978224422">
                        +251 978 224 422
                      </a>
                      <span className="text-slate-400"> / </span>
                      <a className="hover:underline" href="tel:+251111544343">
                        +251 111 544 343
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-900">Website</dt>
                    <dd className="mt-1 text-slate-700">
                      <a
                        className="hover:underline"
                        href="https://tenachin.org"
                        target="_blank"
                        rel="noreferrer"
                      >
                        tenachin.org
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-900">Email</dt>
                    <dd className="mt-1 text-slate-700">
                      <a className="hover:underline" href="mailto:hello@tenachin.org">
                        hello@tenachin.org
                      </a>
                      <span className="text-slate-400"> · </span>
                      <a className="hover:underline" href="mailto:info@tenachin.org">
                        info@tenachin.org
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-900">Office</dt>
                    <dd className="mt-1 text-slate-700">
                      Addis Ababa, 6 Kilo — International Leadership Institute Building, Office 511
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="surface p-8">
                <h3 className="text-base font-semibold text-slate-950">Social media</h3>
                <p className="mt-2 text-sm text-slate-600">
                  Follow updates and announcements.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {[
                    { label: 'Facebook', href: '#' },
                    { label: 'Telegram', href: '#' },
                    { label: 'WhatsApp', href: '#' },
                    { label: 'TikTok', href: '#' },
                    { label: 'YouTube', href: '#' },
                    { label: 'LinkedIn', href: '#' }
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      className="rounded-2xl border border-slate-200/80 bg-white/70 px-4 py-3 text-center text-sm font-semibold text-slate-800 shadow-sm shadow-slate-900/5 backdrop-blur transition hover:bg-white hover:border-slate-300"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>

                <div className="mt-8 rounded-2xl border border-sky-200/60 bg-sky-50/70 p-5 backdrop-blur">
                  <p className="text-sm font-semibold text-slate-950">Partnerships</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700">
                    For collaboration with governments, NGOs, hospitals, or academic institutions,
                    email{' '}
                    <a className="font-semibold text-sky-700 hover:underline" href="mailto:partnerships@tenachin.org">
                      partnerships@tenachin.org
                    </a>
                    .
                  </p>
                </div>
              </div>
            </div>

            <footer className="mt-12 border-t border-slate-200 pt-8 text-center text-xs text-slate-500">
              © {new Date().getFullYear()} Tenachin. All rights reserved.
            </footer>
          </div>
        </section>
      </main>

      <ScrollToTop />
    </div>
  );
}
