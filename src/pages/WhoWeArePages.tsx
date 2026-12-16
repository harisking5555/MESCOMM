import React from 'react';
import {
  ArrowRight,
  Check,
  GraduationCap,
  Briefcase,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  Leaf,
  Award,
} from 'lucide-react';
import {
  FIRM_DETAILS,
  REGISTRATIONS,
  INTRO_DATA,
  FOUNDER_DATA,
  VISION_MISSION_VALUES,
  WHO_WE_ARE_DETAILS,
  STAFF_PHOTOS,
  CHAR_MINAR_IMAGES,
} from '../data/mescommData';
import { RoutePath, useRouter } from '../context/RouterContext';
import { PageBanner } from '../components/PageBanner';
import { ResilientImage } from '../components/ResilientImage';
import { RevealBlock, StaggerCard } from '../components/MotionPrimitives';

/* ============================================================================
 * 1. WHO WE ARE OVERVIEW (/who-we-are)
 * ==========================================================================*/
export function WhoWeAreOverviewPage() {
  const { navigate } = useRouter();

  const detailRows = [
    { label: 'Firm Name', value: FIRM_DETAILS.name },
    { label: 'Address', value: FIRM_DETAILS.address },
    { label: 'Established', value: FIRM_DETAILS.established },
    { label: 'PEC License', value: FIRM_DETAILS.pecLicense, mono: true },
    { label: 'SECP CIN', value: FIRM_DETAILS.secpCin, mono: true },
    { label: 'NTN', value: FIRM_DETAILS.ntn, mono: true },
    { label: 'Status', value: FIRM_DETAILS.status },
  ];

  const subPages: { label: string; desc: string; path: RoutePath; tone: 'green' | 'gold' }[] = [
    {
      label: 'CEO’s Vision',
      desc: 'Engr. Khursheed Ali’s vision, mission & leadership message',
      path: '/who-we-are/ceos-vision',
      tone: 'gold',
    },
    {
      label: 'History',
      desc: 'From 1998 NED foundations to PEC CONSULT/2813 incorporation',
      path: '/who-we-are/history',
      tone: 'green',
    },
    {
      label: 'Why Us',
      desc: 'Independence, one-window engineering & eight core values',
      path: '/who-we-are/why-us',
      tone: 'gold',
    },
    {
      label: 'Corporate Responsibility',
      desc: 'Clean energy, public education, healthcare audits & mentorship',
      path: '/who-we-are/corporate-responsibility',
      tone: 'green',
    },
  ];

  return (
    <div>
      <PageBanner
        kicker="Who We Are · Reliable Engineering Excellence"
        title="Independent Multi-Disciplinary Engineering Consultancy"
        subtitle="Karachi-headquartered consultancy serving Pakistan and international developments."
        image={STAFF_PHOTOS[0]}
        imageAlt="MESCOMM Consulting Engineers leadership and technical team"
        breadcrumbs={[{ label: 'Who We Are' }]}
        theme="green"
      />

      <section className="py-16 bg-white border-b border-[#DCE5DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <RevealBlock direction="left" className="lg:col-span-7 space-y-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#11663E]">
              MESCOMM Introduction
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2E1E]">
              Unbiased Engineering Devoted Solely to Client Interests
            </h2>
            <p className="text-base text-[#33483D] leading-relaxed">{INTRO_DATA.lead}</p>
            <p className="text-base text-[#4A6154] leading-relaxed">{INTRO_DATA.overview}</p>
            <p className="text-base text-[#4A6154] leading-relaxed">{INTRO_DATA.independence}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-3">
              <div className="p-6 bg-[#F8FAF9] border border-[#DCE5DF]">
                <h3 className="font-display text-base font-bold text-[#0B2E1E] mb-3">
                  Core Engineering Disciplines
                </h3>
                <ul className="space-y-2">
                  {INTRO_DATA.disciplines.map((d) => (
                    <li key={d} className="flex items-center gap-2 text-sm text-[#33483D]">
                      <Check className="w-4 h-4 text-[#11663E] shrink-0" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 bg-[#FAF6EE] border border-[#E7D8B7]">
                <h3 className="font-display text-base font-bold text-[#0B2E1E] mb-3">
                  Recognized For
                </h3>
                <ul className="space-y-2">
                  {INTRO_DATA.recognizedFor.map((r) => (
                    <li key={r} className="flex items-center gap-2 text-sm text-[#3A2D12]">
                      <Check className="w-4 h-4 text-[#986914] shrink-0" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </RevealBlock>

          <RevealBlock direction="right" className="lg:col-span-5 space-y-6">
            <div className="bg-[#F8FAF9] border border-[#DCE5DF] overflow-hidden">
              <div className="px-6 py-4 bg-green-gradient text-white">
                <h3 className="font-display text-lg font-bold text-white">
                  Corporate Profile & Registrations
                </h3>
              </div>
              <dl className="divide-y divide-[#E4ECE7]">
                {detailRows.map((row) => (
                  <div
                    key={row.label}
                    className="px-6 py-3.5 flex items-start justify-between gap-4"
                  >
                    <dt className="text-xs font-semibold text-[#556B5E] shrink-0">{row.label}</dt>
                    <dd
                      className={`text-xs sm:text-sm font-medium text-[#0F1E16] text-right ${
                        row.mono ? 'font-mono tabular-nums' : ''
                      }`}
                    >
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Engineering Studio & Team Gallery */}
      <section className="py-14 bg-white border-b border-[#DCE5DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#11663E] mb-1.5">
                Karachi Head Office
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2E1E]">
                MESCOMM Engineering Studio & Team
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/leadership/our-team')}
              className="text-sm font-semibold text-[#11663E] hover:underline whitespace-nowrap shrink-0"
            >
              Meet Our Leadership & Organogram &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STAFF_PHOTOS.map((photoUrl, idx) => (
              <StaggerCard
                key={photoUrl}
                index={idx}
                className="aspect-[4/3] overflow-hidden border border-[#DCE5DF] bg-[#F8FAF9]"
              >
                <ResilientImage
                  src={photoUrl}
                  alt={`MESCOMM Consulting Engineers team photo ${idx + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                />
              </StaggerCard>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#F8FAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-wider text-[#986914] mb-1.5">
              Explore Who We Are
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2E1E]">
              Governance, Heritage & Engineering Ethos
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {subPages.map((sp, idx) => (
              <StaggerCard key={sp.path} index={idx}>
                <button
                  type="button"
                  onClick={() => navigate(sp.path)}
                  className={`w-full h-full text-left p-6 transition-all duration-200 flex flex-col justify-between text-white ${
                    sp.tone === 'gold'
                      ? 'bg-gold-gradient bg-gold-gradient-hover'
                      : 'bg-green-gradient bg-green-gradient-hover'
                  }`}
                >
                  <div>
                    <h3 className="font-display text-lg font-bold text-white mb-2">{sp.label}</h3>
                    <p className="text-xs sm:text-sm text-white/90 leading-relaxed">{sp.desc}</p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-white">
                    <span>Read More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              </StaggerCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 2. CEO'S VISION (/who-we-are/ceos-vision) — Dedicated Gold Theme Showcase
 * ==========================================================================*/
export function CeosVisionPage() {
  const { navigate } = useRouter();

  return (
    <div>
      <PageBanner
        kicker="Founder & Chief Executive Officer"
        title="CEO’s Vision & Leadership Ethos"
        subtitle={`${FOUNDER_DATA.name} · ${FOUNDER_DATA.experience} in power systems & MEP engineering.`}
        image={CHAR_MINAR_IMAGES[0]}
        imageAlt="Rehabilitation of Char Minar Chorangi infrastructure render"
        breadcrumbs={[
          { label: 'Who We Are', path: '/who-we-are' },
          { label: 'CEO’s Vision' },
        ]}
        theme="gold"
      />

      <section className="py-16 bg-white border-b border-[#E7D8B7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <RevealBlock direction="left" className="lg:col-span-5 space-y-6">
            <div className="bg-[#FAF6EE] border border-[#E7D8B7] p-7 sm:p-8 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 border-white shadow-md shrink-0 bg-[#E7D8B7]">
                  <ResilientImage
                    src={FOUNDER_DATA.image}
                    alt={`${FOUNDER_DATA.name} — ${FOUNDER_DATA.role}`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#986914] mb-1">
                    {FOUNDER_DATA.role}
                  </p>
                  <h2 className="font-display text-2xl font-bold text-[#0B2E1E]">
                    {FOUNDER_DATA.name}
                  </h2>
                  <p className="text-sm font-medium text-[#5D4312] mt-1">
                    {FOUNDER_DATA.experience}
                  </p>
                </div>
              </div>

              <div className="p-4 bg-white border-l-4 border-[#986914]">
                <p className="text-sm italic font-semibold text-[#0B2E1E] leading-relaxed">
                  “{FOUNDER_DATA.quote}”
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-[#E7D8B7] text-sm text-[#3A2D12]">
                <p className="flex items-start gap-2.5">
                  <GraduationCap className="w-4 h-4 text-[#986914] shrink-0 mt-1" />
                  <span>{FOUNDER_DATA.credentials}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Briefcase className="w-4 h-4 text-[#986914] shrink-0" />
                  <span>{FOUNDER_DATA.experience}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#986914] shrink-0" />
                  <a
                    href={`mailto:${FIRM_DETAILS.emailCeo}`}
                    className="text-[#986914] font-semibold hover:underline"
                  >
                    {FIRM_DETAILS.emailCeo}
                  </a>
                </p>
                <p className="flex items-center gap-2.5 font-mono tabular-nums">
                  <Phone className="w-4 h-4 text-[#986914] shrink-0" />
                  <span>{FIRM_DETAILS.phoneMobile}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#986914] shrink-0 mt-1" />
                  <span>{FIRM_DETAILS.shortAddress}</span>
                </p>
              </div>

              {/* Dedicated Golden Gradient Mission Card */}
              <div className="p-6 bg-gold-gradient text-white">
                <p className="text-xs font-semibold text-white/90 mb-1.5">CEO Mission Statement</p>
                <p className="font-display text-base font-bold text-white leading-relaxed">
                  “{FOUNDER_DATA.mission}”
                </p>
              </div>
            </div>
          </RevealBlock>

          <RevealBlock direction="right" delay={0.08} className="lg:col-span-7 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-7 bg-gold-gradient text-white">
                <p className="text-xs font-semibold text-white/90 mb-2">MESCOMM Vision</p>
                <p className="text-sm sm:text-base text-white leading-relaxed">
                  “{VISION_MISSION_VALUES.vision}”
                </p>
              </div>
              <div className="p-7 bg-green-gradient text-white">
                <p className="text-xs font-semibold text-white/90 mb-2">MESCOMM Mission</p>
                <p className="text-sm sm:text-base text-white leading-relaxed">
                  {VISION_MISSION_VALUES.mission}
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-display text-2xl font-bold text-[#0B2E1E] mb-4">
                Technical Leadership & Track Record
              </h3>
              <div className="space-y-4 text-base text-[#33483D] leading-relaxed">
                {FOUNDER_DATA.bioParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-display text-xl font-bold text-[#0B2E1E] mb-4">
                Core Areas of Principal Expertise
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {FOUNDER_DATA.expertise.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 p-3.5 bg-[#FAF6EE] border border-[#E7D8B7] text-sm font-medium text-[#0B2E1E]"
                  >
                    <Check className="w-4 h-4 text-[#986914] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate('/leadership/our-team')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[2px] bg-green-gradient bg-green-gradient-hover text-white text-sm font-semibold transition-all"
              >
                <span>Meet Our Engineering Team</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/projects')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[2px] bg-gold-gradient bg-gold-gradient-hover text-white text-sm font-semibold transition-all"
              >
                <span>Explore Project Portfolio</span>
              </button>
            </div>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 3. HISTORY (/who-we-are/history)
 * ==========================================================================*/
export function HistoryPage() {
  const { navigate } = useRouter();

  return (
    <div>
      <PageBanner
        kicker="Heritage & Incorporation"
        title="Our History & Foundations"
        subtitle="Three decades of engineering mastery culminating in MESCOMM Consulting Engineers."
        image={STAFF_PHOTOS[1]}
        imageAlt="MESCOMM Consulting Engineers staff and leadership"
        breadcrumbs={[{ label: 'Who We Are', path: '/who-we-are' }, { label: 'History' }]}
        theme="green"
      />

      <section className="py-16 bg-[#F8FAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WHO_WE_ARE_DETAILS.historyMilestones.map((item, idx) => (
              <StaggerCard
                key={item.year}
                index={idx}
                className="bg-white border border-[#DCE5DF] p-7 flex flex-col justify-between"
              >
                <div>
                  <span
                    className={`inline-block px-3 py-1 font-mono text-xs font-bold text-white mb-4 tabular-nums ${
                      idx === 1 ? 'bg-gold-gradient' : 'bg-green-gradient'
                    }`}
                  >
                    {item.year}
                  </span>
                  <h2 className="font-display text-xl font-bold text-[#0B2E1E] mb-3">
                    {item.title}
                  </h2>
                  <p className="text-sm text-[#4A6154] leading-relaxed">{item.description}</p>
                </div>
              </StaggerCard>
            ))}
          </div>

          <RevealBlock className="bg-white border border-[#DCE5DF] p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E6EEE9]">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#11663E]">
                  Statutory Credentials
                </p>
                <h3 className="font-display text-2xl font-bold text-[#0B2E1E] mt-1">
                  Licensed & Registered Corporate Entity
                </h3>
              </div>
              <button
                type="button"
                onClick={() => navigate('/leadership/awards-accreditation')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[2px] bg-gold-gradient bg-gold-gradient-hover text-white text-xs font-bold whitespace-nowrap"
              >
                <Award className="w-4 h-4" />
                <span>Awards & Accreditation</span>
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              {REGISTRATIONS.map((reg) => (
                <div key={reg.id} className="p-5 bg-[#F8FAF9] border border-[#DCE5DF]">
                  <p className="text-xs text-[#556B5E]">{reg.authority}</p>
                  <p className="font-display text-base font-bold text-[#0B2E1E] mt-0.5">
                    {reg.title}
                  </p>
                  <p className="font-mono text-base font-bold text-[#11663E] mt-2 tabular-nums">
                    {reg.registrationNumber}
                  </p>
                  <p className="text-xs text-[#4A6154] mt-2 leading-relaxed">{reg.summary}</p>
                </div>
              ))}
            </div>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 4. WHY US (/who-we-are/why-us)
 * ==========================================================================*/
export function WhyUsPage() {
  const { navigate } = useRouter();

  return (
    <div>
      <PageBanner
        kicker="Client-First Advantage"
        title="Why Partner With MESCOMM"
        subtitle="Independent consultancy combining technical precision, speed, and accountability."
        image={STAFF_PHOTOS[2]}
        imageAlt="MESCOMM engineering team collaboration"
        breadcrumbs={[{ label: 'Who We Are', path: '/who-we-are' }, { label: 'Why Us' }]}
        theme="green"
      />

      <section className="py-16 bg-white border-b border-[#DCE5DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealBlock className="mb-10 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#11663E] mb-2">
              Six Strategic Advantages
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2E1E]">
              Complete Engineering Confidence Under One Window
            </h2>
          </RevealBlock>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHO_WE_ARE_DETAILS.whyUsPillars.map((pillar, idx) => (
              <StaggerCard
                key={pillar.index}
                index={idx}
                className="p-7 border border-[#DCE5DF] bg-[#F8FAF9] flex flex-col justify-between"
              >
                <div>
                  <span className="inline-flex px-2.5 py-1 bg-green-gradient text-white font-mono text-xs font-bold tabular-nums mb-4">
                    {pillar.index}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#0B2E1E] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#4A6154] leading-relaxed">{pillar.description}</p>
                </div>
              </StaggerCard>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#FAF6EE] border-b border-[#E7D8B7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealBlock className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#986914] mb-1.5">
                Cultural Standards
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2E1E]">
                Our Eight Core Values
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="px-5 py-2.5 rounded-[2px] bg-gold-gradient bg-gold-gradient-hover text-white text-sm font-semibold whitespace-nowrap shrink-0"
            >
              Discuss Your Project
            </button>
          </RevealBlock>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VISION_MISSION_VALUES.coreValues.map((val, idx) => (
              <StaggerCard
                key={val.index}
                index={idx}
                className="bg-white border border-[#E7D8B7] p-6"
              >
                <span className="font-mono text-xs font-bold text-[#986914] tabular-nums">
                  {val.index}.
                </span>
                <h3 className="font-display text-lg font-bold text-[#0B2E1E] mt-1.5 mb-2">
                  {val.title}
                </h3>
                <p className="text-sm text-[#4A6154] leading-relaxed">{val.description}</p>
              </StaggerCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 5. CORPORATE RESPONSIBILITY (/who-we-are/corporate-responsibility)
 * ==========================================================================*/
export function CorporateResponsibilityPage() {
  const { navigate } = useRouter();

  return (
    <div>
      <PageBanner
        kicker="Sustainability, Ethics & Community"
        title="Corporate Responsibility"
        subtitle="Engineering low-carbon utilities, safer schools, and audited healthcare infrastructure."
        image="https://sixsigmaconsult.com/wp-content/uploads/2023/08/Slides_8-2048x1152.jpg"
        imageAlt="Ghandhara ECHS sustainable solar and utility development"
        breadcrumbs={[
          { label: 'Who We Are', path: '/who-we-are' },
          { label: 'Corporate Responsibility' },
        ]}
        theme="green"
      />

      <section className="py-16 bg-[#F8FAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {WHO_WE_ARE_DETAILS.corporateResponsibility.map((item, idx) => (
              <StaggerCard
                key={item.title}
                index={idx}
                className="bg-white border border-[#DCE5DF] p-8 space-y-3"
              >
                <div
                  className={`w-11 h-11 text-white flex items-center justify-center ${
                    idx % 2 === 0 ? 'bg-green-gradient' : 'bg-gold-gradient'
                  }`}
                >
                  {idx % 2 === 0 ? (
                    <Leaf className="w-5 h-5" />
                  ) : (
                    <ShieldCheck className="w-5 h-5" />
                  )}
                </div>
                <h2 className="font-display text-xl font-bold text-[#0B2E1E]">{item.title}</h2>
                <p className="text-sm text-[#4A6154] leading-relaxed">{item.detail}</p>
              </StaggerCard>
            ))}
          </div>

          <RevealBlock className="bg-green-gradient text-white p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-white">
                Commitment to Future Generations
              </h3>
              <p className="text-sm text-white/90 mt-1.5 max-w-2xl">
                Every MESCOMM specification prioritizes clean energy integration, electrical life-safety compliance, and resource conservation.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/career/why-join-us')}
              className="px-5 py-2.5 rounded-[2px] bg-white text-[#083B23] hover:bg-[#F2F8F4] text-sm font-bold whitespace-nowrap shrink-0"
            >
              Explore Our Culture &rarr;
            </button>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}
