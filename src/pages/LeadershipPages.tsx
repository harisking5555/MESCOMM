import React from 'react';
import {
  ArrowRight,
  Award,
  Check,
  ShieldCheck,
  Users,
  GraduationCap,
  Briefcase,
} from 'lucide-react';
import {
  FIRM_DETAILS,
  REGISTRATIONS,
  FOUNDER_DATA,
  ORG_DEPARTMENTS,
  CORPORATE_DIVISIONS,
  ASSOCIATES_PROFILES,
  STAFF_PHOTOS,
  CHAR_MINAR_IMAGES,
} from '../data/mescommData';
import { RoutePath, useRouter } from '../context/RouterContext';
import { PageBanner } from '../components/PageBanner';
import { ResilientImage } from '../components/ResilientImage';
import { RevealBlock, StaggerCard } from '../components/MotionPrimitives';

const ASSOCIATE_ROUTES: Record<string, RoutePath> = {
  'naeem-khan': '/associates/naeem-khan',
  'ali-ahmed-siddiqui': '/associates/ali-ahmed-siddiqui',
  'ubaid-yousuf': '/associates/ubaid-yousuf',
};

/* ============================================================================
 * 1. LEADERSHIP OVERVIEW (/leadership)
 * ==========================================================================*/
export function LeadershipOverviewPage() {
  const { navigate } = useRouter();

  return (
    <div>
      <PageBanner
        kicker="Executive Leadership & Directors"
        title="Principal Leadership"
        subtitle="Guided by NED-trained principal engineers with 20–28+ years of local and international experience."
        image={STAFF_PHOTOS[0]}
        imageAlt="MESCOMM principal engineering leadership"
        breadcrumbs={[{ label: 'Leadership' }]}
        theme="green"
      />

      <section className="py-16 bg-white border-b border-[#DCE5DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <RevealBlock className="rounded-none bg-green-gradient text-white p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 flex flex-col sm:flex-row sm:items-center gap-6">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 border-white/90 shadow-lg shrink-0 bg-white/10">
                <ResilientImage
                  src={FOUNDER_DATA.image}
                  alt={`${FOUNDER_DATA.name} — ${FOUNDER_DATA.role}`}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-wider text-white/85">
                  {FOUNDER_DATA.role}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  {FOUNDER_DATA.name}
                </h2>
                <p className="text-xs sm:text-sm text-white/90">{FOUNDER_DATA.credentials}</p>
                <p className="text-sm text-white/95 leading-relaxed pt-1">
                  {FOUNDER_DATA.bioParagraphs[0]}
                </p>
              </div>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3 lg:items-end">
              <button
                type="button"
                onClick={() => navigate('/who-we-are/ceos-vision')}
                className="w-full lg:w-auto px-5 py-3 rounded-[2px] bg-white text-[#083B23] hover:bg-[#F2F8F4] text-sm font-bold transition-colors text-center"
              >
                Read CEO’s Vision &rarr;
              </button>
              <button
                type="button"
                onClick={() => navigate('/leadership/our-team')}
                className="w-full lg:w-auto px-5 py-3 rounded-[2px] border border-white/50 hover:bg-white/10 text-white text-sm font-semibold transition-colors text-center"
              >
                View Full Organogram
              </button>
            </div>
          </RevealBlock>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#986914] mb-1.5">
              Directors & Principal Associates
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2E1E] mb-6">
              Discipline Directors
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#E7D8B7]">
              {ASSOCIATES_PROFILES.map((assoc, idx) => (
                <StaggerCard
                  key={assoc.id}
                  index={idx}
                  className="bg-[#FAF6EE] border-r border-b border-[#E7D8B7] p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-[#C6922E] shadow-sm shrink-0 bg-white">
                        <ResilientImage
                          src={assoc.image}
                          alt={`${assoc.name} — ${assoc.title}`}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div>
                        <p className="font-mono text-[11px] font-bold text-[#986914] mb-0.5">
                          {assoc.experience}
                        </p>
                        <h4 className="font-display text-lg font-bold text-[#0B2E1E] leading-snug">
                          {assoc.name}
                        </h4>
                        <p className="text-xs font-semibold text-[#986914] mt-0.5">
                          {assoc.title}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-[#4A6154] leading-relaxed line-clamp-4">
                      {assoc.bio[0]}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate(ASSOCIATE_ROUTES[assoc.id])}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#986914] hover:underline self-start"
                  >
                    <span>Open Full Profile</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </StaggerCard>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 2. OUR TEAM & ORGANOGRAM (/leadership/our-team)
 * ==========================================================================*/
export function OurTeamPage() {
  const { navigate } = useRouter();

  return (
    <div>
      <PageBanner
        kicker="MESCOMM Team & Associates"
        title="Our Engineering Team & Organogram"
        subtitle="Multi-disciplinary electrical, IT/ELV, mechanical, structural, and site supervision specialists."
        image={STAFF_PHOTOS[1]}
        imageAlt="MESCOMM engineering team collaborating on technical designs"
        breadcrumbs={[{ label: 'Leadership', path: '/leadership' }, { label: 'Our Team' }]}
        theme="green"
      />

      <section className="py-16 bg-[#F8FAF9] border-b border-[#DCE5DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealBlock className="mb-10">
            <p className="text-xs font-bold uppercase tracking-wider text-[#11663E] mb-2">
              Organizational Hierarchy
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2E1E]">
              MESCOMM Organogram
            </h2>
          </RevealBlock>

          <RevealBlock direction="down" className="max-w-xl mx-auto mb-8">
            <button
              type="button"
              onClick={() => navigate('/who-we-are/ceos-vision')}
              className="w-full text-center p-6 rounded-none bg-green-gradient bg-green-gradient-hover text-white transition-all flex flex-col items-center"
            >
              <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-white/90 shadow-md mb-3 bg-white/10">
                <ResilientImage
                  src={FOUNDER_DATA.image}
                  alt={`${FOUNDER_DATA.name} — ${FOUNDER_DATA.role}`}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <p className="text-xs font-semibold text-white/85 mb-1">Founder & CEO</p>
              <h3 className="font-display text-xl font-bold text-white">{FOUNDER_DATA.name}</h3>
              <p className="text-xs text-white/90 mt-1">
                Electrical Engineer, B.E & M.E in Power System &middot; 28+ Years Exp.
              </p>
            </button>
          </RevealBlock>

          <div className="max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {CORPORATE_DIVISIONS.map((div) => (
              <div
                key={div}
                className="p-4 rounded-none bg-[#FAF6EE] border border-[#E7D8B7] text-center text-sm font-semibold text-[#5D4312]"
              >
                {div}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 border-t border-l border-[#DCE5DF]">
            {ORG_DEPARTMENTS.map((dept, idx) => {
              const matchedAssoc = ASSOCIATES_PROFILES.find(
                (a) => a.name.toLowerCase() === dept.leadName.toLowerCase()
              );
              return (
              <StaggerCard
                key={dept.id}
                index={idx}
                className="bg-white border-r border-b border-[#DCE5DF] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="pb-4 mb-4 border-b border-[#E6EEE9]">
                    <p className="text-xs font-bold text-[#11663E] mb-2">{dept.department}</p>
                    <div className="flex items-center gap-3">
                      {matchedAssoc && (
                        <div className="w-12 h-12 rounded-full overflow-hidden border border-[#11663E] shrink-0">
                          <ResilientImage
                            src={matchedAssoc.image}
                            alt={dept.leadName}
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                      )}
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#0B2E1E] leading-snug">
                          {dept.leadName}
                        </h3>
                        <p className="text-xs font-medium text-[#33483D] mt-0.5">{dept.leadTitle}</p>
                      </div>
                    </div>
                    <p className="text-xs text-[#556B5E] mt-2">{dept.leadCredentials}</p>
                  </div>

                  {dept.members.length > 0 && (
                    <div className="divide-y divide-[#E6EEE9] mb-4">
                      {dept.members.map((m) => (
                        <div key={m.name} className="py-2.5">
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
                        <Users className="w-3.5 h-3.5 text-[#11663E] shrink-0" />
                        <span>{sr}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerCard>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#986914] mb-1.5">
                Associates & Partners
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2E1E]">
                Director Biographies
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/career/job-opportunities')}
              className="px-4 py-2.5 rounded-[2px] bg-gold-gradient bg-gold-gradient-hover text-white text-xs font-bold whitespace-nowrap shrink-0"
            >
              Join Our Team &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#DCE5DF]">
            {ASSOCIATES_PROFILES.map((assoc, idx) => (
              <StaggerCard
                key={assoc.id}
                index={idx}
                className="p-6 sm:p-7 border-r border-b border-[#DCE5DF] bg-[#F8FAF9] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-[#11663E] shadow-sm shrink-0 bg-white">
                      <ResilientImage
                        src={assoc.image}
                        alt={`${assoc.name} — ${assoc.title}`}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold text-[#11663E] mb-0.5">
                        {assoc.discipline}
                      </p>
                      <h3 className="font-display text-lg font-bold text-[#0B2E1E] leading-snug">
                        {assoc.name}
                      </h3>
                      <p className="text-xs font-medium text-[#4A6154] mt-0.5">{assoc.title}</p>
                    </div>
                  </div>
                  <p className="text-sm text-[#4A6154] leading-relaxed line-clamp-4">
                    {assoc.bio[0]}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate(ASSOCIATE_ROUTES[assoc.id])}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#11663E] hover:underline self-start"
                >
                  <span>Open Full Profile</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </StaggerCard>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F8FAF9] border-t border-[#DCE5DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-wider text-[#11663E] mb-1.5">
              People of MESCOMM
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2E1E]">
              Engineering Team & Studio
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STAFF_PHOTOS.map((photoUrl, idx) => (
              <StaggerCard
                key={photoUrl}
                index={idx}
                className="aspect-[4/3] overflow-hidden border border-[#DCE5DF] bg-white"
              >
                <ResilientImage
                  src={photoUrl}
                  alt={`MESCOMM engineering staff member ${idx + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                />
              </StaggerCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 3. AWARDS & ACCREDITATION (/leadership/awards-accreditation) — Gold Theme
 * ==========================================================================*/
export function AwardsAccreditationPage() {
  const { navigate } = useRouter();

  const professionalCredentials = [
    {
      title: 'Pakistan Engineering Council (PEC)',
      badge: FIRM_DETAILS.pecLicense,
      detail:
        'Licensed consulting engineering firm authorized for multi-disciplinary feasibility, design vetting, tender documentation, and construction supervision.',
    },
    {
      title: 'SECP Corporate Incorporation',
      badge: `CIN ${FIRM_DETAILS.secpCin}`,
      detail: `Incorporated on ${FIRM_DETAILS.established} as ${FIRM_DETAILS.status} adhering to corporate governance norms.`,
    },
    {
      title: 'Federal Board of Revenue (NTN)',
      badge: `NTN ${FIRM_DETAILS.ntn}`,
      detail:
        'Verified active corporate taxpayer meeting statutory prequalification requirements for public-sector and institutional tenders.',
    },
    {
      title: 'NED University Alumni Leadership',
      badge: 'B.E. & M.E. Credentials',
      detail:
        'Principal directors holding civil, electrical, mechanical, and computer systems degrees from NED University Karachi & Ryerson University Toronto.',
    },
    {
      title: 'Global IT & Network Certifications',
      badge: 'VCP6 · MCSE · CCNA · SCCM',
      detail:
        'Certified enterprise network, server infrastructure, and ELV engineering credentials brought from 13+ years of Canadian and regional practice.',
    },
    {
      title: 'Infrastructure & Industrial Track Record',
      badge: 'PEC · KCIP · GWADAR',
      detail:
        'Proven track record across Forman Christian College Lahore (160 Acres), Gwadar mega-townships, Metromax KCIP, and major civic roundabout upgrades.',
    },
  ];

  return (
    <div>
      <PageBanner
        kicker="Statutory Licensing & Professional Credentials"
        title="Awards & Accreditation"
        subtitle="Licensed by PEC, incorporated with SECP, and led by internationally certified engineers."
        image={CHAR_MINAR_IMAGES[3]}
        imageAlt="Official engineering credentials and flagship urban engineering showcase"
        breadcrumbs={[
          { label: 'Leadership', path: '/leadership' },
          { label: 'Awards & Accreditation' },
        ]}
        theme="gold"
      />

      <section className="py-16 bg-[#FAF6EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#E7D8B7] bg-white">
            {REGISTRATIONS.map((reg, idx) => (
              <StaggerCard
                key={reg.id}
                index={idx}
                className="border-r border-b border-[#E7D8B7] p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 bg-gold-gradient text-white flex items-center justify-center mb-5">
                    <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <p className="text-xs font-medium text-[#556B5E] mb-1">{reg.authority}</p>
                  <h2 className="font-display text-xl font-bold text-[#0B2E1E] mb-4">
                    {reg.title}
                  </h2>
                  <div className="py-3 border-y border-[#E7D8B7] mb-4">
                    <p className="text-xs text-[#5D4312]">{reg.registrationLabel}</p>
                    <p className="font-mono text-lg font-bold text-[#986914] tabular-nums mt-0.5">
                      {reg.registrationNumber}
                    </p>
                  </div>
                  <p className="text-sm text-[#4A6154] leading-relaxed">{reg.summary}</p>
                </div>
              </StaggerCard>
            ))}
          </div>

          <div className="bg-white border border-[#E7D8B7] rounded-none p-6 sm:p-8">
            <div className="mb-8">
              <p className="text-xs font-bold uppercase tracking-wider text-[#986914] mb-1.5">
                Accreditations & Recognition
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2E1E]">
                Institutional Qualifications & Engineering Honors
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E7D8B7]">
              {professionalCredentials.map((cred) => (
                <div
                  key={cred.title}
                  className="p-6 bg-[#FAF6EE]/60 border-r border-b border-[#E7D8B7] space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Award className="w-5 h-5 text-[#986914] shrink-0" />
                    <span className="font-mono text-[11px] font-bold text-[#986914]">
                      {cred.badge}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-bold text-[#0B2E1E]">{cred.title}</h3>
                  <p className="text-xs text-[#4A6154] leading-relaxed">{cred.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <RevealBlock className="bg-gold-gradient text-white rounded-none p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-xl font-bold text-white">
                Request Official Pre-Qualification Dossier
              </h3>
              <p className="mt-1 text-sm text-white/95 max-w-2xl">
                Obtain verified copies of our PEC CONSULT/2813 license, SECP certificate, NTN registration, and principal CVs for tender submissions.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[2px] bg-white text-[#6E490A] hover:bg-[#FAF6EE] text-sm font-bold transition-colors whitespace-nowrap shrink-0"
            >
              <span>Request Dossier</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 4. ASSOCIATE PROFILE PAGE (/associates/:id)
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
        image={STAFF_PHOTOS[2]}
        imageAlt={`${assoc.name} — ${assoc.title}`}
        breadcrumbs={[
          { label: 'Our Team', path: '/leadership/our-team' },
          { label: assoc.name },
        ]}
        theme="green"
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <RevealBlock direction="left" className="lg:col-span-4 space-y-6">
            <div className="p-6 sm:p-7 rounded-none bg-[#F8FAF9] border border-[#DCE5DF] space-y-4">
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-[#11663E] shadow-sm bg-white">
                <ResilientImage
                  src={assoc.image}
                  alt={`${assoc.name} — ${assoc.title}`}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-[#0B2E1E]">{assoc.name}</h2>
                <p className="text-sm font-semibold text-[#11663E] mt-0.5">{assoc.title}</p>
              </div>
              <div className="space-y-2.5 pt-3 border-t border-[#DCE5DF] text-xs text-[#4A6154]">
                <p className="flex items-start gap-2">
                  <Briefcase className="w-4 h-4 text-[#11663E] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#0B2E1E]">Discipline:</strong> {assoc.discipline}
                  </span>
                </p>
                <p className="flex items-start gap-2">
                  <GraduationCap className="w-4 h-4 text-[#11663E] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#0B2E1E]">Education:</strong> {assoc.education}
                  </span>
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
                        className="text-xs font-mono text-[#11663E] flex items-center gap-1.5"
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
                onClick={() => navigate('/leadership/our-team')}
                className="px-4 py-2.5 rounded-[2px] border border-[#DCE5DF] hover:border-[#11663E] text-sm font-semibold text-[#0B2E1E]"
              >
                &larr; Back to Organogram & Team
              </button>
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="px-5 py-2.5 rounded-[2px] bg-green-gradient bg-green-gradient-hover text-white text-sm font-semibold"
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
