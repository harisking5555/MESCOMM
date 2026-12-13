import React, { useState } from 'react';
import { ArrowRight, Check, MapPin, Briefcase, Clock, X, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CAREER_DATA,
  FIRM_DETAILS,
  FOUNDER_DATA,
  IMAGES,
  JobOpening,
  buildWhatsAppUrl,
  launchWhatsApp,
} from '../data/mescommData';
import { useRouter } from '../context/RouterContext';
import { PageBanner } from '../components/PageBanner';
import { RevealBlock, StaggerCard } from '../components/MotionPrimitives';

/* ============================================================================
 * 1. WHY JOIN US (/career/why-join-us) — Dedicated Gold Theme Showcase
 * ==========================================================================*/
export function WhyJoinUsPage() {
  const { navigate } = useRouter();

  return (
    <div>
      <PageBanner
        kicker="Careers at MESCOMM"
        title="Why Join MESCOMM"
        subtitle="Build a rewarding engineering career mentored by 28+ year industry leaders."
        image={IMAGES.campusHealthcare}
        imageAlt="Engineering professionals collaborating at campus"
        breadcrumbs={[{ label: 'Career' }, { label: 'Why Join Us' }]}
        theme="gold"
      />

      <section className="py-16 bg-[#FAF6EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#E7D8B7] bg-white">
            {CAREER_DATA.whyJoinPillars.map((pillar, idx) => (
              <StaggerCard
                key={pillar.title}
                index={idx}
                className="border-r border-b border-[#E7D8B7] p-6 sm:p-8 space-y-3"
              >
                <span className="inline-block font-mono text-xs font-bold text-[#986914] tabular-nums">
                  0{idx + 1}
                </span>
                <h2 className="font-display text-xl font-bold text-[#0B2E1E]">{pillar.title}</h2>
                <p className="text-sm text-[#4A6154] leading-relaxed">{pillar.description}</p>
              </StaggerCard>
            ))}
          </div>

          <RevealBlock className="bg-gold-gradient text-white rounded-none p-6 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-white/90">
                Founder’s People Commitment
              </p>
              <h3 className="font-display text-2xl font-bold text-white">
                “{FOUNDER_DATA.mission}”
              </h3>
              <p className="text-sm text-white/90">
                — {FOUNDER_DATA.name}, {FOUNDER_DATA.role}
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate('/career/job-opportunities')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[2px] bg-white text-[#6E490A] hover:bg-[#FAF6EE] text-sm font-bold whitespace-nowrap shrink-0 transition-colors"
            >
              <span>View Open Positions</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 2. JOB OPPORTUNITIES (/career/job-opportunities)
 * ==========================================================================*/
export function JobOpportunitiesPage() {
  const [selectedDept, setSelectedDept] = useState<string>('All');
  const [activeJob, setActiveJob] = useState<JobOpening | null>(null);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantNote, setApplicantNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const departments = ['All', 'Electrical', 'Mechanical / HVAC', 'Structure & Civil', 'IT / ELV & BIM'];

  const filtered = CAREER_DATA.openings.filter(
    (job) => selectedDept === 'All' || job.department === selectedDept
  );

  const handleOpenApply = (job: JobOpening) => {
    setActiveJob(job);
    setSubmitted(false);
    setApplicantName('');
    setApplicantEmail('');
    setApplicantPhone('');
    setApplicantNote('');
  };

  const applicationMessage = activeJob
    ? [
        `*MESCOMM Career Application: ${activeJob.title}*`,
        `Department: ${activeJob.department}`,
        `Full Name: ${applicantName.trim()}`,
        `Email: ${applicantEmail.trim()}`,
        applicantPhone.trim() ? `Phone: ${applicantPhone.trim()}` : null,
        applicantNote.trim() ? `PEC & Experience: ${applicantNote.trim()}` : null,
      ]
        .filter(Boolean)
        .join('\n')
    : '';

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName.trim() || !applicantEmail.trim() || !activeJob) return;
    launchWhatsApp(applicationMessage);
    setSubmitted(true);
  };

  return (
    <div>
      <PageBanner
        kicker="Karachi Head Office & Site Teams"
        title="Job Opportunities"
        subtitle="Explore current engineering, 3D BIM, and site supervision openings at MESCOMM."
        image={IMAGES.bimStructure}
        imageAlt="Engineering workspace and BIM modeling studio"
        breadcrumbs={[{ label: 'Career', path: '/career/why-join-us' }, { label: 'Job Opportunities' }]}
        theme="green"
      />

      <section className="py-10 bg-white border-b border-[#DCE5DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap gap-2">
          {departments.map((dept) => (
            <button
              key={dept}
              type="button"
              onClick={() => setSelectedDept(dept)}
              className={`px-4 py-2 rounded-[2px] text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                selectedDept === dept
                  ? 'bg-green-gradient text-white'
                  : 'bg-[#F8FAF9] border border-[#DCE5DF] text-[#1E2E25] hover:border-[#11663E]'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>
      </section>

      <section className="py-16 bg-[#F8FAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#DCE5DF] bg-white">
            {filtered.map((job, idx) => (
              <StaggerCard
                key={job.id}
                index={idx}
                className="border-r border-b border-[#DCE5DF] p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#11663E] mb-2">
                    {job.department}
                  </p>
                  <h2 className="font-display text-xl font-bold text-[#0B2E1E] mb-2">
                    {job.title}
                  </h2>
                  <p className="text-sm text-[#4A6154] leading-relaxed mb-5">{job.summary}</p>

                  <div className="flex flex-wrap gap-4 text-xs text-[#33483D] pt-4 border-t border-[#EEF3EF]">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#11663E]" />
                      {job.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Briefcase className="w-3.5 h-3.5 text-[#11663E]" />
                      {job.experience}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#11663E]" />
                      {job.type}
                    </span>
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => handleOpenApply(job)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[2px] bg-green-gradient bg-green-gradient-hover text-white text-xs font-bold transition-all"
                  >
                    <span>Apply for This Position</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </StaggerCard>
            ))}
          </div>

          <RevealBlock className="bg-[#FAF6EE] border border-[#E7D8B7] rounded-none p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-lg font-bold text-[#0B2E1E]">
                Don’t See Your Exact Discipline Listed?
              </h3>
              <p className="text-sm text-[#4A6154] mt-1">
                Send your CV and PEC registration directly to our HR &amp; Engineering desk on WhatsApp ({FIRM_DETAILS.phoneMobile}).
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(
                'Hello MESCOMM Consulting Engineers, I would like to share my engineering CV and PEC registration for career opportunities.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-[2px] bg-gold-gradient bg-gold-gradient-hover text-white text-xs font-bold whitespace-nowrap shrink-0"
            >
              Send CV on WhatsApp &rarr;
            </a>
          </RevealBlock>
        </div>
      </section>

      <AnimatePresence>
        {activeJob && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setActiveJob(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white border border-[#DCE5DF] rounded-none max-w-lg w-full p-6 sm:p-8 shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-labelledby="job-modal-title"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E6EEE9]">
                <div>
                  <p className="text-xs font-semibold text-[#11663E]">{activeJob.department}</p>
                  <h3 id="job-modal-title" className="font-display text-xl font-bold text-[#0B2E1E]">
                    {activeJob.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveJob(null)}
                  aria-label="Close application modal"
                  className="p-2 rounded-[2px] text-[#4A6154] hover:bg-[#F2F8F4]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {submitted ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#F2F8F4] text-[#11663E] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h4 className="font-display text-lg font-bold text-[#0B2E1E]">
                    Redirecting to WhatsApp
                  </h4>
                  <p className="text-sm text-[#4A6154]">
                    Click below to send your application and attach your CV directly on WhatsApp ({FIRM_DETAILS.phoneMobile}).
                  </p>
                  <a
                    href={buildWhatsAppUrl(applicationMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[2px] bg-green-gradient text-white text-sm font-semibold"
                  >
                    <Check className="w-4 h-4" />
                    <span>Open WhatsApp &amp; Send CV</span>
                  </a>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} className="mt-5 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0B2E1E] mb-1">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder="Engr. Name"
                      className="w-full px-3.5 py-2.5 rounded-none border border-[#DCE5DF] bg-[#F8FAF9] text-sm focus:outline-none focus:border-[#11663E]"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#0B2E1E] mb-1">
                        Email Address *
                      </label>
                      <input
                        required
                        type="email"
                        value={applicantEmail}
                        onChange={(e) => setApplicantEmail(e.target.value)}
                        placeholder="you@email.com"
                        className="w-full px-3.5 py-2.5 rounded-none border border-[#DCE5DF] bg-[#F8FAF9] text-sm focus:outline-none focus:border-[#11663E]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0B2E1E] mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={applicantPhone}
                        onChange={(e) => setApplicantPhone(e.target.value)}
                        placeholder="+92 3XX XXXXXXX"
                        className="w-full px-3.5 py-2.5 rounded-none border border-[#DCE5DF] bg-[#F8FAF9] text-sm focus:outline-none focus:border-[#11663E]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B2E1E] mb-1">
                      PEC Registration &amp; Key Experience
                    </label>
                    <textarea
                      rows={3}
                      value={applicantNote}
                      onChange={(e) => setApplicantNote(e.target.value)}
                      placeholder="Briefly list your PEC number, degree, software skills (Revit/Dialux/EPANET), and years of experience..."
                      className="w-full px-3.5 py-2.5 rounded-none border border-[#DCE5DF] bg-[#F8FAF9] text-sm focus:outline-none focus:border-[#11663E]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 px-5 rounded-[2px] bg-green-gradient bg-green-gradient-hover text-white text-sm font-semibold"
                  >
                    Send Application via WhatsApp &rarr;
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
