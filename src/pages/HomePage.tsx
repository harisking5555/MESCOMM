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
  CHAR_MINAR_IMAGES,
  STAFF_PHOTOS,
  INTRO_DATA,
  FOUNDER_DATA,
  ASSOCIATES_PROFILES,
  CLIENT_SERVICES,
  CLIENT_SECTORS,
  getAllProjectDossiers,
} from '../data/mescommData';
import { useRouter, RoutePath } from '../context/RouterContext';
import { ResilientImage } from '../components/ResilientImage';
import { RevealBlock } from '../components/MotionPrimitives';
import { MarqueeStrip } from '../components/MarqueeStrip';

const HERO_SLIDES = [
  {
    id: 'char-minar-0',
    image: CHAR_MINAR_IMAGES[0],
    alt: 'Rehabilitation of Char Minar Chorangi Karachi architectural render 1',
    kicker: 'PEC CONSULT/2813 · Karachi, Pakistan',
    headline: 'Reliable Engineering Excellence',
    description:
      'Independent MEP, structural, urban planning & project management consultancy.',
    ctaLabel: 'Request Proposal',
    ctaPath: '/contact' as RoutePath,
  },
  {
    id: 'char-minar-1',
    image: CHAR_MINAR_IMAGES[1],
    alt: 'Rehabilitation of Char Minar Chorangi Karachi architectural render 2',
    kicker: 'Char Minar Chorangi · Bahadurabad, Karachi',
    headline: 'Power Distribution & Utility Networks',
    description:
      '150-acre campus rehabilitations, CPEC Gwadar corridors & wet/dry utility networks.',
    ctaLabel: 'Explore Infrastructure',
    ctaPath: '/projects/infrastructure' as RoutePath,
  },
  {
    id: 'char-minar-2',
    image: CHAR_MINAR_IMAGES[2],
    alt: 'Rehabilitation of Char Minar Chorangi Karachi architectural render 3',
    kicker: 'One-Window Engineering Consultancy',
    headline: 'HVAC, Medical Gases & Life Safety',
    description:
      'Hospital, laboratory, and industrial MEP engineering under one window.',
    ctaLabel: 'Explore Services',
    ctaPath: '/services' as RoutePath,
  },
  {
    id: 'char-minar-3',
    image: CHAR_MINAR_IMAGES[3],
    alt: 'Rehabilitation of Char Minar Chorangi Karachi architectural render 4',
    kicker: 'Urban Rehabilitation · Jinnah Town Karachi',
    headline: 'Street Lighting, EV & Smart Utilities',
    description:
      'Low-voltage distribution, landscape lighting, fountains & BOQ costing.',
    ctaLabel: 'View Char Minar Project',
    ctaPath: '/projects/char-minar-chorangi' as RoutePath,
  },
  {
    id: 'char-minar-4',
    image: CHAR_MINAR_IMAGES[4],
    alt: 'Rehabilitation of Char Minar Chorangi Karachi architectural render 5',
    kicker: '28+ Years Senior Leadership',
    headline: 'Precision Design & Site Supervision',
    description:
      '3D BIM coordination, impartial tender vetting & turnkey MEP solutions.',
    ctaLabel: 'Explore Portfolio',
    ctaPath: '/projects' as RoutePath,
  },
];

const STATIC_METRICS_PREFIX = [
  {
    value: '28+ Years',
    label: 'Principal Experience',
    detail: 'Power, MEP, ELV & civil leadership',
    route: '/who-we-are/ceos-vision' as RoutePath,
  },
];

const STATIC_METRICS_SUFFIX = [
  {
    value: '11 Sectors',
    label: 'Specialized Coverage',
    detail: 'Infrastructure & Building groups',
    route: '/sectors' as RoutePath,
  },
  {
    value: 'PEC 2813',
    label: 'Licensed Consultancy',
    detail: `CONSULT/2813 · SECP ${FIRM_DETAILS.secpCin}`,
    route: '/leadership/awards-accreditation' as RoutePath,
  },
];

const PROJECT_HIGHLIGHT_SLIDES = [
  {
    id: 'dk-riaz-fcc',
    image: 'https://i.postimg.cc/KzdrCKXc/2-Dr-D-K-Riaz-Hospital-Turbat-(1).jpg',
    alt: 'Dr. D.K Riaz Memorial Hospital healthcare MEP engineering',
    tag: 'Buildings · KECH District Turbat · 88,000 Sq. ft',
    title: 'Dr. D.K RIAZ MEMORIAL HOSPITAL TURBAT',
    summary:
      '02 basements, ground & 8 floors with complete lab, emergency ward, clinics, 100 beds & medical gases MEP.',
    route: '/projects/dk-riaz-memorial-hospital' as RoutePath,
  },
  {
    id: 'metromax-cluster',
    image: 'https://i.postimg.cc/nrGjTMp2/5-Metromax-Textile-Factory-KCIP-Karachi-(1).jpg',
    alt: 'Metromax warehouse and textile factory industrial MEP',
    tag: 'Buildings · KCIP Karachi · 150,000 Sq. ft',
    title: 'METROMAX WAREHOUSE/TEXTILE FACTORY',
    summary:
      '01 basement, ground & 3 floors export textile & warehousing MEP with MV substation, HVAC & firefighting.',
    route: '/projects/metromax-kcip' as RoutePath,
  },
  {
    id: 'char-minar-gwadar',
    image: CHAR_MINAR_IMAGES[1],
    alt: 'Rehabilitation of Char Minar Chorangi urban infrastructure',
    tag: 'Infrastructure · Bahadurabad Karachi · Roundabout + 2 km Road',
    title: 'REHABILITATION OF CHAR MINAR CHORANGI',
    summary:
      'Complete roundabout, parking & 2 km connecting roads MEP with EV charging, street/façade lighting & fountains.',
    route: '/projects/char-minar-chorangi' as RoutePath,
  },
];

const CLIENT_MARQUEE_ITEMS = [
  'Jinnah Town Karachi (Char Minar & Dhoraji)',
  'Kasib Associates (Kasib Classic-1 · 35 Acre)',
  '10 Acre Hybrid Land Sector-1 DHA-City',
  'Forman Christian College Lahore (150 Acre)',
  'Ghandhara ECHS (40 Acre · 50kW Solar + BESS)',
  'The Garden Residency Nooriabad (70 Acre)',
  'The Motor City Shaikhani (63 Acre)',
  'Gwadar Creek City (110 Acre)',
  'China Pakistan Golf Estate Gwadar (155 Acre)',
  'International Port City Gwadar (90 Acre)',
  'Pioneer Cement Limited Khushab (150 Acre)',
  'MAQ Builders Elite Warehouses (26 Units)',
  'Dr. D.K Riaz Memorial Hospital Turbat (88,000 Sq. ft)',
  'Jinnah Histopathology Lab (JPMC Karachi)',
  'Metromax Warehouse/Textile Factory (150,000 Sq. ft)',
  'Kala Kola Factory, KCIP (120,000 Sq. ft)',
  'Indus Pencil Factory, PQIP (125,000 Sq. ft)',
  'Haxogon Financial Tower Lahore (60,000 Sq. ft)',
  'HUB Salt Factory, PQIP (60,000 Sq. ft)',
  'Nano Technology Building, NED University (30,000 Sq. ft)',
  'Elite Offices & Warehouses, Hub River Road (40,000 Sq. ft)',
  'Green Chillers & MT-1000 Cold Warehouses (95,000 Sq. ft)',
  'Sindh Secondary Education Project (250 Schools · ADB)',
  'Crown Grains Flour Mill, PQIP (40,000 Sq. ft)',
];

const FEATURED_SECTORS = CLIENT_SECTORS.filter((s) =>
  ['urban-development', 'public-health', 'offices', 'education', 'hospital-healthcare', 'high-rises'].includes(s.id)
);

const DISCIPLINE_ICONS = [Wind, Zap, Droplets, Flame, Cpu, Building2];

export function HomePage() {
  const { navigate } = useRouter();
  const [heroIdx, setHeroIdx] = useState(0);
  const [activeMetricIdx, setActiveMetricIdx] = useState(0);
  const [servicePage, setServicePage] = useState(0);
  const [servicePaused, setServicePaused] = useState(false);

  const servicePagesCount = Math.ceil(CLIENT_SERVICES.length / 3);

  const allProjects = getAllProjectDossiers();
  const infraCount = allProjects.filter((p) => p.category === 'Infrastructure').length;
  const buildingCount = allProjects.filter((p) => p.category === 'Buildings').length;
  const metrics = [
    ...STATIC_METRICS_PREFIX,
    {
      value: `${allProjects.length} Projects`,
      label: 'Flagship Portfolio',
      detail: `${infraCount} Infrastructure & ${buildingCount} Buildings`,
      route: '/projects' as RoutePath,
    },
    ...STATIC_METRICS_SUFFIX,
  ];

  useEffect(() => {
    const heroTimer = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(heroTimer);
  }, []);

  useEffect(() => {
    const metricTimer = setInterval(() => {
      setActiveMetricIdx((prev) => (prev + 1) % metrics.length);
    }, 3000);
    return () => clearInterval(metricTimer);
  }, [metrics.length]);

  useEffect(() => {
    if (servicePaused) return;
    const srvTimer = setInterval(() => {
      setServicePage((prev) => (prev + 1) % servicePagesCount);
    }, 5200);
    return () => clearInterval(srvTimer);
  }, [servicePaused, servicePagesCount]);

  const activeSlide = HERO_SLIDES[heroIdx];
  const visibleServices = CLIENT_SERVICES.slice(servicePage * 3, servicePage * 3 + 3);

  return (
    <div>
      {/* 1. Full-Width Hero Banner with Light Black Overlay + Dedicated Green/Gold Buttons */}
      <section className="relative w-full min-h-[460px] sm:min-h-[540px] lg:min-h-[590px] bg-[#111614] text-white overflow-hidden flex items-center">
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
                  'linear-gradient(95deg, rgba(0,0,0,0.46) 0%, rgba(0,0,0,0.24) 55%, rgba(0,0,0,0.08) 100%)',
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
                <p className="text-xs font-semibold text-white/95 tracking-wide mb-2.5 drop-shadow-sm">
                  {activeSlide.kicker}
                </p>
                <h1 className="font-display text-3xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-white leading-[1.08] drop-shadow-md">
                  {activeSlide.headline}
                </h1>
                <p className="mt-3.5 text-sm sm:text-base text-white/95 leading-relaxed max-w-xl drop-shadow-sm">
                  {activeSlide.description}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => navigate(activeSlide.ctaPath)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-[2px] bg-green-gradient bg-green-gradient-hover text-white text-sm font-bold transition-all duration-200 whitespace-nowrap shrink-0"
                  >
                    <span>{activeSlide.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/who-we-are/ceos-vision')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 sm:py-3 rounded-[2px] bg-gold-gradient bg-gold-gradient-hover text-white text-sm font-bold transition-all duration-200 whitespace-nowrap shrink-0"
                  >
                    <span>CEO’s Vision</span>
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
                    className={`h-1 transition-all duration-300 ${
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
                  className="p-2 border border-white/30 text-white hover:bg-white hover:text-[#083B23] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
                  aria-label="Next slide"
                  className="p-2 border border-white/30 text-white hover:bg-white hover:text-[#083B23] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Continuous Engineering Marquee (Green Gradient) */}
      <MarqueeStrip />

      {/* 3. Single-Line Metrics Strip */}
      <section className="py-8 sm:py-10 bg-white border-b border-[#DCE5DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#DCE5DF]">
            {metrics.map((metric, idx) => {
              const isHighlighted = activeMetricIdx === idx;
              return (
                <button
                  key={metric.label}
                  type="button"
                  onMouseEnter={() => setActiveMetricIdx(idx)}
                  onClick={() => navigate(metric.route)}
                  className={`group text-left p-5 sm:p-6 border-r border-b border-[#DCE5DF] transition-colors duration-200 ${
                    isHighlighted
                      ? 'bg-green-gradient text-white'
                      : 'bg-[#F8FAF9] text-[#0B2E1E] hover:bg-white'
                  }`}
                >
                  <p
                    className={`font-mono text-2xl xl:text-[28px] font-bold tabular-nums whitespace-nowrap ${
                      isHighlighted ? 'text-white' : 'text-[#11663E]'
                    }`}
                  >
                    {metric.value}
                  </p>
                  <p
                    className={`font-display text-sm font-bold mt-1.5 whitespace-nowrap ${
                      isHighlighted ? 'text-white' : 'text-[#0B2E1E]'
                    }`}
                  >
                    {metric.label}
                  </p>
                  <p
                    className={`text-xs mt-1 whitespace-nowrap truncate ${
                      isHighlighted ? 'text-white/90' : 'text-[#4A6154]'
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

      {/* 4. Who We Are & Six Disciplines */}
      <section className="py-12 lg:py-16 bg-[#F8FAF9] bg-engineering-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <RevealBlock
            direction="left"
            className="lg:col-span-6 bg-white border border-[#DCE5DF] p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#11663E] mb-1.5">
                Who We Are
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2E1E] tracking-tight">
                Unbiased Engineering Under One Window
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#4A6154] leading-relaxed">
                Detached from contractors and vendors—representing solely our clients’ technical and commercial interests.
              </p>

              <div className="mt-5 pt-5 border-t border-[#E6EEE9] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {INTRO_DATA.disciplines.map((disc, idx) => {
                  const Icon = DISCIPLINE_ICONS[idx % DISCIPLINE_ICONS.length];
                  return (
                    <div
                      key={disc}
                      className="flex items-center gap-2.5 px-3.5 py-2.5 bg-[#F8FAF9] text-[#0B2E1E] border border-[#E6EEE9] text-sm font-semibold whitespace-nowrap"
                    >
                      <Icon className="w-4 h-4 shrink-0 text-[#11663E]" aria-hidden="true" />
                      <span>{disc}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate('/who-we-are')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[2px] bg-green-gradient bg-green-gradient-hover text-white text-sm font-semibold transition-all whitespace-nowrap"
              >
                <span>Who We Are</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/who-we-are/why-us')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[2px] bg-gold-gradient bg-gold-gradient-hover text-white text-sm font-semibold transition-all whitespace-nowrap"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Why Us</span>
              </button>
            </div>
          </RevealBlock>

          <RevealBlock direction="right" className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] sm:min-h-[340px] overflow-hidden border border-[#DCE5DF]">
              <ResilientImage
                src={STAFF_PHOTOS[0]}
                alt="MESCOMM Consulting Engineers Karachi engineering team"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 via-black/25 to-transparent p-6 sm:p-8 text-white">
                <p className="text-xs font-semibold text-white/95 mb-1 drop-shadow-xs">
                  Standardized Philosophy
                </p>
                <p className="font-display text-lg sm:text-xl font-semibold text-white drop-shadow-sm">
                  Feasibility &middot; 3D BIM &middot; Tender BOQs &middot; Site QA/QC
                </p>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* 5. Auto-Sliding Client Services Carousel (Dedicated Golden Gradient & Champagne Theme) */}
      <section
        className="py-12 lg:py-16 bg-[#FAF6EE] border-y border-[#E7D8B7]"
        onMouseEnter={() => setServicePaused(true)}
        onMouseLeave={() => setServicePaused(false)}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <RevealBlock direction="left">
              <p className="text-xs font-bold uppercase tracking-wider text-[#986914] mb-1.5">
                Engineering Services
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0B2E1E] tracking-tight">
                Urban, Infra, Civil, MEP & Management
              </h2>
            </RevealBlock>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setServicePage((prev) => (prev - 1 + servicePagesCount) % servicePagesCount)
                }
                aria-label="Previous services slide"
                className="p-2 border border-[#E7D8B7] bg-white hover:bg-[#986914] hover:text-white hover:border-[#986914] text-[#6E490A] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setServicePage((prev) => (prev + 1) % servicePagesCount)}
                aria-label="Next services slide"
                className="p-2 border border-[#E7D8B7] bg-white hover:bg-[#986914] hover:text-white hover:border-[#986914] text-[#6E490A] transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/services')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[2px] bg-gold-gradient bg-gold-gradient-hover text-white text-xs font-bold whitespace-nowrap shrink-0 ml-1"
              >
                <span>All Services</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={servicePage}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {visibleServices.map((service) => (
                <div
                  key={service.id}
                  onClick={() => navigate(service.routePath as RoutePath)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate(service.routePath as RoutePath);
                    }
                  }}
                  className="group cursor-pointer text-left bg-white border border-[#E7D8B7] hover:border-[#C6922E] hover:-translate-y-1 hover:shadow-lg p-6 transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-xs font-bold text-[#986914]">
                        {service.group}
                      </span>
                      <span className="text-xs text-[#556B5E] tabular-nums">
                        {service.deliverables.length} scopes
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#0B2E1E] group-hover:text-[#986914] mb-2 transition-colors">
                      {service.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4A6154] leading-relaxed mb-4 line-clamp-2">
                      {service.summary}
                    </p>
                    <ul className="space-y-1.5 pt-4 border-t border-[#F0E6D2]">
                      {service.deliverables.slice(0, 4).map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-[#33483D]"
                        >
                          <Check className="w-3.5 h-3.5 text-[#986914] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <span className="mt-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-[2px] bg-gold-gradient bg-gold-gradient-hover text-white text-xs font-bold self-start transition-all">
                    <span>Explore {service.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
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
                className={`h-1.5 transition-all duration-200 ${
                  servicePage === idx ? 'w-8 bg-gold-gradient' : 'w-2.5 bg-[#DECBA2] hover:bg-[#C6922E]'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Signature Projects + Continuous Client Benchmarks Marquee */}
      <section className="py-12 lg:py-16 bg-[#F8FAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <RevealBlock direction="left">
              <p className="text-xs font-bold uppercase tracking-wider text-[#11663E] mb-1.5">
                Track Record
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0B2E1E] tracking-tight">
                Featured Projects
              </h2>
            </RevealBlock>
            <RevealBlock direction="right" className="flex flex-wrap gap-2">
              {[
                {
                  label: `Infrastructure (${infraCount})`,
                  path: '/projects/infrastructure' as RoutePath,
                },
                {
                  label: `Buildings (${buildingCount})`,
                  path: '/projects/buildings' as RoutePath,
                },
                {
                  label: `All Projects (${allProjects.length})`,
                  path: '/projects' as RoutePath,
                },
              ].map((btn) => (
                <button
                  key={btn.path}
                  type="button"
                  onClick={() => navigate(btn.path)}
                  className="px-3.5 py-2 bg-white border border-[#DCE5DF] hover:bg-[#11663E] hover:text-white hover:border-[#11663E] text-xs font-semibold text-[#0B2E1E] transition-colors duration-200 whitespace-nowrap"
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
                className="group bg-white border border-[#DCE5DF] hover:border-[#11663E] hover:-translate-y-1 hover:shadow-lg overflow-hidden flex flex-col justify-between transition-all duration-200"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => navigate(proj.route)}
                    className="block w-full aspect-[4/3] overflow-hidden text-left border-b border-[#EEF3EF]"
                  >
                    <ResilientImage
                      src={proj.image}
                      alt={proj.alt}
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                    />
                  </button>
                  <div className="p-5 sm:p-6">
                    <p className="text-xs font-semibold text-[#11663E] mb-1.5">
                      {proj.tag}
                    </p>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#0B2E1E] group-hover:text-[#11663E] mb-2 transition-colors">
                      {proj.title}
                    </h3>
                    <p className="text-sm text-[#4A6154] leading-relaxed line-clamp-3">
                      {proj.summary}
                    </p>
                  </div>
                </div>
                <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                  <button
                    type="button"
                    onClick={() => navigate(proj.route)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[2px] bg-green-gradient bg-green-gradient-hover text-white text-xs font-bold transition-all"
                  >
                    <span>View Project Page</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>

        <div className="mt-10 w-full overflow-hidden bg-white border-y border-[#DCE5DF] py-3">
          <div className="animate-marquee items-center">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center shrink-0">
                {CLIENT_MARQUEE_ITEMS.map((item, idx) => (
                  <button
                    key={`${dup}-${idx}`}
                    type="button"
                    onClick={() => navigate('/projects')}
                    className="mx-2 px-4 py-2 bg-[#F8FAF9] border border-[#DCE5DF] hover:bg-[#11663E] hover:border-[#11663E] hover:text-white text-xs font-mono font-medium text-[#0B2E1E] transition-colors duration-200 whitespace-nowrap"
                  >
                    {item}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CEO's Vision (Dedicated Gold Card) & Sectors Coverage */}
      <section className="py-12 lg:py-16 bg-white border-t border-[#DCE5DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <RevealBlock
            direction="left"
            className="lg:col-span-5 bg-gold-gradient text-white p-7 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-white/90 shrink-0 shadow-md bg-white/10">
                  <ResilientImage
                    src={FOUNDER_DATA.image}
                    alt={`${FOUNDER_DATA.name} — ${FOUNDER_DATA.role}`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-white/90 mb-1">
                    CEO’s Vision & Leadership
                  </p>
                  <h2 className="font-display text-2xl sm:text-2xl font-bold text-white leading-tight">
                    {FOUNDER_DATA.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-white/90 mt-1">
                    {FOUNDER_DATA.experience} · NED University
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm italic text-white/95 bg-black/15 border-l-2 border-white px-3.5 py-2.5 leading-relaxed">
                “{FOUNDER_DATA.quote}”
              </p>

              <p className="mt-4 text-sm text-white/95 leading-relaxed">
                Over 28 years planning and designing MV/LV networks, substations, street lighting, telecom, and building MEP systems—from Madina Munawwara to Halcrow Pakistan and MESCOMM.
              </p>

              <div className="mt-5 pt-4 border-t border-white/25">
                <p className="text-[11px] font-bold uppercase tracking-wider text-white/85 mb-2.5">
                  Principal Directors & Discipline Leads
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  {ASSOCIATES_PROFILES.map((assoc) => (
                    <button
                      key={assoc.id}
                      type="button"
                      onClick={() => navigate(`/associates/${assoc.id}` as RoutePath)}
                      title={`${assoc.name} — ${assoc.title}`}
                      className="group flex items-center gap-2 text-left bg-white/10 hover:bg-white/20 pr-3 pl-1 py-1 rounded-full transition-colors"
                    >
                      <span className="w-9 h-9 rounded-full overflow-hidden border border-white/85 shrink-0 block">
                        <ResilientImage
                          src={assoc.image}
                          alt={assoc.name}
                          className="w-full h-full object-cover object-top"
                        />
                      </span>
                      <span className="text-[11px] font-semibold text-white leading-tight">
                        {assoc.name.replace('Engr. ', '')}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/25 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate('/who-we-are/ceos-vision')}
                className="px-4 py-2 rounded-[2px] bg-white text-[#6E490A] hover:bg-[#FAF6EE] text-xs font-bold transition-colors whitespace-nowrap"
              >
                CEO’s Vision
              </button>
              <button
                type="button"
                onClick={() => navigate('/leadership/our-team')}
                className="px-4 py-2 rounded-[2px] border border-white/50 hover:bg-white hover:text-[#6E490A] text-white text-xs font-semibold transition-colors whitespace-nowrap"
              >
                Our Team & Organogram
              </button>
            </div>
          </RevealBlock>

          <RevealBlock direction="right" className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#11663E] mb-1.5">
                Infrastructure & Building Sectors
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2E1E] mb-5">
                Eleven Specialized Sectors
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#DCE5DF]">
                {FEATURED_SECTORS.map((sec) => (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => navigate(sec.routePath as RoutePath)}
                    className="group text-left p-4 sm:p-5 bg-[#F8FAF9] hover:bg-white border-r border-b border-[#DCE5DF] transition-colors duration-200"
                  >
                    <p className="text-[11px] font-semibold text-[#11663E] mb-0.5">
                      {sec.group}
                    </p>
                    <h3 className="font-display text-base font-bold text-[#0B2E1E] group-hover:text-[#11663E] mb-1 transition-colors">
                      {sec.name}
                    </h3>
                    <p className="text-xs text-[#4A6154] leading-relaxed line-clamp-2">
                      {sec.summary}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E6EEE9]">
              <p className="text-xs sm:text-sm text-[#4A6154]">
                PEC CONSULT/2813 licensed engineering precision.
              </p>
              <button
                type="button"
                onClick={() => navigate('/sectors')}
                className="text-sm font-semibold text-[#11663E] hover:underline whitespace-nowrap shrink-0"
              >
                All 11 Sectors &rarr;
              </button>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* 8. Bottom Conversion Banner (Light-to-Dark Green Gradient) */}
      <section className="bg-green-gradient text-white py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
          <RevealBlock direction="left">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Ready to Start Your Next Project?
            </h2>
            <p className="mt-1.5 text-white/90 text-sm sm:text-base max-w-xl">
              Contact our Karachi studio for feasibility, MEP design, BOQ costing, or supervision.
            </p>
          </RevealBlock>
          <RevealBlock direction="right" className="shrink-0">
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[2px] bg-white text-[#083B23] hover:bg-[#F2F8F4] text-sm font-bold transition-colors whitespace-nowrap shrink-0"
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
