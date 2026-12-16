import React, { useState } from 'react';
import { ArrowRight, Check, Search } from 'lucide-react';
import { CLIENT_SERVICES, SERVICE_CATEGORIES } from '../data/mescommData';
import { RoutePath, useRouter } from '../context/RouterContext';
import { PageBanner } from '../components/PageBanner';
import { StaggerCard, RevealBlock } from '../components/MotionPrimitives';

const SERVICE_GROUPS: {
  group: 'Urban Planning' | 'Civil & Architectural Services' | 'Management';
  tone: 'green' | 'gold';
}[] = [
  { group: 'Urban Planning', tone: 'green' },
  { group: 'Management', tone: 'gold' },
  { group: 'Civil & Architectural Services', tone: 'green' },
];

/* ============================================================================
 * 1. ALL SERVICES OVERVIEW PAGE (/services)
 * ==========================================================================*/
export function AllServicesPage() {
  const { navigate } = useRouter();
  const [query, setQuery] = useState('');

  const filteredDisciplines = SERVICE_CATEGORIES.filter((cat) => {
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
        kicker="Services & Engineering Disciplines"
        title="One-Window Multi-Disciplinary Engineering"
        subtitle="Urban planning, infrastructure design, civil & architectural services, MEP, and management."
        image="https://i.postimg.cc/nrGjTMp2/5-Metromax-Textile-Factory-KCIP-Karachi-(1).jpg"
        imageAlt="Metromax Textile Factory industrial MEP engineering facility"
        breadcrumbs={[{ label: 'Services' }]}
        theme="green"
      />

      {/* Client Hierarchical 4 Service Groups */}
      <section className="py-16 bg-white border-b border-[#DCE5DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <RevealBlock className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#11663E] mb-1.5">
              Core Practice Areas
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2E1E]">
              Specialized Consultancy Services
            </h2>
          </RevealBlock>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <div className="space-y-6">
              {SERVICE_GROUPS.filter((g) => g.group !== 'Civil & Architectural Services').map(
                ({ group, tone }) => {
                  const items = CLIENT_SERVICES.filter((s) => s.group === group);
                  const isGold = tone === 'gold';
                  return (
                    <div
                      key={group}
                      className={`rounded-none p-6 sm:p-7 border ${
                        isGold
                          ? 'bg-[#FAF6EE] border-[#E7D8B7]'
                          : 'bg-[#F8FAF9] border-[#DCE5DF]'
                      }`}
                    >
                      <p
                        className={`text-xs font-bold uppercase tracking-wider mb-4 ${
                          isGold ? 'text-[#986914]' : 'text-[#11663E]'
                        }`}
                      >
                        {group}
                      </p>

                      <div className="divide-y bg-white border border-[#DCE5DF] divide-[#E6EEE9]">
                        {items.map((srv) => (
                          <div key={srv.id} className="p-5 flex flex-col justify-between gap-4">
                            <div>
                              <h3 className="font-display text-lg font-bold text-[#0B2E1E]">
                                {srv.name}
                              </h3>
                              <p className="text-xs font-medium text-[#556B5E] mt-0.5">
                                {srv.tagline}
                              </p>
                              <p className="text-sm text-[#4A6154] mt-2 leading-relaxed">
                                {srv.summary}
                              </p>
                            </div>

                            <button
                              type="button"
                              onClick={() => navigate(srv.routePath as RoutePath)}
                              className={`inline-flex items-center gap-2 self-start px-4 py-2 rounded-[2px] text-white text-xs font-semibold transition-all ${
                                isGold
                                  ? 'bg-gold-gradient bg-gold-gradient-hover'
                                  : 'bg-green-gradient bg-green-gradient-hover'
                              }`}
                            >
                              <span>Explore {srv.name}</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                }
              )}
            </div>

            {(() => {
              const items = CLIENT_SERVICES.filter(
                (s) => s.group === 'Civil & Architectural Services'
              );
              return (
                <div className="rounded-none p-6 sm:p-7 border bg-[#F8FAF9] border-[#DCE5DF]">
                  <p className="text-xs font-bold uppercase tracking-wider mb-4 text-[#11663E]">
                    Civil & Architectural Services
                  </p>
                  <div className="divide-y bg-white border border-[#DCE5DF] divide-[#E6EEE9]">
                    {items.map((srv) => (
                      <div key={srv.id} className="p-5 flex flex-col justify-between gap-4">
                        <div>
                          <h3 className="font-display text-lg font-bold text-[#0B2E1E]">
                            {srv.name}
                          </h3>
                          <p className="text-xs font-medium text-[#556B5E] mt-0.5">
                            {srv.tagline}
                          </p>
                          <p className="text-sm text-[#4A6154] mt-2 leading-relaxed">
                            {srv.summary}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => navigate(srv.routePath as RoutePath)}
                          className="inline-flex items-center gap-2 self-start px-4 py-2 rounded-[2px] text-white text-xs font-semibold transition-all bg-green-gradient bg-green-gradient-hover"
                        >
                          <span>Explore {srv.name}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      </section>

      {/* Complete 11 Technical Discipline Breakdown */}
      <section className="py-16 bg-[#F8FAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#986914] mb-1.5">
                Detailed Technical Matrix
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2E1E]">
                All 11 Engineering Sub-Disciplines
              </h2>
            </div>

            <div className="relative max-w-sm w-full">
              <Search
                className="w-4 h-4 text-[#556B5E] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter technical scope (e.g., Dialux, BIM, RO)..."
                aria-label="Filter technical engineering disciplines"
                className="w-full pl-10 pr-4 py-2.5 rounded-none border border-[#DCE5DF] bg-white text-sm text-[#0F1E16] focus:outline-none focus:border-[#11663E]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredDisciplines.map((disc, idx) => (
              <StaggerCard
                key={disc.id}
                index={idx}
                className="bg-white border border-[#DCE5DF] rounded-none p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs font-bold text-white bg-green-gradient px-2.5 py-0.5 rounded-none tabular-nums">
                      {disc.number}
                    </span>
                    <span className="text-xs text-[#556B5E] tabular-nums">
                      {disc.items.length} deliverables
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0B2E1E] mb-2">
                    {disc.title}
                  </h3>
                  <p className="text-xs text-[#4A6154] leading-relaxed mb-4">{disc.summary}</p>
                  <ul className="space-y-1.5 pt-3 border-t border-[#EEF3EF]">
                    {disc.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-[#33483D]">
                        <Check className="w-3.5 h-3.5 text-[#11663E] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 2. CLIENT SERVICE DETAIL PAGE (7 Dedicated Routes)
 * ==========================================================================*/
export function ClientServiceDetailPage({ route }: { route: RoutePath }) {
  const { navigate } = useRouter();
  const service =
    CLIENT_SERVICES.find((s) => s.routePath === route) ?? CLIENT_SERVICES[0];
  const isGold = service.group === 'Management';
  const showFullMepMatrix = service.id === 'mep';

  return (
    <div>
      <PageBanner
        kicker={`${service.group} · ${service.tagline}`}
        title={service.name}
        subtitle={service.summary}
        image={service.image}
        imageAlt={service.name}
        breadcrumbs={[{ label: 'Services', path: '/services' }, { label: service.name }]}
        theme={isGold ? 'gold' : 'green'}
      />

      <section className={`py-16 ${isGold ? 'bg-[#FAF6EE]' : 'bg-[#F8FAF9]'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <RevealBlock
            className={`bg-white rounded-none p-6 sm:p-10 border ${
              isGold ? 'border-[#E7D8B7]' : 'border-[#DCE5DF]'
            }`}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E6EEE9]">
              <div>
                <p
                  className={`text-xs font-bold uppercase tracking-wider ${
                    isGold ? 'text-[#986914]' : 'text-[#11663E]'
                  }`}
                >
                  {service.group}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2E1E] mt-1">
                  Key Deliverables & Engineering Scope
                </h2>
              </div>
              <span
                className={`px-3.5 py-2 rounded-none text-white font-mono text-xs font-bold whitespace-nowrap shrink-0 ${
                  isGold ? 'bg-gold-gradient' : 'bg-green-gradient'
                }`}
              >
                {service.deliverables.length} Core Deliverables
              </span>
            </div>

            <div
              className={`mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l ${
                isGold ? 'border-[#E7D8B7]' : 'border-[#DCE5DF]'
              }`}
            >
              {service.deliverables.map((item, idx) => (
                <StaggerCard
                  key={item}
                  index={idx}
                  className={`flex items-start gap-3 p-4 border-r border-b ${
                    isGold
                      ? 'bg-[#FAF6EE]/60 border-[#E7D8B7]'
                      : 'bg-[#F8FAF9] border-[#DCE5DF]'
                  }`}
                >
                  <Check
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      isGold ? 'text-[#986914]' : 'text-[#11663E]'
                    }`}
                  />
                  <span className="text-sm font-medium text-[#0F1E16]">{item}</span>
                </StaggerCard>
              ))}
            </div>
          </RevealBlock>

          {showFullMepMatrix && (
            <div className="space-y-6">
              <h3 className="font-display text-2xl font-bold text-[#0B2E1E]">
                Detailed MEP & Alternate Energy Breakdown
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {SERVICE_CATEGORIES.filter((c) =>
                  ['electrical', 'hvac', 'plumbing', 'fire', 'mechanical', 'alternate-energy'].includes(c.id)
                ).map((cat, idx) => (
                  <StaggerCard
                    key={cat.id}
                    index={idx}
                    className="bg-white border border-[#DCE5DF] rounded-none p-6"
                  >
                    <span className="font-mono text-xs font-bold text-[#11663E]">{cat.number}.</span>
                    <h4 className="font-display text-lg font-bold text-[#0B2E1E] mt-1 mb-3">
                      {cat.title}
                    </h4>
                    <ul className="space-y-1.5">
                      {cat.items.map((subItem) => (
                        <li key={subItem} className="flex items-start gap-2 text-xs text-[#33483D]">
                          <Check className="w-3.5 h-3.5 text-[#11663E] shrink-0 mt-0.5" />
                          <span>{subItem}</span>
                        </li>
                      ))}
                    </ul>
                  </StaggerCard>
                ))}
              </div>
            </div>
          )}

          <RevealBlock
            className={`rounded-none p-6 sm:p-10 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 ${
              isGold ? 'bg-gold-gradient' : 'bg-green-gradient'
            }`}
          >
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                Engage MESCOMM for {service.name}
              </h3>
              <p className="mt-1.5 text-sm text-white/90 max-w-2xl">
                Contact our Karachi engineering desk for detailed design packages, BOQs, tender review, or resident site supervision.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => navigate('/services')}
                className="px-4 py-2.5 rounded-[2px] border border-white/50 hover:bg-white/10 text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                All Services
              </button>
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[2px] bg-white text-[#0B2E1E] hover:bg-[#F8FAF9] text-sm font-bold transition-colors whitespace-nowrap"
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
