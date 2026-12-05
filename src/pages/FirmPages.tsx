import React from 'react';
import {
  ArrowRight,
  Award,
  Check,
  ShieldCheck,
  Users,
  GraduationCap,
  Briefcase,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react';
import {
  FIRM_DETAILS,
  REGISTRATIONS,
  INTRO_DATA,
  FOUNDER_DATA,
  ORG_DEPARTMENTS,
  CORPORATE_DIVISIONS,
  ASSOCIATES_PROFILES,
  VISION_MISSION_VALUES,
  IMAGES,
} from '../data/mescommData';
import { RoutePath, useRouter } from '../context/RouterContext';
import { PageBanner } from '../components/PageBanner';
import { RevealBlock, StaggerCard } from '../components/MotionPrimitives';

/* ============================================================================
 * 1. ABOUT US PAGE (/about-us)
 * ==========================================================================*/
export function AboutUsPage() {
  const { navigate } = useRouter();

  return (
    <div>
      <PageBanner
        kicker="About Us · Reliable Engineering Excellence"
        title="Independent Engineering Consultancy Built on Trust & Technical Precision"
        subtitle="Independent MEP, Fire Protection, Communication/ELV & Structure consultancy."
        image={IMAGES.heroSkyline}
        imageAlt="Modern commercial complex engineered by MESCOMM"
        breadcrumbs={[{ label: 'About Us' }]}
      />

      <section className="py-16 bg-white border-b border-[#DCE5DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <RevealBlock direction="left" className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2E1E]">
              Who We Are
            </h2>
            <p className="text-base text-[#33483D] leading-relaxed">{INTRO_DATA.overview}</p>
            <p className="text-base text-[#4A6154] leading-relaxed">{INTRO_DATA.independence}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="p-6 rounded-2xl bg-[#F8FAF9] border border-[#DCE5DF]">
                <h3 className="font-display text-base font-bold text-[#0B2E1E] mb-3">
                  Six Core Disciplines
                </h3>
                <ul className="space-y-2">
                  {INTRO_DATA.disciplines.map((d) => (
                    <li key={d} className="flex items-center gap-2 text-sm text-[#33483D]">
                      <Check className="w-4 h-4 text-[#0B4F30] shrink-0" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8FAF9] border border-[#DCE5DF]">
                <h3 className="font-display text-base font-bold text-[#0B2E1E] mb-3">
                  Six Sectors Served
                </h3>
                <ul className="space-y-2">
                  {INTRO_DATA.sectorsServed.map((s) => (
                    <li key={s} className="flex items-center gap-2 text-sm text-[#33483D]">
                      <Check className="w-4 h-4 text-[#0B4F30] shrink-0" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </RevealBlock>

          <RevealBlock direction="right" className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-2xl bg-[#0B4F30] text-white space-y-4">
              <p className="text-xs font-semibold text-white/85">Recognized For</p>
              <h3 className="font-display text-xl font-bold text-white">
                Complete Engineering Under One Window
              </h3>
              <ul className="space-y-2.5">
                {INTRO_DATA.recognizedFor.map((r) => (
                  <li key={r} className="flex items-start gap-2.5 text-sm text-white/95">
                    <Check className="w-4 h-4 text-white shrink-0 mt-0.5" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-[#F8FAF9] border border-[#DCE5DF] space-y-3">
              <h4 className="font-display text-base font-bold text-[#0B2E1E]">
                Explore More About MESCOMM
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  { label: 'Firm Details', path: '/firm-overview' as RoutePath },
                  { label: 'PEC & SECP Licenses', path: '/registrations' as RoutePath },
                  { label: 'Vision & Mission', path: '/vision-values' as RoutePath },
                  { label: '8 Core Values', path: '/core-values' as RoutePath },
                  { label: 'Founder & CEO', path: '/leadership/founder-ceo' as RoutePath },
                  { label: 'Team & Organogram', path: '/team-associates' as RoutePath },
                ].map((link) => (
                  <button
                    key={link.path}
                    type="button"
                    onClick={() => navigate(link.path)}
                    className="text-left px-3.5 py-2.5 rounded-lg bg-white border border-[#DCE5DF] hover:border-[#0B4F30] text-xs font-semibold text-[#0B2E1E] flex items-center justify-between transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#0B4F30]" />
                  </button>
                ))}
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 2. FIRM DETAILS & OVERVIEW PAGE (/firm-overview)
 * ==========================================================================*/
export function FirmOverviewPage() {
  const { navigate } = useRouter();

  const detailRows = [
    { label: 'Name', value: FIRM_DETAILS.name },
    { label: 'Address', value: FIRM_DETAILS.address },
    { label: 'Company Established', value: FIRM_DETAILS.established },
    { label: 'PEC License Number', value: FIRM_DETAILS.pecLicense, mono: true },
    { label: 'SECP Corporate Identification Number', value: FIRM_DETAILS.secpCin, mono: true },
    { label: 'National Tax Number', value: FIRM_DETAILS.ntn, mono: true },
    { label: 'Email ID', value: `${FIRM_DETAILS.emailPrimary} | ${FIRM_DETAILS.emailCeo}` },
    { label: 'Contact', value: `${FIRM_DETAILS.phoneOfficial} | ${FIRM_DETAILS.phoneMobile} | ${FIRM_DETAILS.phoneLandline}`, mono: true },
    { label: 'Status of Firm', value: FIRM_DETAILS.status },
    { label: 'Website', value: FIRM_DETAILS.website },
  ];

  return (
    <div>
      <PageBanner
        kicker="Corporate Profile · MESCOMM Consulting Engineers Pvt. Ltd."
        title="Firm Details & Corporate Profile"
        subtitle="Karachi-headquartered consultancy serving Pakistan and international markets."
        image={IMAGES.heroSkyline}
        imageAlt="Modern commercial complex engineered with sustainable MEP systems"
        breadcrumbs={[{ label: 'About Us', path: '/about-us' }, { label: 'Firm Details' }]}
      />

      <section className="py-16 bg-white border-b border-[#DCE5DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <RevealBlock direction="left" className="lg:col-span-7">
            <div className="bg-[#F8FAF9] border border-[#DCE5DF] rounded-2xl overflow-hidden">
              <div className="px-6 py-4 bg-[#0B4F30] text-white">
                <h2 className="font-display text-lg font-bold text-white">
                  Official Firm Particulars
                </h2>
              </div>
              <dl className="divide-y divide-[#E4ECE7]">
                {detailRows.map((row) => (
                  <div
                    key={row.label}
                    className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-6"
                  >
                    <dt className="text-xs font-semibold text-[#556B5E] sm:w-56 shrink-0">
                      {row.label}
                    </dt>
                    <dd
                      className={`text-sm font-medium text-[#0F1E16] ${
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

          <RevealBlock direction="right" className="lg:col-span-5 space-y-6">
            <div className="p-7 rounded-2xl bg-[#F2F8F4] border border-[#DCE5DF] space-y-4">
              <h3 className="font-display text-xl font-bold text-[#0B2E1E]">
                MESCOMM Independence
              </h3>
              <p className="text-sm text-[#33483D] leading-relaxed">{INTRO_DATA.lead}</p>
              <p className="text-sm text-[#4A6154] leading-relaxed">{INTRO_DATA.independence}</p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate('/registrations')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B4F30] hover:bg-[#11663E] text-white text-sm font-semibold transition-colors"
              >
                <span>Registrations & Certificates</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/team-associates')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#DCE5DF] hover:border-[#0B4F30] text-[#0B2E1E] text-sm font-semibold transition-colors"
              >
                <span>Team & Organogram</span>
              </button>
            </div>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 3. REGISTRATIONS & CERTIFICATES PAGE (/registrations)
 * ==========================================================================*/
export function RegistrationsPage() {
  const { navigate } = useRouter();

  return (
    <div>
      <PageBanner
        kicker="Statutory Compliance & Licensing"
        title="Registrations & Certificates"
        subtitle="Active statutory licensing with PEC, SECP, and FBR."
        image={IMAGES.bimStructure}
        imageAlt="Engineering consultancy documentation and technical plans"
        breadcrumbs={[{ label: 'About Us', path: '/about-us' }, { label: 'Registrations' }]}
      />

      <section className="py-16 bg-[#F8FAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REGISTRATIONS.map((reg, idx) => (
              <StaggerCard
                key={reg.id}
                index={idx}
                direction={idx === 0 ? 'left' : idx === 2 ? 'right' : 'up'}
                className="bg-white border border-[#DCE5DF] rounded-2xl p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#0B4F30] text-white flex items-center justify-center mb-5">
                    <ShieldCheck className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <p className="text-xs font-medium text-[#556B5E] mb-1">{reg.authority}</p>
                  <h2 className="font-display text-xl font-bold text-[#0B2E1E] mb-4">
                    {reg.title}
                  </h2>
                  <div className="p-4 rounded-xl bg-[#F4F8F5] border border-[#DCE5DF] mb-4">
                    <p className="text-xs text-[#556B5E]">{reg.registrationLabel}</p>
                    <p className="font-mono text-lg font-bold text-[#0B4F30] tabular-nums mt-0.5">
                      {reg.registrationNumber}
                    </p>
                  </div>
                  <p className="text-sm text-[#4A6154] leading-relaxed">{reg.summary}</p>
                </div>
              </StaggerCard>
            ))}
          </div>

          <RevealBlock className="mt-12 bg-[#0B4F30] text-white rounded-2xl p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-xl font-bold text-white">
                Prequalification & Corporate Verification
              </h3>
              <p className="mt-1 text-sm text-white/90 max-w-2xl">
                Incorporated on {FIRM_DETAILS.established} as a {FIRM_DETAILS.status}, MESCOMM is eligible for national and international public-sector, industrial, and commercial consultancy tenders.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-[#0B2E1E] hover:bg-[#F2F8F4] text-sm font-bold transition-colors whitespace-nowrap shrink-0"
            >
              <span>Request Prequalification Pack</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 4. VISION & MISSION PAGE (/vision-values)
 * ==========================================================================*/
export function VisionValuesPage() {
  const { navigate } = useRouter();

  return (
    <div>
      <PageBanner
        kicker="Guiding Ethos · Reliable Engineering Excellence"
        title="Vision & Mission"
        subtitle="Combining creativity with technical precision in every assignment."
        image={IMAGES.campusHealthcare}
        imageAlt="Modern sustainable campus architecture"
        breadcrumbs={[{ label: 'About Us', path: '/about-us' }, { label: 'Vision & Mission' }]}
      />

      <section className="py-16 bg-white border-b border-[#DCE5DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <RevealBlock direction="left" className="p-8 sm:p-10 rounded-2xl bg-[#0B4F30] text-white">
            <p className="text-xs font-semibold tracking-wide text-white/85 mb-3">
              Our Vision
            </p>
            <h2 className="font-display text-2xl font-bold text-white mb-4">
              Transformative Engineering for Future Generations
            </h2>
            <p className="text-base text-white/95 leading-relaxed">
              “{VISION_MISSION_VALUES.vision}”
            </p>
          </RevealBlock>

          <RevealBlock
            direction="right"
            delay={0.08}
            className="p-8 sm:p-10 rounded-2xl bg-[#F2F8F4] border border-[#DCE5DF]"
          >
            <p className="text-xs font-semibold tracking-wide text-[#0B4F30] mb-3">
              Our Mission
            </p>
            <h2 className="font-display text-2xl font-bold text-[#0B2E1E] mb-4">
              Creativity Combined With Technical Precision
            </h2>
            <p className="text-base text-[#33483D] leading-relaxed">
              {VISION_MISSION_VALUES.mission}
            </p>
          </RevealBlock>
        </div>
      </section>

      <section className="py-12 bg-[#F8FAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-xl font-bold text-[#0B2E1E]">
              Explore Our Eight Core Values
            </h3>
            <p className="text-sm text-[#4A6154]">
              Integrity, Excellence, Sustainability, Innovation, Accountability, Client Focused, Teamwork, and Resilience.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/core-values')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B4F30] text-white text-sm font-semibold whitespace-nowrap shrink-0"
          >
            <span>View Core Values Page</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 5. DEDICATED CORE VALUES PAGE (/core-values)
 * ==========================================================================*/
export function CoreValuesPage() {
  return (
    <div>
      <PageBanner
        kicker="MESCOMM Standards"
        title="Eight Core Values"
        subtitle="Eight core principles guiding our engineering culture and delivery."
        image={IMAGES.heroSkyline}
        imageAlt="Modern engineering landmark"
        breadcrumbs={[
          { label: 'About Us', path: '/about-us' },
          { label: 'Core Values' },
        ]}
      />

      <section className="py-16 bg-[#F8FAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VISION_MISSION_VALUES.coreValues.map((val, idx) => (
            <StaggerCard
              key={val.index}
              index={idx}
              direction={idx % 2 === 0 ? 'up' : 'down'}
              className="bg-white border border-[#DCE5DF] rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <span className="font-mono text-sm font-bold text-[#0B4F30] tabular-nums">
                  {val.index}.
                </span>
                <h2 className="font-display text-lg font-bold text-[#0B2E1E] mt-2 mb-2">
                  {val.title}
                </h2>
                <p className="text-sm text-[#4A6154] leading-relaxed">{val.description}</p>
              </div>
            </StaggerCard>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 6. FOUNDER & CEO PAGE (/leadership/founder-ceo)
 * ==========================================================================*/
export function FounderCeoPage() {
  const { navigate } = useRouter();

  return (
    <div>
      <PageBanner
        kicker="Founder & CEO"
        title={FOUNDER_DATA.name}
        subtitle={`${FOUNDER_DATA.role} · ${FOUNDER_DATA.experience}`}
        image={IMAGES.powerSubstation}
        imageAlt="Medium voltage substation and power systems engineering"
        breadcrumbs={[
          { label: 'About Us', path: '/about-us' },
          { label: 'Founder & CEO' },
        ]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <RevealBlock direction="left" className="lg:col-span-5">
            <div className="bg-[#F8FAF9] border border-[#DCE5DF] rounded-2xl p-7 sm:p-8 space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#0B4F30] mb-1">Principal Profile</p>
                <h2 className="font-display text-2xl font-bold text-[#0B2E1E]">
                  {FOUNDER_DATA.name}
                </h2>
                <p className="text-sm font-medium text-[#4A6154] mt-1">{FOUNDER_DATA.role}</p>
              </div>

              <div className="space-y-3 pt-4 border-t border-[#E4ECE7] text-sm text-[#33483D]">
                <p className="flex items-start gap-2.5">
                  <GraduationCap className="w-4 h-4 text-[#0B4F30] shrink-0 mt-1" />
                  <span>{FOUNDER_DATA.credentials}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Briefcase className="w-4 h-4 text-[#0B4F30] shrink-0" />
                  <span>{FOUNDER_DATA.experience}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#0B4F30] shrink-0" />
                  <a
                    href={`mailto:${FIRM_DETAILS.emailCeo}`}
                    className="text-[#0B4F30] font-semibold hover:underline"
                  >
                    {FIRM_DETAILS.emailCeo}
                  </a>
                </p>
                <p className="flex items-center gap-2.5 font-mono tabular-nums">
                  <Phone className="w-4 h-4 text-[#0B4F30] shrink-0" />
                  <span>{FIRM_DETAILS.phoneMobile}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#0B4F30] shrink-0 mt-1" />
                  <span>{FIRM_DETAILS.shortAddress}</span>
                </p>
              </div>

              <div className="p-5 rounded-xl bg-[#0B4F30] text-white">
                <p className="text-xs font-semibold text-white/85 mb-1">Leadership Mission</p>
                <p className="text-sm text-white leading-relaxed">“{FOUNDER_DATA.mission}”</p>
              </div>
            </div>
          </RevealBlock>

          <RevealBlock direction="right" delay={0.08} className="lg:col-span-7 space-y-8">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#0B2E1E] mb-4">
                Professional Biography & Track Record
              </h3>
              <div className="space-y-4 text-base text-[#33483D] leading-relaxed">
                {FOUNDER_DATA.bioParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-display text-xl font-bold text-[#0B2E1E] mb-4">
                Areas of Expertise
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {FOUNDER_DATA.expertise.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 p-3.5 rounded-xl bg-[#F8FAF9] border border-[#DCE5DF] text-sm font-medium text-[#0B2E1E]"
                  >
                    <Check className="w-4 h-4 text-[#0B4F30] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate('/team-associates')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B4F30] hover:bg-[#11663E] text-white text-sm font-semibold transition-colors"
              >
                <span>View Team & Organogram</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/projects/audits-reviews')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#DCE5DF] hover:border-[#0B4F30] text-[#0B2E1E] text-sm font-semibold transition-colors"
              >
                <span>Electrical Audits & Reviews</span>
              </button>
            </div>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 7. TEAM & ORGANOGRAM PAGE (/team-associates)
 * ==========================================================================*/
export function TeamAssociatesPage() {
  const { navigate } = useRouter();

  const associateRoutes: Record<string, RoutePath> = {
    'naeem-khan': '/associates/naeem-khan',
    'ali-ahmed-siddiqui': '/associates/ali-ahmed-siddiqui',
    'ubaid-yousuf': '/associates/ubaid-yousuf',
  };

  return (
    <div>
      <PageBanner
        kicker="MESCOMM Team & Associates"
        title="Engineering Team & Corporate Organogram"
        subtitle="Directors, principal engineers, and specialist MEP & structural teams."
        image={IMAGES.bimStructure}
        imageAlt="MESCOMM engineering team collaborating on technical designs"
        breadcrumbs={[{ label: 'About Us', path: '/about-us' }, { label: 'Team & Associates' }]}
      />

      <section className="py-16 bg-[#F8FAF9] border-b border-[#DCE5DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealBlock className="mb-10">
            <p className="text-xs font-semibold tracking-wide text-[#0B4F30] mb-2">
              Organizational Structure
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2E1E]">
              MESCOMM Organogram
            </h2>
          </RevealBlock>

          <RevealBlock direction="down" className="max-w-xl mx-auto mb-8">
            <button
              type="button"
              onClick={() => navigate('/leadership/founder-ceo')}
              className="w-full text-center p-6 rounded-2xl bg-[#0B4F30] text-white hover:bg-[#11663E] transition-colors"
            >
              <p className="text-xs font-semibold text-white/85 mb-1">Founder & CEO</p>
              <h3 className="font-display text-xl font-bold text-white">{FOUNDER_DATA.name}</h3>
              <p className="text-xs text-white/90 mt-1">
                Electrical Engineer, B.E & M.E in Power System &middot; 28 Years of Exp.
              </p>
            </button>
          </RevealBlock>

          <div className="max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {CORPORATE_DIVISIONS.map((div) => (
              <div
                key={div}
                className="p-4 rounded-xl bg-white border border-[#DCE5DF] text-center text-sm font-semibold text-[#0B2E1E]"
              >
                {div}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {ORG_DEPARTMENTS.map((dept, idx) => (
              <StaggerCard
                key={dept.id}
                index={idx}
                className="bg-white border border-[#DCE5DF] rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="pb-4 mb-4 border-b border-[#E6EEE9]">
                    <p className="text-xs font-semibold text-[#0B4F30] mb-1">
                      {dept.department}
                    </p>
                    <h3 className="font-display text-lg font-bold text-[#0B2E1E]">
                      {dept.leadName}
                    </h3>
                    <p className="text-xs font-medium text-[#33483D] mt-0.5">
                      {dept.leadTitle}
                    </p>
                    <p className="text-xs text-[#556B5E] mt-1">{dept.leadCredentials}</p>
                  </div>

                  {dept.members.length > 0 && (
                    <div className="space-y-3 mb-4">
                      {dept.members.map((m) => (
                        <div key={m.name} className="p-3 rounded-xl bg-[#F8FAF9] border border-[#E6EEE9]">
                          <p className="text-sm font-semibold text-[#0B2E1E]">{m.name}</p>
                          <p className="text-xs text-[#33483D]">{m.role}</p>
                          <p className="text-xs text-[#556B5E] mt-0.5">{m.credentials}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-[#EEF3EF]">
                  <p className="text-xs text-[#556B5E] font-medium mb-1">Department Pool</p>
                  <ul className="space-y-1">
                    {dept.supportRoles.map((sr) => (
                      <li key={sr} className="text-xs text-[#33483D] flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-[#0B4F30] shrink-0" />
                        <span>{sr}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerCard>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-semibold tracking-wide text-[#0B4F30] mb-2">
              Associates & Partners
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2E1E]">
              Dedicated Associate & Director Profiles
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ASSOCIATES_PROFILES.map((assoc, idx) => (
              <StaggerCard
                key={assoc.id}
                index={idx}
                className="p-7 rounded-2xl border border-[#DCE5DF] bg-[#F8FAF9] flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-semibold text-[#0B4F30] mb-1">{assoc.discipline}</p>
                  <h3 className="font-display text-xl font-bold text-[#0B2E1E]">
                    {assoc.name}
                  </h3>
                  <p className="text-xs font-medium text-[#4A6154] mb-4">{assoc.title}</p>
                  <p className="text-sm text-[#4A6154] leading-relaxed line-clamp-4">
                    {assoc.bio[0]}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate(associateRoutes[assoc.id])}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B4F30] hover:underline self-start"
                >
                  <span>Open Full Profile Page</span>
                  <ArrowRight className="w-4 h-4" />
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
 * 8. DEDICATED INDIVIDUAL ASSOCIATE PROFILE PAGE (/associates/:id)
 * ==========================================================================*/
export function AssociateDetailPage({ associateId }: { associateId: string }) {
  const { navigate } = useRouter();
  const assoc =
    ASSOCIATES_PROFILES.find((a) => a.id === associateId) ?? ASSOCIATES_PROFILES[0];

  return (
    <div>
      <PageBanner
        kicker="Associates & Partners"
        title={assoc.name}
        subtitle={`${assoc.title} · ${assoc.experience}`}
        image={IMAGES.bimStructure}
        imageAlt={`${assoc.name} — ${assoc.title}`}
        breadcrumbs={[
          { label: 'Team & Associates', path: '/team-associates' },
          { label: assoc.name },
        ]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <RevealBlock direction="left" className="lg:col-span-4 space-y-6">
            <div className="p-7 rounded-2xl bg-[#F8FAF9] border border-[#DCE5DF] space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#0B4F30] text-white flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-[#0B2E1E]">{assoc.name}</h2>
                <p className="text-sm font-semibold text-[#0B4F30] mt-0.5">{assoc.title}</p>
              </div>
              <div className="space-y-2.5 pt-3 border-t border-[#DCE5DF] text-xs text-[#4A6154]">
                <p>
                  <strong className="text-[#0B2E1E]">Discipline:</strong> {assoc.discipline}
                </p>
                <p>
                  <strong className="text-[#0B2E1E]">Education:</strong> {assoc.education}
                </p>
                <p>
                  <strong className="text-[#0B2E1E]">Experience:</strong> {assoc.experience}
                </p>
              </div>

              {assoc.certifications && (
                <div className="pt-3 border-t border-[#DCE5DF]">
                  <p className="text-xs font-semibold text-[#0B2E1E] mb-2">
                    Professional Certifications
                  </p>
                  <ul className="space-y-1.5">
                    {assoc.certifications.map((cert) => (
                      <li
                        key={cert}
                        className="text-xs font-mono text-[#0B4F30] flex items-center gap-1.5"
                      >
                        <Check className="w-3.5 h-3.5 shrink-0" />
                        <span>{cert}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </RevealBlock>

          <RevealBlock direction="right" className="lg:col-span-8 space-y-6">
            <h3 className="font-display text-2xl font-bold text-[#0B2E1E]">
              Career Profile & Leadership Scope
            </h3>
            <div className="space-y-4 text-base text-[#33483D] leading-relaxed">
              {assoc.bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="pt-6 border-t border-[#E6EEE9] flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate('/team-associates')}
                className="px-4 py-2.5 rounded-lg border border-[#DCE5DF] hover:border-[#0B4F30] text-sm font-semibold text-[#0B2E1E]"
              >
                &larr; Back to Organogram & Team
              </button>
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="px-5 py-2.5 rounded-lg bg-[#0B4F30] hover:bg-[#11663E] text-white text-sm font-semibold"
              >
                Contact Leadership Team
              </button>
            </div>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}
