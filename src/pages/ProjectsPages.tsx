import React, { useState, useMemo } from 'react';
import { Search, X, MapPin, Building2, UserCheck, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  INFRASTRUCTURE_PROJECTS,
  BUILDINGS_PROJECTS,
  MULTI_SECTOR_PROJECTS,
  IMAGES,
} from '../data/mescommData';
import { RoutePath, useRouter } from '../context/RouterContext';
import { PageBanner } from '../components/PageBanner';
import { StaggerCard, RevealBlock } from '../components/MotionPrimitives';

interface UnifiedProjectItem {
  id: string;
  title: string;
  category:
    | 'Infrastructure'
    | 'Buildings'
    | 'Industrial'
    | 'Education & Public Sector'
    | 'Health Care & Commercial'
    | 'Electrical Audit & Design Review'
    | 'Residential';
  client: string;
  consultant: string;
  location: string;
  scale: string;
  scope: string;
}

/* ============================================================================
 * 1. MASTER ALL PROJECTS PORTFOLIO PAGE (/projects)
 * ==========================================================================*/
export function AllProjectsPage() {
  const [activeTab, setActiveTab] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProject, setSelectedProject] = useState<UnifiedProjectItem | null>(null);

  const allProjects: UnifiedProjectItem[] = useMemo(() => {
    const infra: UnifiedProjectItem[] = INFRASTRUCTURE_PROJECTS.map((p) => ({
      id: p.id,
      title: p.name,
      category: 'Infrastructure',
      client: p.client,
      consultant: p.leadingConsultant,
      location: p.location,
      scale: `${p.metricLabel}: ${p.metricValue}`,
      scope: p.scope,
    }));

    const buildings: UnifiedProjectItem[] = BUILDINGS_PROJECTS.map((p) => ({
      id: p.id,
      title: p.name,
      category: 'Buildings',
      client: p.client,
      consultant: p.leadingConsultant,
      location: p.location,
      scale: `Area: ${p.area}`,
      scope: p.scope,
    }));

    const multi: UnifiedProjectItem[] = MULTI_SECTOR_PROJECTS.map((p) => ({
      id: p.id,
      title: p.title,
      category: p.sector,
      client: 'Institutional / Direct Client',
      consultant: 'MESCOMM / Lead Engineering Team',
      location: p.title.includes('Lahore')
        ? 'Lahore'
        : p.title.includes('Khushab')
        ? 'Khushab'
        : p.title.includes('Dadu')
        ? 'Dadu'
        : p.title.includes('Haripur')
        ? 'Haripur Hazara'
        : p.title.includes('Tando Allahyar')
        ? 'Tando Allahyar'
        : p.title.includes('Hub')
        ? 'Hub'
        : p.title.includes('Sindh')
        ? 'Sindh'
        : 'Karachi / Pakistan',
      scale: p.highlight ?? 'Full Consultancy Scope',
      scope: p.scope,
    }));

    return [...infra, ...buildings, ...multi];
  }, []);

  const tabs = [
    'All',
    'Infrastructure',
    'Buildings',
    'Electrical Audit & Design Review',
    'Education & Public Sector',
    'Health Care & Commercial',
    'Industrial',
    'Residential',
  ];

  const filtered = allProjects.filter((item) => {
    const matchesTab = activeTab === 'All' || item.category === activeTab;
    const q = searchTerm.trim().toLowerCase();
    if (!q) return matchesTab;
    return (
      matchesTab &&
      (item.title.toLowerCase().includes(q) ||
        item.client.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.scope.toLowerCase().includes(q))
    );
  });

  return (
    <div>
      <PageBanner
        kicker="Complete Track Record · 52+ Assignments"
        title="Signature Projects & Multi-Sector Portfolio"
        subtitle="52+ engineering assignments across Pakistan and the UAE."
        image={IMAGES.solarIndustrial}
        imageAlt="Industrial manufacturing complex and solar rooftop infrastructure"
        breadcrumbs={[{ label: 'Projects' }]}
      />

      <section className="py-8 bg-white border-b border-[#DCE5DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative max-w-md w-full">
              <Search
                className="w-4 h-4 text-[#556B5E] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search project, city, client, or scope..."
                aria-label="Search projects"
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#DCE5DF] bg-[#F8FAF9] text-sm text-[#0F1E16] focus:outline-none focus:border-[#0B4F30]"
              />
            </div>

            <p className="text-xs font-mono text-[#4A6154] tabular-nums">
              Showing {filtered.length} of {allProjects.length} documented assignments
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1 bg-[#F2F8F4] border border-[#DCE5DF] rounded-xl">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === tab
                    ? 'bg-[#0B4F30] text-white'
                    : 'text-[#33483D] hover:text-[#0B2E1E]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#F8FAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="bg-white border border-[#DCE5DF] rounded-2xl p-12 text-center">
              <p className="font-display text-lg font-bold text-[#0B2E1E]">
                No matching projects found
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('All');
                  setSearchTerm('');
                }}
                className="mt-4 px-4 py-2 rounded-lg bg-[#0B4F30] text-white text-xs font-semibold"
              >
                Show All Projects
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedProject(item)}
                  className="group text-left bg-white hover:bg-[#0B4F30] border border-[#DCE5DF] hover:border-[#0B4F30] rounded-2xl p-6 transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs text-[#556B5E] group-hover:text-white/80 mb-2 transition-colors">
                      {item.category} &middot; {item.location}
                    </p>
                    <h2 className="font-display text-lg font-bold text-[#0B2E1E] group-hover:text-white mb-2 transition-colors">
                      {item.title}
                    </h2>
                    <p className="text-sm text-[#4A6154] group-hover:text-white/90 leading-relaxed line-clamp-3 transition-colors">
                      {item.scope}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#EEF3EF] group-hover:border-white/20 flex items-center justify-between text-xs transition-colors">
                    <span className="font-mono text-[#0B4F30] group-hover:text-white font-semibold tabular-nums transition-colors">
                      {item.scale}
                    </span>
                    <span className="text-[#0B4F30] group-hover:text-white font-semibold transition-colors">
                      Details &rarr;
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white border border-[#DCE5DF] rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E6EEE9]">
                <div>
                  <p className="text-xs font-semibold text-[#0B4F30] mb-1">
                    {selectedProject.category}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="font-display text-2xl font-bold text-[#0B2E1E]"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="p-2 rounded-lg text-[#4A6154] hover:bg-[#F2F8F4] hover:text-[#0B2E1E]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="p-3.5 rounded-xl bg-[#F8FAF9] border border-[#E6EEE9]">
                  <dt className="text-xs text-[#556B5E] flex items-center gap-1.5 mb-1">
                    <Building2 className="w-3.5 h-3.5 text-[#0B4F30]" /> Client
                  </dt>
                  <dd className="font-semibold text-[#0B2E1E]">{selectedProject.client}</dd>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F8FAF9] border border-[#E6EEE9]">
                  <dt className="text-xs text-[#556B5E] flex items-center gap-1.5 mb-1">
                    <UserCheck className="w-3.5 h-3.5 text-[#0B4F30]" /> Leading Consultant
                  </dt>
                  <dd className="font-semibold text-[#0B2E1E]">{selectedProject.consultant}</dd>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F8FAF9] border border-[#E6EEE9]">
                  <dt className="text-xs text-[#556B5E] flex items-center gap-1.5 mb-1">
                    <MapPin className="w-3.5 h-3.5 text-[#0B4F30]" /> Location
                  </dt>
                  <dd className="font-semibold text-[#0B2E1E]">{selectedProject.location}</dd>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F8FAF9] border border-[#E6EEE9]">
                  <dt className="text-xs text-[#556B5E] mb-1">Capacity / Area</dt>
                  <dd className="font-mono font-semibold text-[#0B4F30] tabular-nums">
                    {selectedProject.scale}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 p-4 rounded-xl bg-[#0B4F30] text-white">
                <p className="text-xs font-semibold text-white/85 mb-1">Engineering Scope</p>
                <p className="text-sm text-white leading-relaxed">{selectedProject.scope}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ============================================================================
 * 2. INFRASTRUCTURE PROJECTS PAGE (/projects/infrastructure)
 * ==========================================================================*/
export function InfrastructureProjectsPage() {
  const { navigate } = useRouter();

  return (
    <div>
      <PageBanner
        kicker="Signature Projects · Masterplans & Utilities"
        title="Infrastructure Projects"
        subtitle="Master-planned wet/dry utilities, 8 MW powerhouses, solar plants & UAE parks."
        image={IMAGES.powerSubstation}
        imageAlt="Infrastructure utility substation and distribution corridor"
        breadcrumbs={[{ label: 'Projects', path: '/projects' }, { label: 'Infrastructure' }]}
      />

      <section className="py-16 bg-[#F8FAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INFRASTRUCTURE_PROJECTS.map((proj, idx) => (
              <StaggerCard
                key={proj.id}
                index={idx}
                direction={idx % 2 === 0 ? 'up' : 'down'}
                className="bg-white border border-[#DCE5DF] rounded-2xl p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#556B5E] mb-3">
                    <span>{proj.location}</span>
                    <span className="font-mono font-semibold text-[#0B4F30] tabular-nums">
                      {proj.metricValue}
                    </span>
                  </div>
                  <h2 className="font-display text-xl font-bold text-[#0B2E1E] mb-4">
                    {proj.name}
                  </h2>
                  <dl className="space-y-2 text-sm border-t border-[#EEF3EF] pt-4">
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#556B5E]">Leading Consultant</dt>
                      <dd className="font-medium text-[#0F1E16] text-right">
                        {proj.leadingConsultant}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#556B5E]">Client</dt>
                      <dd className="font-medium text-[#0F1E16] text-right">{proj.client}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#556B5E]">{proj.metricLabel}</dt>
                      <dd className="font-mono font-semibold text-[#0B4F30] tabular-nums">
                        {proj.metricValue}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-5 pt-4 border-t border-[#EEF3EF]">
                  <p className="text-xs text-[#556B5E] mb-0.5">Scope</p>
                  <p className="text-sm font-semibold text-[#0B2E1E]">{proj.scope}</p>
                </div>
              </StaggerCard>
            ))}
          </div>

          <div className="mt-10 flex justify-end">
            <button
              type="button"
              onClick={() => navigate('/projects/buildings')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B4F30] hover:bg-[#11663E] text-white text-sm font-semibold transition-colors"
            >
              <span>Next: Buildings Projects (12)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 3. BUILDINGS PROJECTS PAGE (/projects/buildings)
 * ==========================================================================*/
export function BuildingsProjectsPage() {
  const { navigate } = useRouter();

  return (
    <div>
      <PageBanner
        kicker="Signature Projects · Industrial, Commercial & Academic Buildings"
        title="Buildings Projects"
        subtitle="MEP, HVAC, and electrical design for factories, cold storages, and offices."
        image={IMAGES.solarIndustrial}
        imageAlt="Industrial manufacturing facilities and cold storage buildings"
        breadcrumbs={[{ label: 'Projects', path: '/projects' }, { label: 'Buildings' }]}
      />

      <section className="py-16 bg-[#F8FAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BUILDINGS_PROJECTS.map((proj, idx) => (
              <StaggerCard
                key={proj.id}
                index={idx}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                className="bg-white border border-[#DCE5DF] rounded-2xl p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#556B5E] mb-3">
                    <span>{proj.location}</span>
                    <span className="font-mono font-semibold text-[#0B4F30] tabular-nums">
                      {proj.area}
                    </span>
                  </div>
                  <h2 className="font-display text-xl font-bold text-[#0B2E1E] mb-4">
                    {proj.name}
                  </h2>
                  <dl className="space-y-2 text-sm border-t border-[#EEF3EF] pt-4">
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#556B5E]">Leading Consultant</dt>
                      <dd className="font-medium text-[#0F1E16] text-right">
                        {proj.leadingConsultant}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#556B5E]">Client</dt>
                      <dd className="font-medium text-[#0F1E16] text-right">{proj.client}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#556B5E]">Area</dt>
                      <dd className="font-mono font-semibold text-[#0B4F30] tabular-nums">
                        {proj.area}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-5 pt-4 border-t border-[#EEF3EF]">
                  <p className="text-xs text-[#556B5E] mb-0.5">Scope</p>
                  <p className="text-sm font-semibold text-[#0B2E1E]">{proj.scope}</p>
                </div>
              </StaggerCard>
            ))}
          </div>

          <div className="mt-10 flex justify-end">
            <button
              type="button"
              onClick={() => navigate('/projects/industrial')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B4F30] hover:bg-[#11663E] text-white text-sm font-semibold transition-colors"
            >
              <span>Next: Industrial Projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 4. DEDICATED SECTOR PROJECT PAGES (Industrial, Education, Healthcare, Residential)
 * ==========================================================================*/
interface SectorPageConfig {
  sectorKey:
    | 'Industrial'
    | 'Education & Public Sector'
    | 'Health Care & Commercial'
    | 'Residential';
  title: string;
  subtitle: string;
  kicker: string;
  image: string;
  nextRoute: RoutePath;
  nextLabel: string;
}

const SECTOR_PAGE_CONFIGS: Record<string, SectorPageConfig> = {
  '/projects/industrial': {
    sectorKey: 'Industrial',
    kicker: 'Multiple Sector Projects · Industrial',
    title: 'Industrial Projects',
    subtitle:
      'MEP and Electrical engineering for cold storage facilities, warehouses, showrooms, and testing laboratories.',
    image: IMAGES.solarIndustrial,
    nextRoute: '/projects/education',
    nextLabel: 'Next: Education & Public Sector',
  },
  '/projects/education': {
    sectorKey: 'Education & Public Sector',
    kicker: 'Multiple Sector Projects · Education & Public Sector',
    title: 'Education & Public Sector Projects',
    subtitle:
      'Campus-wide utilities, 5 MW powerhouses, academic blocks, and ADB-funded secondary school MEP programs across Pakistan.',
    image: IMAGES.campusHealthcare,
    nextRoute: '/projects/healthcare',
    nextLabel: 'Next: Health Care & Commercial',
  },
  '/projects/healthcare': {
    sectorKey: 'Health Care & Commercial',
    kicker: 'Multiple Sector Projects · Health Care & Commercial',
    title: 'Health Care & Commercial Projects',
    subtitle:
      'Hospitals, medical centers, and specialized diagnostic histopathology laboratories engineered for critical clinical environments.',
    image: IMAGES.campusHealthcare,
    nextRoute: '/projects/audits-reviews',
    nextLabel: 'Next: Electrical Audits & Reviews',
  },
  '/projects/residential': {
    sectorKey: 'Residential',
    kicker: 'Multiple Sector Projects · Residential',
    title: 'Residential Projects',
    subtitle:
      'Integrated electrical, mechanical, and plumbing design for institutional residential hostels and private executive residences.',
    image: IMAGES.heroSkyline,
    nextRoute: '/projects',
    nextLabel: 'View Complete Portfolio',
  },
};

export function SectorProjectPage({ route }: { route: string }) {
  const { navigate } = useRouter();
  const cfg = SECTOR_PAGE_CONFIGS[route] ?? SECTOR_PAGE_CONFIGS['/projects/industrial'];
  const items = MULTI_SECTOR_PROJECTS.filter((p) => p.sector === cfg.sectorKey);

  return (
    <div>
      <PageBanner
        kicker={cfg.kicker}
        title={cfg.title}
        subtitle={cfg.subtitle}
        image={cfg.image}
        imageAlt={cfg.title}
        breadcrumbs={[{ label: 'Projects', path: '/projects' }, { label: cfg.title }]}
      />

      <section className="py-16 bg-[#F8FAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {items.map((item, idx) => (
              <StaggerCard
                key={item.id}
                index={idx}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                className="bg-white border border-[#DCE5DF] rounded-2xl p-7 flex flex-col justify-between"
              >
                <div>
                  {item.highlight && (
                    <p className="font-mono text-xs font-bold text-[#0B4F30] mb-2 tabular-nums">
                      {item.highlight}
                    </p>
                  )}
                  <h2 className="font-display text-xl font-bold text-[#0B2E1E] mb-2">
                    {item.title}
                  </h2>
                  <p className="text-sm text-[#4A6154] leading-relaxed">{item.scope}</p>
                </div>
              </StaggerCard>
            ))}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => navigate(cfg.nextRoute)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B4F30] hover:bg-[#11663E] text-white text-sm font-semibold transition-colors"
            >
              <span>{cfg.nextLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 5. ELECTRICAL AUDITS & DESIGN REVIEWS PAGE (/projects/audits-reviews)
 * ==========================================================================*/
export function AuditsReviewsPage() {
  const { navigate } = useRouter();
  const auditProjects = MULTI_SECTOR_PROJECTS.filter(
    (p) => p.sector === 'Electrical Audit & Design Review'
  );

  return (
    <div>
      <PageBanner
        kicker="Diagnostics, As-Built Documentation & Design Vetting"
        title="Electrical Audits & Design Reviews"
        subtitle="Safety audits, LT panel inspections, and utility design reviews across 120+ sites."
        image={IMAGES.powerSubstation}
        imageAlt="Industrial electrical distribution and audit facility"
        breadcrumbs={[{ label: 'Projects', path: '/projects' }, { label: 'Audits & Reviews' }]}
      />

      <section className="py-16 bg-[#F8FAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <RevealBlock direction="left" className="bg-white border border-[#DCE5DF] rounded-2xl p-6">
              <p className="font-mono text-3xl font-bold text-[#0B4F30] tabular-nums">23</p>
              <p className="text-sm font-medium text-[#0B2E1E] mt-1">
                PSO Oil Terminals Audited Across Pakistan
              </p>
            </RevealBlock>
            <RevealBlock direction="up" className="bg-white border border-[#DCE5DF] rounded-2xl p-6">
              <p className="font-mono text-3xl font-bold text-[#0B4F30] tabular-nums">94</p>
              <p className="text-sm font-medium text-[#0B2E1E] mt-1">
                Government Medical Facilities Audited in Sindh
              </p>
            </RevealBlock>
            <RevealBlock direction="right" className="bg-white border border-[#DCE5DF] rounded-2xl p-6">
              <p className="font-mono text-3xl font-bold text-[#0B4F30] tabular-nums">13</p>
              <p className="text-sm font-medium text-[#0B2E1E] mt-1">
                Major Industrial, Commercial & Utility Audit Programs
              </p>
            </RevealBlock>
          </div>

          <div className="bg-white border border-[#DCE5DF] rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E6EEE9] bg-[#0B4F30] text-white">
              <h2 className="font-display text-lg font-bold text-white">
                Electrical Audit & Design Review Schedule
              </h2>
            </div>
            <div className="divide-y divide-[#EEF3EF]">
              {auditProjects.map((proj, index) => (
                <div
                  key={proj.id}
                  className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#F8FAF9] transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <span className="font-mono text-xs font-bold text-[#0B4F30] tabular-nums mt-1">
                      {String(index + 1).padStart(2, '0')}.
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#0B2E1E]">
                        {proj.title}
                      </h3>
                      <p className="text-sm text-[#4A6154] mt-1">{proj.scope}</p>
                    </div>
                  </div>
                  {proj.highlight && (
                    <span className="font-mono text-xs font-semibold text-white bg-[#0B4F30] px-3 py-1.5 rounded-lg whitespace-nowrap shrink-0 self-start md:self-center">
                      {proj.highlight}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B4F30] hover:bg-[#11663E] text-white text-sm font-semibold transition-colors"
            >
              <span>Schedule an Electrical or Energy Audit</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
