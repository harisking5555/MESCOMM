import React, { useState } from 'react';
import { ArrowRight, Check, Search } from 'lucide-react';
import { SERVICE_CATEGORIES, IMAGES } from '../data/mescommData';
import { RoutePath, useRouter } from '../context/RouterContext';
import { PageBanner } from '../components/PageBanner';
import { StaggerCard, RevealBlock } from '../components/MotionPrimitives';

/* ============================================================================
 * 1. ALL SERVICES DIRECTORY PAGE (/services)
 * ==========================================================================*/
export function AllServicesPage() {
  const { navigate } = useRouter();
  const [query, setQuery] = useState('');

  const filtered = SERVICE_CATEGORIES.filter((cat) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      cat.title.toLowerCase().includes(q) ||
      cat.summary.toLowerCase().includes(q) ||
      cat.items.some((item) => item.toLowerCase().includes(q))
    );
  });

  return (
    <div>
      <PageBanner
        kicker="Engineering Sector & Services"
        title="Twelve Specialized Engineering Disciplines"
        subtitle="Twelve specialized disciplines delivered under one window."
        image={IMAGES.hvacPlant}
        imageAlt="Modern MEP and HVAC chilled-water plant room"
        breadcrumbs={[{ label: 'Services' }]}
      />

      <section className="py-10 bg-white border-b border-[#DCE5DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative max-w-md w-full">
              <Search
                className="w-4 h-4 text-[#556B5E] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter disciplines or technical scopes (e.g., Dialux, BIM, RO, Solar)..."
                aria-label="Filter engineering services"
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#DCE5DF] bg-[#F8FAF9] text-sm text-[#0F1E16] focus:outline-none focus:border-[#0B4F30]"
              />
            </div>

            <p className="text-xs font-mono text-[#4A6154] tabular-nums">
              {filtered.length} of {SERVICE_CATEGORIES.length} specialized service pages
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {SERVICE_CATEGORIES.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => navigate(s.routePath as RoutePath)}
                className="px-3 py-1.5 rounded-lg border border-[#DCE5DF] bg-[#F8FAF9] hover:border-[#0B4F30] hover:bg-[#0B4F30] hover:text-white text-xs font-semibold text-[#0B2E1E] transition-colors whitespace-nowrap shrink-0"
              >
                {s.number}. {s.title.replace('Heating, Ventilation & Air Conditioning (HVAC) Systems', 'HVAC Systems')}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F8FAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="bg-white border border-[#DCE5DF] rounded-2xl p-12 text-center">
              <p className="font-display text-lg font-bold text-[#0B2E1E]">
                No matching engineering scopes found
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-4 px-4 py-2 rounded-lg bg-[#0B4F30] text-white text-xs font-semibold"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((service, idx) => (
                <StaggerCard
                  key={service.id}
                  index={idx}
                  direction={idx % 2 === 0 ? 'up' : 'down'}
                  className="group bg-white hover:bg-[#0B4F30] border border-[#DCE5DF] hover:border-[#0B4F30] rounded-2xl p-7 flex flex-col justify-between transition-colors duration-200"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-xs font-bold text-[#0B4F30] group-hover:text-white tabular-nums transition-colors">
                        {service.number}.
                      </span>
                      <span className="text-xs text-[#556B5E] group-hover:text-white/80 tabular-nums transition-colors">
                        {service.items.length} deliverables
                      </span>
                    </div>
                    <h2 className="font-display text-xl font-bold text-[#0B2E1E] group-hover:text-white mb-2 transition-colors">
                      {service.title}
                    </h2>
                    <p className="text-sm text-[#4A6154] group-hover:text-white/90 leading-relaxed mb-5 transition-colors">
                      {service.summary}
                    </p>
                    <ul className="space-y-1.5 pt-4 border-t border-[#EEF3EF] group-hover:border-white/20 transition-colors">
                      {service.items.map((item) => (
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

                  <button
                    type="button"
                    onClick={() => navigate(service.routePath as RoutePath)}
                    className="mt-6 pt-4 border-t border-[#EEF3EF] group-hover:border-white/20 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B4F30] group-hover:text-white transition-colors"
                  >
                    <span>Open Dedicated Page</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </StaggerCard>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 2. INDIVIDUAL SERVICE PAGE (/services/:slug — 12 Dedicated Pages)
 * ==========================================================================*/
export function IndividualServicePage({ slug }: { slug: string }) {
  const { navigate } = useRouter();
  const currentIdx = SERVICE_CATEGORIES.findIndex((c) => c.slug === slug);
  const service = currentIdx >= 0 ? SERVICE_CATEGORIES[currentIdx] : SERVICE_CATEGORIES[0];
  const nextService =
    SERVICE_CATEGORIES[(currentIdx + 1) % SERVICE_CATEGORIES.length];

  return (
    <div>
      <PageBanner
        kicker={`Engineering Discipline ${service.number} of 12`}
        title={service.title}
        subtitle={service.summary}
        image={service.bannerImage}
        imageAlt={service.title}
        breadcrumbs={[{ label: 'Services', path: '/services' }, { label: service.title }]}
      />

      <section className="py-16 bg-[#F8FAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <RevealBlock className="bg-white border border-[#DCE5DF] rounded-2xl p-8 sm:p-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E6EEE9]">
              <div>
                <p className="font-mono text-xs font-bold text-[#0B4F30]">
                  Discipline {service.number}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2E1E] mt-1">
                  Detailed Scope & Deliverables
                </h2>
              </div>
              <span className="font-mono text-xs font-semibold text-white bg-[#0B4F30] px-3.5 py-2 rounded-lg whitespace-nowrap shrink-0 self-start md:self-center">
                {service.items.length} Technical Scopes
              </span>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {service.items.map((item, idx) => (
                <StaggerCard
                  key={item}
                  index={idx}
                  direction={idx % 2 === 0 ? 'left' : 'right'}
                  className="flex items-start gap-3 p-4 rounded-xl bg-[#F8FAF9] border border-[#E6EEE9]"
                >
                  <Check className="w-4 h-4 text-[#0B4F30] shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-[#0F1E16]">{item}</span>
                </StaggerCard>
              ))}
            </div>
          </RevealBlock>

          {/* White text on Green CTA Container */}
          <RevealBlock className="bg-[#0B4F30] text-white rounded-2xl p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                Require {service.title} for Your Project?
              </h3>
              <p className="mt-1.5 text-sm text-white/90 max-w-2xl">
                Connect with MESCOMM’s Karachi engineering team for detailed design, BOQs, tender documentation, or construction supervision.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => navigate(nextService.routePath as RoutePath)}
                className="px-4 py-2.5 rounded-lg border border-white/40 hover:border-white text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                Next: {nextService.number}. {nextService.title.split(' ')[0]}
              </button>
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-[#0B2E1E] hover:bg-[#F2F8F4] text-sm font-bold transition-colors whitespace-nowrap"
              >
                <span>Request Proposal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}
