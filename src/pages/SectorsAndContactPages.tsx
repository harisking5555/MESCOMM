import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  Mail,
  Phone,
  MapPin,
  Globe,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import {
  SECTOR_PROFILES,
  INTRO_DATA,
  FIRM_DETAILS,
  SERVICE_CATEGORIES,
  IMAGES,
} from '../data/mescommData';
import { useRouter } from '../context/RouterContext';
import { PageBanner } from '../components/PageBanner';
import { ResilientImage } from '../components/ResilientImage';
import { StaggerCard, RevealBlock } from '../components/MotionPrimitives';
import { SocialIcons } from '../components/SocialIcons';

/* ============================================================================
 * 1. SECTORS SERVED PAGE (/sectors)
 * ==========================================================================*/
export function SectorsPage() {
  const { navigate } = useRouter();

  return (
    <div>
      <PageBanner
        kicker="Industry Coverage"
        title="Six Core Sectors Served Across Pakistan & International Markets"
        subtitle="Industrial, Commercial, Residential, Healthcare, Educational & Infrastructure."
        image={IMAGES.heroSkyline}
        imageAlt="Commercial and sustainable infrastructure development"
        breadcrumbs={[{ label: 'Sectors Served' }]}
      />

      <section className="py-16 bg-[#F8FAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SECTOR_PROFILES.map((sec, idx) => (
            <StaggerCard
              key={sec.id}
              index={idx}
              direction={idx % 2 === 0 ? 'up' : 'down'}
              className="bg-white border border-[#DCE5DF] rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] overflow-hidden">
                  <ResilientImage
                    src={sec.image}
                    alt={`${sec.name} engineering sector`}
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h2 className="font-display text-xl font-bold text-[#0B2E1E] mb-2">
                    {sec.name}
                  </h2>
                  <p className="text-sm text-[#4A6154] leading-relaxed mb-4">
                    {sec.summary}
                  </p>
                  <div className="pt-4 border-t border-[#EEF3EF]">
                    <p className="text-xs font-semibold text-[#0B4F30] mb-2">
                      Representative Projects
                    </p>
                    <ul className="space-y-1.5">
                      {sec.keyProjects.map((kp) => (
                        <li key={kp} className="flex items-start gap-2 text-xs text-[#33483D]">
                          <Check className="w-3.5 h-3.5 text-[#0B4F30] shrink-0 mt-0.5" />
                          <span>{kp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              <div className="px-6 pb-6">
                <button
                  type="button"
                  onClick={() => navigate('/projects')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B4F30] hover:text-[#16804E]"
                >
                  <span>Browse Sector Projects</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </StaggerCard>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 2. QUALITY & METHODOLOGY PAGE (/methodology)
 * ==========================================================================*/
export function MethodologyPage() {
  const { navigate } = useRouter();

  const lifecycleSteps = [
    {
      step: '01',
      title: 'Feasibility, Surveys & Investigations',
      detail:
        'Site utility assessments, energy audits, preliminary load estimates, and solar/renewable feasibility studies.',
    },
    {
      step: '02',
      title: 'Standardized Concept & Value Engineering',
      detail:
        'Unbiased system selection optimized for lifecycle cost, constructability, and end-user operational reliability.',
    },
    {
      step: '03',
      title: 'Detailed 3D BIM & Tender Documentation',
      detail:
        'Revit MEP/Structural modeling, Civil 3D & EPANET utility simulation, clash resolution, technical specifications, and accurate BOQs.',
    },
    {
      step: '04',
      title: 'Tendering, Supervision & Commissioning',
      detail:
        'Bid scrutiny, vendor prequalification, resident construction supervision, QA/QC inspections, and testing & commissioning.',
    },
  ];

  return (
    <div>
      <PageBanner
        kicker="Engineering Governance"
        title="Quality Assurance & Independent Design Methodology"
        subtitle="Independent consultancy devoted solely to protecting client interests."
        image={IMAGES.bimStructure}
        imageAlt="BIM coordination and engineering quality review"
        breadcrumbs={[{ label: 'Sectors', path: '/sectors' }, { label: 'Quality & Methodology' }]}
      />

      <section className="py-16 bg-white border-b border-[#DCE5DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <RevealBlock direction="left" className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B4F30]">
              <ShieldCheck className="w-4 h-4" />
              <span>Recognized For Engineering Integrity</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2E1E]">
              Six Pillars That Define MESCOMM Delivery
            </h2>
            <p className="text-base text-[#4A6154] leading-relaxed">
              {INTRO_DATA.independence}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {INTRO_DATA.recognizedFor.map((item) => (
                <div
                  key={item}
                  className="p-4 rounded-xl bg-[#F8FAF9] border border-[#DCE5DF] flex items-start gap-2.5"
                >
                  <Check className="w-4 h-4 text-[#0B4F30] shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-[#0B2E1E]">{item}</span>
                </div>
              ))}
            </div>
          </RevealBlock>

          <RevealBlock direction="right" delay={0.08} className="lg:col-span-6 space-y-4">
            {lifecycleSteps.map((ls) => (
              <div
                key={ls.step}
                className="p-6 rounded-2xl bg-[#F8FAF9] border border-[#DCE5DF] flex items-start gap-4"
              >
                <span className="font-mono text-sm font-bold text-white bg-[#0B4F30] px-2.5 py-1 rounded-md tabular-nums">
                  {ls.step}
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#0B2E1E]">{ls.title}</h3>
                  <p className="text-sm text-[#4A6154] mt-1 leading-relaxed">{ls.detail}</p>
                </div>
              </div>
            ))}
          </RevealBlock>
        </div>
      </section>

      <section className="py-12 bg-[#0B4F30] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-xl font-bold text-white">
              Require Independent Design Vetting or Value Engineering?
            </h3>
            <p className="text-sm text-white/90 mt-1">
              Engage MESCOMM for third-party design reviews, electrical safety audits, or turnkey MEP consultancy.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="px-5 py-2.5 rounded-lg bg-white text-[#0B2E1E] hover:bg-[#F2F8F4] text-sm font-bold transition-colors whitespace-nowrap shrink-0"
          >
            Contact Our Engineers
          </button>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 3. CLIENT VALUE & APPROACH PAGE (/client-approach)
 * ==========================================================================*/
export function ClientApproachPage() {
  const { navigate } = useRouter();

  return (
    <div>
      <PageBanner
        kicker="One-Window Engineering"
        title="Client Value & Standardized Design Approach"
        subtitle="One-window engineering focused on reliability and optimized vendor solutions."
        image={IMAGES.heroSkyline}
        imageAlt="Modern commercial complex"
        breadcrumbs={[{ label: 'Sectors', path: '/sectors' }, { label: 'Client Approach' }]}
      />

      <section className="py-16 bg-[#F8FAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {INTRO_DATA.recognizedFor.map((pillar, idx) => (
            <StaggerCard
              key={pillar}
              index={idx}
              direction={idx % 2 === 0 ? 'up' : 'down'}
              className="bg-white border border-[#DCE5DF] rounded-2xl p-7"
            >
              <span className="font-mono text-xs font-bold text-[#0B4F30] tabular-nums">
                0{idx + 1}.
              </span>
              <h2 className="font-display text-xl font-bold text-[#0B2E1E] mt-2 mb-2">
                {pillar}
              </h2>
              <p className="text-sm text-[#4A6154] leading-relaxed">
                Delivered with complete independence from contractors, equipment vendors, and financial institutions so every specification reflects your project’s best interest.
              </p>
            </StaggerCard>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 flex justify-end">
          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B4F30] text-white text-sm font-semibold"
          >
            <span>Discuss Your Project</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 4. CONTACT & REQUEST PROPOSAL PAGE (/contact)
 * ==========================================================================*/
export function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    organization: '',
    email: '',
    phone: '',
    sector: 'Industrial',
    service: SERVICE_CATEGORIES[0].title,
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!formData.fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      next.email = 'Please provide a valid email address.';
    }
    if (formData.phone.trim().length < 7) {
      next.phone = 'Please enter a valid contact phone number.';
    }
    if (formData.message.trim().length < 15) {
      next.message = 'Please share a brief summary of your project scope (min. 15 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  return (
    <div>
      <PageBanner
        kicker="Karachi Head Office · Global Delivery"
        title="Contact MESCOMM Consulting Engineers"
        subtitle="Reach our Karachi studio for feasibility, MEP design, audits, or supervision."
        image={IMAGES.heroSkyline}
        imageAlt="MESCOMM Consulting Engineers corporate office outreach"
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <section className="py-16 bg-[#F8FAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Direct Office Channels (White text on green card) */}
          <RevealBlock direction="left" className="lg:col-span-5 space-y-6">
            <div className="bg-[#0B4F30] text-white rounded-2xl p-8 space-y-6">
              <div>
                <p className="text-xs font-semibold text-white/85 mb-1">
                  Headquarters & Design Studio
                </p>
                <h2 className="font-display text-2xl font-bold text-white">
                  {FIRM_DETAILS.name}
                </h2>
                <p className="text-xs text-white/85 mt-1">{FIRM_DETAILS.tagline}</p>
              </div>

              <div className="space-y-4 text-sm text-white/95 pt-4 border-t border-white/25">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-white shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-white/80 font-semibold mb-0.5">Address</p>
                    <p className="leading-relaxed">{FIRM_DETAILS.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-white shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-white/80 font-semibold mb-0.5">Tel & Fax</p>
                    <p className="font-mono tabular-nums">{FIRM_DETAILS.phoneMobile}</p>
                    <p className="font-mono tabular-nums">{FIRM_DETAILS.phoneLandline}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-white shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-white/80 font-semibold mb-0.5">Email</p>
                    <p>
                      <a href={`mailto:${FIRM_DETAILS.emailPrimary}`} className="text-white hover:underline">
                        {FIRM_DETAILS.emailPrimary}
                      </a>
                    </p>
                    <p>
                      <a href={`mailto:${FIRM_DETAILS.emailCeo}`} className="text-white hover:underline">
                        {FIRM_DETAILS.emailCeo}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe className="w-4 h-4 text-white shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-white/80 font-semibold mb-0.5">Web & Social</p>
                    <p className="mb-2">{FIRM_DETAILS.website}</p>
                    <SocialIcons variant="dark" />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/25 font-mono text-xs text-white/90 tabular-nums space-y-1">
                <p>PEC License: {FIRM_DETAILS.pecLicense}</p>
                <p>SECP CIN: {FIRM_DETAILS.secpCin}</p>
                <p>NTN: {FIRM_DETAILS.ntn}</p>
              </div>
            </div>
          </RevealBlock>

          {/* Validated RFP Form */}
          <RevealBlock direction="right" className="lg:col-span-7">
            <div className="bg-white border border-[#DCE5DF] rounded-2xl p-6 sm:p-10">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#EEF5F1] text-[#0B4F30] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#0B2E1E]">
                    Engineering Inquiry Recorded
                  </h3>
                  <p className="text-sm text-[#4A6154] max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-[#0B2E1E]">{formData.fullName}</strong>. Your inquiry regarding{' '}
                    <strong className="text-[#0B2E1E]">{formData.service}</strong> has been prepared for our Karachi engineering desk ({FIRM_DETAILS.emailPrimary}).
                  </p>
                  <div className="pt-2 flex flex-wrap justify-center gap-3">
                    <a
                      href={`mailto:${FIRM_DETAILS.emailPrimary}?subject=${encodeURIComponent(
                        `Consultancy Inquiry: ${formData.service} (${formData.sector})`
                      )}&body=${encodeURIComponent(
                        `Name: ${formData.fullName}\nOrganization: ${formData.organization}\nPhone: ${formData.phone}\nSector: ${formData.sector}\n\nScope:\n${formData.message}`
                      )}`}
                      className="px-5 py-2.5 rounded-lg bg-[#0B4F30] hover:bg-[#11663E] text-white text-sm font-semibold transition-colors"
                    >
                      Open in Email Client
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          fullName: '',
                          organization: '',
                          email: '',
                          phone: '',
                          sector: 'Industrial',
                          service: SERVICE_CATEGORIES[0].title,
                          message: '',
                        });
                      }}
                      className="px-5 py-2.5 rounded-lg border border-[#DCE5DF] hover:border-[#0B4F30] text-sm font-medium text-[#0B2E1E]"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-[#0B2E1E]">
                      Request a Consultancy Proposal
                    </h2>
                    <p className="text-sm text-[#4A6154] mt-1">
                      Share your project parameters and our discipline directors will respond within one business day.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-semibold text-[#0B2E1E] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="Engr. / Project Director Name"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE5DF] bg-[#F8FAF9] text-sm focus:outline-none focus:border-[#0B4F30]"
                      />
                      {errors.fullName && (
                        <p className="text-xs text-red-700 mt-1">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="organization" className="block text-xs font-semibold text-[#0B2E1E] mb-1.5">
                        Organization / Firm
                      </label>
                      <input
                        id="organization"
                        type="text"
                        value={formData.organization}
                        onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                        placeholder="Company or Institution"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE5DF] bg-[#F8FAF9] text-sm focus:outline-none focus:border-[#0B4F30]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-[#0B2E1E] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@company.com"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE5DF] bg-[#F8FAF9] text-sm focus:outline-none focus:border-[#0B4F30]"
                      />
                      {errors.email && <p className="text-xs text-red-700 mt-1">{errors.email}</p>}
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-xs font-semibold text-[#0B2E1E] mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+92 3XX XXXXXXX"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE5DF] bg-[#F8FAF9] text-sm focus:outline-none focus:border-[#0B4F30]"
                      />
                      {errors.phone && <p className="text-xs text-red-700 mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="sector" className="block text-xs font-semibold text-[#0B2E1E] mb-1.5">
                        Project Sector
                      </label>
                      <select
                        id="sector"
                        value={formData.sector}
                        onChange={(e) => setFormData({ ...formData, sector: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE5DF] bg-[#F8FAF9] text-sm focus:outline-none focus:border-[#0B4F30]"
                      >
                        {SECTOR_PROFILES.map((s) => (
                          <option key={s.id} value={s.name}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="service" className="block text-xs font-semibold text-[#0B2E1E] mb-1.5">
                        Primary Service Required
                      </label>
                      <select
                        id="service"
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE5DF] bg-[#F8FAF9] text-sm focus:outline-none focus:border-[#0B4F30]"
                      >
                        {SERVICE_CATEGORIES.map((c) => (
                          <option key={c.id} value={c.title}>
                            {c.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold text-[#0B2E1E] mb-1.5">
                      Project Location, Area / Capacity & Scope Summary *
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe project site, approximate area or power capacity, and required deliverables..."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE5DF] bg-[#F8FAF9] text-sm focus:outline-none focus:border-[#0B4F30]"
                    />
                    {errors.message && (
                      <p className="text-xs text-red-700 mt-1">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#0B4F30] hover:bg-[#11663E] text-white text-sm font-semibold transition-colors"
                  >
                    <span>Submit Consultancy Inquiry</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}
