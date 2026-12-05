import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Check,
  ShieldCheck,
  Building2,
  Zap,
  Wind,
  Droplets,
  Flame,
  Cpu,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FIRM_DETAILS,
  IMAGES,
  INTRO_DATA,
  FOUNDER_DATA,
  SERVICE_CATEGORIES,
  SECTOR_PROFILES,
} from '../data/mescommData';
import { useRouter, RoutePath } from '../context/RouterContext';
import { ResilientImage } from '../components/ResilientImage';
import { RevealBlock } from '../components/MotionPrimitives';
import { MarqueeStrip } from '../components/MarqueeStrip';

const HERO_SLIDES = [
  {
    id: 'mep-skyline',
    image: IMAGES.heroSkyline,
    alt: 'Modern sustainable commercial tower with solar rooftop arrays and landscaped courtyard',
    kicker: 'PEC CONSULT/2813 · Karachi, Pakistan',
    headline: 'Reliable Engineering Excellence',
    description:
      'Independent MEP, Fire Protection, ELV & Structural consultancy from design to supervision.',
    ctaLabel: 'Request Proposal',
    ctaPath: '/contact' as RoutePath,
  },
  {
    id: 'power-substation',
    image: IMAGES.powerSubstation,
    alt: 'Medium-voltage electrical substation and power distribution infrastructure',
    kicker: 'Power & Infrastructure · Up to 8 MW',
    headline: 'Power Distribution & Utility Networks',
    description:
      '160-acre masterplans, campus microgrids, and electrical audits across Pakistan & UAE.',
    ctaLabel: 'Explore Infrastructure',
    ctaPath: '/projects/infrastructure' as RoutePath,
  },
  {
    id: 'hvac-mechanical',
    image: IMAGES.hvacPlant,
    alt: 'Central chilled-water HVAC plant room and insulated mechanical piping',
    kicker: 'Industrial & Commercial MEP',
    headline: 'Precision HVAC & Life-Safety Systems',
    description:
      'Energy-efficient chilled water, plumbing, and fire systems engineered under one window.',
    ctaLabel: 'Explore Services',
    ctaPath: '/services' as RoutePath,
  },
];

const METRICS = [
  {
    value: '28+ Years',
    label: 'Principal Experience',
    detail: 'Power, MEP, ELV & civil leadership',
    route: '/leadership/founder-ceo' as RoutePath,
  },
  {
    value: '52+ Projects',
    label: 'Delivered Works',
    detail: 'Masterplans, factories & audits',
    route: '/projects' as RoutePath,
  },
  {
    value: '12 Services',
    label: 'Core Disciplines',
    detail: 'MEP, Fire, Structure, Solar & BIM',
    route: '/services' as RoutePath,
  },
  {
    value: 'PEC 2813',
    label: 'Licensed Consultancy',
    detail: `CONSULT/2813 · SECP ${FIRM_DETAILS.secpCin}`,
    route: '/registrations' as RoutePath,
  },
];

const PROJECT_HIGHLIGHT_SLIDES = [
  {
    id: 'fc-college',
    image: IMAGES.campusHealthcare,
    alt: 'University campus academic building and landscaped courtyard',
    tag: 'Education · Lahore · 160 Acres',
    title: 'Forman Christian College',
    summary:
      'Complete MV/LV, street lighting, telecom, 5 MW powerhouse, and academic block MEP & structure.',
    route: '/projects/education' as RoutePath,
  },
  {
    id: 'metromax-cluster',
    image: IMAGES.solarIndustrial,
    alt: 'Industrial manufacturing and cold storage complex with rooftop solar arrays',
    tag: 'Industrial · Karachi · 550K+ Sft.',
    title: 'Metromax KCIP & Industrial',
    summary:
      'MEP design across Metromax (180K Sft.), Matver Warehouse (125K Sft.), and Kala Kola Factory.',
    route: '/projects/buildings' as RoutePath,
  },
  {
    id: 'abu-dhabi-pso',
    image: IMAGES.powerSubstation,
    alt: 'Power distribution substation and utility corridor',
    tag: 'Infrastructure & Audits · PK & UAE',
    title: 'Abu Dhabi Palace & PSO Audits',
    summary:
      '120-acre dry utilities & 8 MW powerhouse, Fujaira Park UAE, and 23 PSO terminal audits.',
    route: '/projects/audits-reviews' as RoutePath,
  },
];

const CLIENT_MARQUEE_ITEMS = [
  'Pakistan State Oil (23 Terminals)',
  'Forman Christian College (160 Acres)',
  'Abu Dhabi Palace (8 MW)',
  'NED University',
  'Pioneer Cement (160 Acres)',
  'Metromax KCIP (180,000 Sft.)',
  'Fujaira Park UAE (60 Acres)',
  'Gwadar Creek City (110 Acres)',
  'ADB Sindh Schools',
  'Coldware Industries',
  'NESPAK · EA Consulting · GATRON',
];

const DISCIPLINE_ICONS = [Wind, Zap, Droplets, Flame, Cpu, Building2];

export function HomePage() {
  const { navigate } = useRouter();
  const [heroIdx, setHeroIdx] = useState(0);
  const [activeMetricIdx, setActiveMetricIdx] = useState(0);
  const [servicePage, setServicePage] = useState(0);
  const [servicePaused, setServicePaused] = useState(false);

  const servicePagesCount = Math.ceil(SERVICE_CATEGORIES.length / 3);

  useEffect(() => {
    const heroTimer = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(heroTimer);
  }, []);

  useEffect(() => {
    const metricTimer = setInterval(() => {
      setActiveMetricIdx((prev) => (prev + 1) % METRICS.length);
    }, 3000);
    return () => clearInterval(metricTimer);
  }, []);

  useEffect(() => {
    if (servicePaused) return;
    const srvTimer = setInterval(() => {
      setServicePage((prev) => (prev + 1) % servicePagesCount);
    }, 5200);
    return () => clearInterval(srvTimer);
  }, [servicePaused, servicePagesCount]);

  const activeSlide = HERO_SLIDES[heroIdx];
  const visibleServices = SERVICE_CATEGORIES.slice(servicePage * 3, servicePage * 3 + 3);

  return (
    <div>
      {/* 1. Full-Width Interactive Hero Banner (Compact copy, larger headline) */}
      <section className="relative w-full min-h-[440px] sm:min-h-[540px] lg:min-h-[590px] bg-[#071A11] text-white overflow-hidden flex items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <ResilientImage
              src={activeSlide.image}
              alt={activeSlide.alt}
              className="w-full h-full object-cover object-center"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(95deg, rgba(7,26,17,0.94) 0%, rgba(11,46,30,0.82) 55%, rgba(7,26,17,0.55) 100%)',
              }}
            />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20">
          <div className="max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="text-xs font-semibold text-white/85 tracking-wide mb-2.5">
                  {activeSlide.kicker}
                </p>
                <h1 className="font-display text-3xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-white leading-[1.08]">
                  {activeSlide.headline}
                </h1>
                <p className="mt-3.5 text-sm sm:text-base text-white/90 leading-relaxed max-w-xl">
                  {activeSlide.description}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => navigate(activeSlide.ctaPath)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-lg bg-white text-[#0B2E1E] hover:bg-[#0B4F30] hover:text-white text-sm font-bold transition-colors duration-200 whitespace-nowrap shrink-0"
                  >
                    <span>{activeSlide.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/about-us')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 sm:py-3 rounded-lg border border-white/40 hover:border-white hover:bg-white hover:text-[#0B2E1E] text-white text-sm font-semibold transition-colors duration-200 whitespace-nowrap shrink-0"
                  >
                    <span>About Us</span>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex items-center gap-4">
              <div className="flex items-center gap-2" role="tablist" aria-label="Hero banner slides">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === heroIdx}
                    aria-label={`Slide ${idx + 1}: ${s.headline}`}
                    onClick={() => setHeroIdx(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === heroIdx ? 'w-10 bg-white' : 'w-4 bg-white/35 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-1.5 ml-2">
                <button
                  type="button"
                  onClick={() =>
                    setHeroIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                  }
                  aria-label="Previous slide"
                  className="p-2 rounded-md border border-white/30 text-white hover:bg-white hover:text-[#0B2E1E] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
                  aria-label="Next slide"
                  className="p-2 rounded-md border border-white/30 text-white hover:bg-white hover:text-[#0B2E1E] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Continuous Engineering Marquee */}
      <MarqueeStrip />

      {/* 3. Single-Line Metrics Strip (Zero wrapping, crisp hover inversion) */}
      <section className="py-10 sm:py-12 bg-white border-b border-[#DCE5DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {METRICS.map((metric, idx) => {
              const isHighlighted = activeMetricIdx === idx;
              return (
                <button
                  key={metric.label}
                  type="button"
                  onMouseEnter={() => setActiveMetricIdx(idx)}
                  onClick={() => navigate(metric.route)}
                  className={`group text-left p-5 sm:p-6 rounded-2xl border transition-all duration-300 ${
                    isHighlighted
                      ? 'bg-[#0B4F30] border-[#0B4F30] text-white shadow-md -translate-y-0.5'
                      : 'bg-[#F8FAF9] border-[#DCE5DF] text-[#0B2E1E] hover:bg-[#0B4F30] hover:border-[#0B4F30] hover:text-white'
                  }`}
                >
                  <p
                    className={`font-mono text-2xl xl:text-[28px] font-bold tabular-nums whitespace-nowrap transition-colors ${
                      isHighlighted ? 'text-white' : 'text-[#0B4F30] group-hover:text-white'
                    }`}
                  >
                    {metric.value}
                  </p>
                  <p
                    className={`font-display text-sm font-bold mt-2 whitespace-nowrap transition-colors ${
                      isHighlighted ? 'text-white' : 'text-[#0B2E1E] group-hover:text-white'
                    }`}
                  >
                    {metric.label}
                  </p>
                  <p
                    className={`text-xs mt-1 whitespace-nowrap truncate transition-colors ${
                      isHighlighted
                        ? 'text-white/90'
                        : 'text-[#4A6154] group-hover:text-white/90'
                    }`}
                  >
                    {metric.detail}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Independence & 6 Disciplines (2 Columns x 3 Rows so EVERY label stays on 1 single line) */}
      <section className="py-14 lg:py-20 bg-[#F8FAF9] bg-engineering-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <RevealBlock
            direction="left"
            className="lg:col-span-6 bg-white border border-[#DCE5DF] rounded-2xl p-6 sm:p-9 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#0B4F30] mb-1.5">
                Independent Consultancy
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2E1E] tracking-tight">
                Unbiased Engineering Under One Window
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#4A6154] leading-relaxed">
                Detached from contractors, manufacturers, and banks—devoted solely to representing our clients’ best interests.
              </p>

              {/* 2 Columns x 3 Rows -> zero wrapping on Fire Protection & Communication / ELV */}
              <div className="mt-6 pt-6 border-t border-[#E6EEE9] grid grid-cols-1 sm:grid-cols-2 gap-3">
                {INTRO_DATA.disciplines.map((disc, idx) => {
                  const Icon = DISCIPLINE_ICONS[idx % DISCIPLINE_ICONS.length];
                  return (
                    <div
                      key={disc}
                      className="flex items-center gap-2.5 px-3.5 py-3 rounded-xl bg-[#F8FAF9] hover:bg-[#0B4F30] text-[#0B2E1E] hover:text-white border border-[#E6EEE9] hover:border-[#0B4F30] transition-colors duration-200 text-sm font-semibold whitespace-nowrap"
                    >
                      <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{disc}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate('/about-us')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B4F30] hover:bg-[#11663E] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>About Us</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/registrations')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#DCE5DF] hover:bg-[#0B4F30] hover:text-white hover:border-[#0B4F30] text-[#0B2E1E] text-sm font-medium transition-colors whitespace-nowrap"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Licenses</span>
              </button>
            </div>
          </RevealBlock>

          <RevealBlock direction="right" className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] sm:min-h-[360px] rounded-2xl overflow-hidden border border-[#DCE5DF]">
              <ResilientImage
                src={IMAGES.bimStructure}
                alt="MESCOMM engineering workstation displaying 3D BIM model"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071A11]/95 via-[#071A11]/70 to-transparent p-6 sm:p-8 text-white">
                <p className="text-xs font-semibold text-white/90 mb-1">
                  Standardized Philosophy
                </p>
                <p className="font-display text-lg sm:text-xl font-semibold text-white">
                  Feasibility &middot; 3D BIM &middot; Tender BOQs &middot; Site QA/QC
                </p>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* 5. Auto-Sliding Services Carousel */}
      <section
        className="py-14 lg:py-20 bg-white border-y border-[#DCE5DF]"
        onMouseEnter={() => setServicePaused(true)}
        onMouseLeave={() => setServicePaused(false)}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <RevealBlock direction="left">
              <p className="text-xs font-semibold tracking-wide text-[#0B4F30] mb-1.5">
                Engineering Services
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0B2E1E] tracking-tight">
                Twelve Specialized Disciplines
              </h2>
            </RevealBlock>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setServicePage((prev) => (prev - 1 + servicePagesCount) % servicePagesCount)
                  }
                  aria-label="Previous services slide"
                  className="p-2 rounded-lg border border-[#DCE5DF] hover:bg-[#0B4F30] hover:text-white hover:border-[#0B4F30] text-[#0B2E1E] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setServicePage((prev) => (prev + 1) % servicePagesCount)}
                  aria-label="Next services slide"
                  className="p-2 rounded-lg border border-[#DCE5DF] hover:bg-[#0B4F30] hover:text-white hover:border-[#0B4F30] text-[#0B2E1E] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => navigate('/services')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B4F30] hover:underline whitespace-nowrap shrink-0 ml-1"
              >
                <span>All 12 Pages</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={servicePage}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {visibleServices.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => navigate(service.routePath as RoutePath)}
                  className="group text-left bg-[#F8FAF9] hover:bg-[#0B4F30] border border-[#DCE5DF] hover:border-[#0B4F30] rounded-2xl p-6 sm:p-7 transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-xs font-bold text-[#0B4F30] group-hover:text-white tabular-nums transition-colors">
                        {service.number}.
                      </span>
                      <span className="text-xs text-[#556B5E] group-hover:text-white/80 tabular-nums transition-colors">
                        {service.items.length} scopes
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#0B2E1E] group-hover:text-white mb-2 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4A6154] group-hover:text-white/90 leading-relaxed mb-4 transition-colors line-clamp-2">
                      {service.summary}
                    </p>
                    <ul className="space-y-1.5 pt-4 border-t border-[#E6EEE9] group-hover:border-white/20 transition-colors">
                      {service.items.slice(0, 4).map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-[#33483D] group-hover:text-white/90 transition-colors"
                        >
                          <Check className="w-3.5 h-3.5 text-[#0B4F30] group-hover:text-white shrink-0 mt-0.5 transition-colors" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B4F30] group-hover:text-white transition-colors">
                    <span>View Scope</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex items-center justify-center gap-2">
            {Array.from({ length: servicePagesCount }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Service slide ${idx + 1}`}
                onClick={() => setServicePage(idx)}
                className={`h-2 rounded-full transition-all duration-200 ${
                  servicePage === idx ? 'w-8 bg-[#0B4F30]' : 'w-2 bg-[#CBD8D0] hover:bg-[#0B4F30]/50'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Signature Projects + Auto-Scrolling Clients Marquee */}
      <section className="py-14 lg:py-20 bg-[#F8FAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <RevealBlock direction="left">
              <p className="text-xs font-semibold tracking-wide text-[#0B4F30] mb-1.5">
                Track Record
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0B2E1E] tracking-tight">
                Signature Projects
              </h2>
            </RevealBlock>
            <RevealBlock direction="right" className="flex flex-wrap gap-2">
              {[
                { label: 'Infrastructure (12)', path: '/projects/infrastructure' as RoutePath },
                { label: 'Buildings (12)', path: '/projects/buildings' as RoutePath },
                { label: 'Audits (13)', path: '/projects/audits-reviews' as RoutePath },
                { label: 'All Projects', path: '/projects' as RoutePath },
              ].map((btn) => (
                <button
                  key={btn.path}
                  type="button"
                  onClick={() => navigate(btn.path)}
                  className="px-3.5 py-2 rounded-lg bg-white border border-[#DCE5DF] hover:bg-[#0B4F30] hover:text-white hover:border-[#0B4F30] text-xs font-semibold text-[#0B2E1E] transition-colors whitespace-nowrap"
                >
                  {btn.label}
                </button>
              ))}
            </RevealBlock>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PROJECT_HIGHLIGHT_SLIDES.map((proj, idx) => (
              <RevealBlock
                key={proj.id}
                direction={idx === 0 ? 'left' : idx === 2 ? 'right' : 'up'}
                className="group bg-white hover:bg-[#0B4F30] border border-[#DCE5DF] hover:border-[#0B4F30] rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-200"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden">
                    <ResilientImage
                      src={proj.image}
                      alt={proj.alt}
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-medium text-[#556B5E] group-hover:text-white/85 mb-1.5 transition-colors">
                      {proj.tag}
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#0B2E1E] group-hover:text-white mb-2 transition-colors">
                      {proj.title}
                    </h3>
                    <p className="text-sm text-[#4A6154] group-hover:text-white/90 leading-relaxed transition-colors">
                      {proj.summary}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => navigate(proj.route)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B4F30] group-hover:text-white transition-colors"
                  >
                    <span>Explore Portfolio</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>

        {/* Continuous Sliding Clients & Benchmarks Marquee */}
        <div className="mt-10 w-full overflow-hidden bg-white border-y border-[#DCE5DF] py-3.5">
          <div className="animate-marquee items-center">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center shrink-0">
                {CLIENT_MARQUEE_ITEMS.map((item, idx) => (
                  <button
                    key={`${dup}-${idx}`}
                    type="button"
                    onClick={() => navigate('/projects')}
                    className="mx-2.5 px-4 py-2 rounded-lg bg-[#F8FAF9] hover:bg-[#0B4F30] border border-[#DCE5DF] hover:border-[#0B4F30] text-xs font-mono font-medium text-[#0B2E1E] hover:text-white transition-colors whitespace-nowrap"
                  >
                    {item}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Leadership & Six Sectors */}
      <section className="py-14 lg:py-20 bg-white border-t border-[#DCE5DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <RevealBlock
            direction="left"
            className="lg:col-span-5 bg-[#0B4F30] text-white rounded-2xl p-7 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-semibold text-white/85 mb-1.5">
                Founder & CEO
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {FOUNDER_DATA.name}
              </h2>
              <p className="text-sm text-white/90 mt-1">
                {FOUNDER_DATA.experience} · NED University
              </p>
              <p className="mt-4 text-sm text-white/90 leading-relaxed">
                Over 28 years of experience planning and designing MV/LV networks, substations, street lighting, telecom, and building MEP systems.
              </p>
              <p className="mt-4 text-sm italic text-white leading-relaxed">
                “{FOUNDER_DATA.mission}”
              </p>
            </div>

            <div className="mt-7 pt-5 border-t border-white/25 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate('/leadership/founder-ceo')}
                className="px-4 py-2 rounded-lg bg-white text-[#0B2E1E] hover:bg-[#F2F8F4] text-xs font-bold transition-colors whitespace-nowrap"
              >
                Founder Profile
              </button>
              <button
                type="button"
                onClick={() => navigate('/team-associates')}
                className="px-4 py-2 rounded-lg border border-white/40 hover:bg-white hover:text-[#0B2E1E] text-white text-xs font-semibold transition-colors whitespace-nowrap"
              >
                Team & Organogram
              </button>
            </div>
          </RevealBlock>

          <RevealBlock direction="right" className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#0B4F30] mb-1.5">
                Industry Coverage
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2E1E] mb-5">
                Six Core Sectors
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {SECTOR_PROFILES.map((sec) => (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => navigate('/sectors')}
                    className="group text-left p-4 sm:p-5 rounded-xl bg-[#F8FAF9] hover:bg-[#0B4F30] border border-[#DCE5DF] hover:border-[#0B4F30] transition-all duration-200"
                  >
                    <h3 className="font-display text-base font-bold text-[#0B2E1E] group-hover:text-white mb-1 transition-colors">
                      {sec.name}
                    </h3>
                    <p className="text-xs text-[#4A6154] group-hover:text-white/90 leading-relaxed line-clamp-2 transition-colors">
                      {sec.summary}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E6EEE9]">
              <p className="text-xs sm:text-sm text-[#4A6154]">
                Guided by Integrity, Excellence, Sustainability & Innovation.
              </p>
              <button
                type="button"
                onClick={() => navigate('/core-values')}
                className="text-sm font-semibold text-[#0B4F30] hover:underline whitespace-nowrap shrink-0"
              >
                Core Values &rarr;
              </button>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* 8. Bottom Conversion Banner */}
      <section className="bg-[#0B4F30] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
          <RevealBlock direction="left">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Ready to Start Your Next Project?
            </h2>
            <p className="mt-1.5 text-white/90 text-sm sm:text-base max-w-xl">
              Contact our Karachi studio for feasibility, MEP design, audits, or supervision.
            </p>
          </RevealBlock>
          <RevealBlock direction="right" className="shrink-0">
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white text-[#0B2E1E] hover:bg-[#F2F8F4] text-sm font-bold transition-colors whitespace-nowrap shrink-0"
            >
              <span>Schedule Consultation</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}
