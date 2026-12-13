import React, { useState } from 'react';
import { ArrowRight, Mail, Phone, MapPin, Globe, CheckCircle2 } from 'lucide-react';
import {
  FIRM_DETAILS,
  CLIENT_SECTORS,
  CLIENT_SERVICES,
  IMAGES,
  buildWhatsAppUrl,
  launchWhatsApp,
} from '../data/mescommData';
import { PageBanner } from '../components/PageBanner';
import { RevealBlock } from '../components/MotionPrimitives';
import { SocialIcons } from '../components/SocialIcons';

export function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    organization: '',
    email: '',
    phone: '',
    sector: CLIENT_SECTORS[0].name,
    service: CLIENT_SERVICES[3]?.name ?? CLIENT_SERVICES[0].name,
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

  const whatsappMessage = [
    '*MESCOMM Consultancy Inquiry*',
    `Name: ${formData.fullName.trim()}`,
    formData.organization.trim() ? `Organization: ${formData.organization.trim()}` : null,
    `Email: ${formData.email.trim()}`,
    `Phone: ${formData.phone.trim()}`,
    `Sector: ${formData.sector}`,
    `Service: ${formData.service}`,
    `Scope Summary: ${formData.message.trim()}`,
  ]
    .filter(Boolean)
    .join('\n');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    launchWhatsApp(whatsappMessage);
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
        theme="green"
      />

      <section className="py-16 bg-[#F8FAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <RevealBlock direction="left" className="lg:col-span-5 space-y-6">
            <div className="bg-green-gradient text-white rounded-none p-6 sm:p-8 space-y-6">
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
                    <p className="text-xs text-white/80 font-semibold mb-0.5">Telephone</p>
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

          <RevealBlock direction="right" className="lg:col-span-7">
            <div className="bg-white border border-[#DCE5DF] rounded-none p-6 sm:p-10">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#F2F8F4] text-[#11663E] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#0B2E1E]">
                    Redirecting to WhatsApp
                  </h3>
                  <p className="text-sm text-[#4A6154] max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-[#0B2E1E]">{formData.fullName}</strong>. Your consultancy request for{' '}
                    <strong className="text-[#0B2E1E]">{formData.service}</strong> is ready to send directly to our engineering desk on WhatsApp ({FIRM_DETAILS.phoneMobile}).
                  </p>
                  <div className="pt-2 flex flex-wrap justify-center gap-3">
                    <a
                      href={buildWhatsAppUrl(whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 rounded-[2px] bg-green-gradient bg-green-gradient-hover text-white text-sm font-semibold transition-all"
                    >
                      Open WhatsApp Chat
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
                          sector: CLIENT_SECTORS[0].name,
                          service: CLIENT_SERVICES[3]?.name ?? CLIENT_SERVICES[0].name,
                          message: '',
                        });
                      }}
                      className="px-5 py-2.5 rounded-[2px] border border-[#DCE5DF] hover:border-[#11663E] text-sm font-medium text-[#0B2E1E]"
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
                      Complete the form below to send your project brief directly to our engineering desk on WhatsApp ({FIRM_DETAILS.phoneMobile}).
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
                        className="w-full px-3.5 py-2.5 rounded-none border border-[#DCE5DF] bg-[#F8FAF9] text-sm focus:outline-none focus:border-[#11663E]"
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
                        className="w-full px-3.5 py-2.5 rounded-none border border-[#DCE5DF] bg-[#F8FAF9] text-sm focus:outline-none focus:border-[#11663E]"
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
                        className="w-full px-3.5 py-2.5 rounded-none border border-[#DCE5DF] bg-[#F8FAF9] text-sm focus:outline-none focus:border-[#11663E]"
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
                        className="w-full px-3.5 py-2.5 rounded-none border border-[#DCE5DF] bg-[#F8FAF9] text-sm focus:outline-none focus:border-[#11663E]"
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
                        className="w-full px-3.5 py-2.5 rounded-none border border-[#DCE5DF] bg-[#F8FAF9] text-sm focus:outline-none focus:border-[#11663E]"
                      >
                        {CLIENT_SECTORS.map((s) => (
                          <option key={s.id} value={s.name}>
                            {s.group}: {s.name}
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
                        className="w-full px-3.5 py-2.5 rounded-none border border-[#DCE5DF] bg-[#F8FAF9] text-sm focus:outline-none focus:border-[#11663E]"
                      >
                        {CLIENT_SERVICES.map((c) => (
                          <option key={c.id} value={c.name}>
                            {c.name}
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
                      className="w-full px-3.5 py-2.5 rounded-none border border-[#DCE5DF] bg-[#F8FAF9] text-sm focus:outline-none focus:border-[#11663E]"
                    />
                    {errors.message && (
                      <p className="text-xs text-red-700 mt-1">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[2px] bg-green-gradient bg-green-gradient-hover text-white text-sm font-semibold transition-all"
                  >
                    <span>Send Inquiry on WhatsApp</span>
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
