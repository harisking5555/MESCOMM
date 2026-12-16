import React from 'react';
import { ArrowRight, Check, Building2, Compass } from 'lucide-react';
import { CLIENT_SECTORS, CHAR_MINAR_IMAGES } from '../data/mescommData';
import { RoutePath, useRouter } from '../context/RouterContext';
import { PageBanner } from '../components/PageBanner';
import { ResilientImage } from '../components/ResilientImage';
import { RevealBlock, StaggerCard } from '../components/MotionPrimitives';

/* ============================================================================
 * 1. SECTORS OVERVIEW HUB (/sectors)
 *    Strictly separates Infrastructure (Green Gradient) & Building (Gold Gradient)
 * ==========================================================================*/
export function SectorsHubPage() {
  const { navigate } = useRouter();
  const infraSectors = CLIENT_SECTORS.filter((s) => s.group === 'Infrastructure');
  const buildingSectors = CLIENT_SECTORS.filter((s) => s.group === 'Building');

  return (
    <div>
      <PageBanner
        kicker="Industry Coverage · Infrastructure & Building"
        title="Sectors We Serve"
        subtitle="Eleven specialized sectors spanning urban infrastructure, healthcare, commercial towers, and education."
        image={CHAR_MINAR_IMAGES[2]}
        imageAlt="Modern urban infrastructure and commercial engineering project"
        breadcrumbs={[{ label: 'Sectors' }]}
        theme="green"
      />

      {/* Infrastructure Group — Dedicated Green Gradient Theme */}
      <section className="py-16 bg-[#F8FAF9] border-b border-[#DCE5DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealBlock className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#11663E] mb-1.5">
                <Compass className="w-3.5 h-3.5" />
                <span>Infrastructure Group</span>
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2E1E]">
                Urban Development, Public Health, Communal & Parks
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/projects/infrastructure')}
              className="px-4 py-2.5 rounded-[2px] bg-green-gradient bg-green-gradient-hover text-white text-xs font-bold whitespace-nowrap shrink-0"
            >
              Infrastructure Projects &rarr;
            </button>
          </RevealBlock>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {infraSectors.map((sector, idx) => (
              <StaggerCard
                key={sector.id}
                index={idx}
                className="group bg-white border border-[#DCE5DF] rounded-none overflow-hidden flex flex-col justify-between hover:border-[#11663E] transition-colors"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden">
                    <ResilientImage
                      src={sector.image}
                      alt={sector.name}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-semibold text-[#11663E] mb-1">
                      Infrastructure
                    </p>
                    <h3 className="font-display text-lg font-bold text-[#0B2E1E] mb-2">
                      {sector.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4A6154] leading-relaxed line-clamp-3">
                      {sector.summary}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <button
                    type="button"
                    onClick={() => navigate(sector.routePath as RoutePath)}
                    className="w-full py-2.5 px-4 rounded-[2px] bg-green-gradient bg-green-gradient-hover text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
                  >
                    <span>Explore {sector.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </StaggerCard>
            ))}
          </div>
        </div>
      </section>

      {/* Building Group — Dedicated Golden Gradient Theme */}
      <section className="py-16 bg-[#FAF6EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealBlock className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#986914] mb-1.5">
                <Building2 className="w-3.5 h-3.5" />
                <span>Building Group</span>
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2E1E]">
                Offices, Retail, Mixed-Use, Education, Residential, Healthcare & High Rises
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/projects/buildings')}
              className="px-4 py-2.5 rounded-[2px] bg-gold-gradient bg-gold-gradient-hover text-white text-xs font-bold whitespace-nowrap shrink-0"
            >
              Buildings Projects &rarr;
            </button>
          </RevealBlock>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {buildingSectors.map((sector, idx) => (
              <StaggerCard
                key={sector.id}
                index={idx}
                className="group bg-white border border-[#E7D8B7] rounded-none overflow-hidden flex flex-col justify-between hover:border-[#C6922E] transition-colors"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden">
                    <ResilientImage
                      src={sector.image}
                      alt={sector.name}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 sm:p-6">
                    <p className="text-xs font-semibold text-[#986914] mb-1">Building Sector</p>
                    <h3 className="font-display text-xl font-bold text-[#0B2E1E] mb-2">
                      {sector.name}
                    </h3>
                    <p className="text-sm text-[#4A6154] leading-relaxed mb-4 line-clamp-2">
                      {sector.summary}
                    </p>
                    <ul className="space-y-1.5 pt-3 border-t border-[#F0E6D2]">
                      {sector.featuredProjects.slice(0, 2).map((fp) => (
                        <li key={fp} className="flex items-start gap-2 text-xs text-[#3A2D12]">
                          <Check className="w-3.5 h-3.5 text-[#986914] shrink-0 mt-0.5" />
                          <span>{fp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                  <button
                    type="button"
                    onClick={() => navigate(sector.routePath as RoutePath)}
                    className="w-full py-2.5 px-4 rounded-[2px] bg-gold-gradient bg-gold-gradient-hover text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
                  >
                    <span>Open {sector.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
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
 * 2. INDIVIDUAL SECTOR DETAIL PAGE (Covers all 11 Client Sector Routes)
 * ==========================================================================*/
export function SectorDetailPage({ route }: { route: RoutePath }) {
  const { navigate } = useRouter();
  const sector =
    CLIENT_SECTORS.find((s) => s.routePath === route) ?? CLIENT_SECTORS[0];
  const siblingSectors = CLIENT_SECTORS.filter(
    (s) => s.group === sector.group && s.id !== sector.id
  );
  const isGold = sector.group === 'Building';

  return (
    <div>
      <PageBanner
        kicker={`${sector.group} Sector · ${sector.tagline}`}
        title={sector.name}
        subtitle={sector.summary}
        image={sector.image}
        imageAlt={sector.name}
        breadcrumbs={[{ label: 'Sectors', path: '/sectors' }, { label: sector.name }]}
        theme={isGold ? 'gold' : 'green'}
      />

      <section className={`py-16 ${isGold ? 'bg-[#FAF6EE]' : 'bg-[#F8FAF9]'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <RevealBlock direction="left" className="lg:col-span-7 space-y-8">
            <div
              className={`bg-white rounded-none p-6 sm:p-8 border ${
                isGold ? 'border-[#E7D8B7]' : 'border-[#DCE5DF]'
              }`}
            >
              <p
                className={`text-xs font-bold uppercase tracking-wider mb-1.5 ${
                  isGold ? 'text-[#986914]' : 'text-[#11663E]'
                }`}
              >
                Engineering Capabilities
              </p>
              <h2 className="font-display text-2xl font-bold text-[#0B2E1E] mb-6">
                Core Deliverables for {sector.name}
              </h2>

              <div
                className={`grid grid-cols-1 sm:grid-cols-2 border-t border-l ${
                  isGold ? 'border-[#E7D8B7]' : 'border-[#DCE5DF]'
                }`}
              >
                {sector.capabilities.map((cap, idx) => (
                  <StaggerCard
                    key={cap}
                    index={idx}
                    className={`flex items-start gap-2.5 p-4 border-r border-b ${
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
                    <span className="text-sm font-medium text-[#0F1E16]">{cap}</span>
                  </StaggerCard>
                ))}
              </div>
            </div>

            <div
              className={`rounded-none p-6 sm:p-8 text-white ${
                isGold ? 'bg-gold-gradient' : 'bg-green-gradient'
              }`}
            >
              <h3 className="font-display text-xl font-bold text-white mb-4">
                Representative {sector.name} Track Record
              </h3>
              <ul className="space-y-2.5">
                {sector.featuredProjects.map((proj) => (
                  <li key={proj} className="flex items-start gap-2.5 text-sm text-white/95">
                    <Check className="w-4 h-4 text-white shrink-0 mt-0.5" />
                    <span>{proj}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-5 border-t border-white/25 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/projects')}
                  className="px-4 py-2.5 rounded-[2px] bg-white text-[#0B2E1E] text-xs font-bold hover:bg-[#F8FAF9] transition-colors"
                >
                  View Full Project Directory
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="px-4 py-2.5 rounded-[2px] border border-white/50 text-white hover:bg-white/10 text-xs font-semibold transition-colors"
                >
                  Request Sector Proposal
                </button>
              </div>
            </div>
          </RevealBlock>

          <RevealBlock direction="right" className="lg:col-span-5 space-y-6">
            <div
              className={`bg-white rounded-none p-6 sm:p-7 border ${
                isGold ? 'border-[#E7D8B7]' : 'border-[#DCE5DF]'
              }`}
            >
              <h3 className="font-display text-lg font-bold text-[#0B2E1E] mb-4">
                Other {sector.group} Sectors
              </h3>
              <div className="divide-y border border-[#E6EEE9] divide-[#E6EEE9]">
                {siblingSectors.map((sib) => (
                  <button
                    key={sib.id}
                    type="button"
                    onClick={() => navigate(sib.routePath as RoutePath)}
                    className={`w-full text-left px-4 py-3 text-sm font-semibold text-[#0B2E1E] flex items-center justify-between transition-colors ${
                      isGold
                        ? 'hover:bg-gold-gradient hover:text-white'
                        : 'hover:bg-green-gradient hover:text-white'
                    }`}
                  >
                    <span>{sib.name}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => navigate('/sectors')}
                className="mt-5 w-full py-2.5 rounded-[2px] border border-[#DCE5DF] text-xs font-semibold text-[#33483D] hover:text-[#0B2E1E] transition-colors"
              >
                &larr; All 11 Sectors Overview
              </button>
            </div>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}
