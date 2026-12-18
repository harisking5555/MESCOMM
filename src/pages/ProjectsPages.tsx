import React, { useState, useMemo } from 'react';
import {
  Search,
  MapPin,
  Building2,
  UserCheck,
  ArrowRight,
  ArrowLeft,
  Check,
  Compass,
  Layers,
} from 'lucide-react';
import {
  CHAR_MINAR_IMAGES,
  getAllProjectDossiers,
} from '../data/mescommData';
import { RoutePath, useRouter } from '../context/RouterContext';
import { PageBanner } from '../components/PageBanner';
import { ResilientImage } from '../components/ResilientImage';
import { StaggerCard, RevealBlock } from '../components/MotionPrimitives';

/* ============================================================================
 * 1. MASTER ALL PROJECTS PORTFOLIO PAGE (/projects)
 *    26 Supplied Projects (13 Infrastructure + 13 Buildings)
 * ==========================================================================*/
export function AllProjectsPage() {
  const { navigate } = useRouter();
  const [activeTab, setActiveTab] = useState<'All' | 'Infrastructure' | 'Buildings'>('All');
  const [searchTerm, setSearchTerm] = useState('');

  const allProjects = useMemo(() => getAllProjectDossiers(), []);
  const infraCount = allProjects.filter((p) => p.category === 'Infrastructure').length;
  const buildingCount = allProjects.filter((p) => p.category === 'Buildings').length;

  const filtered = allProjects.filter((item) => {
    const matchesTab = activeTab === 'All' || item.category === activeTab;
    const q = searchTerm.trim().toLowerCase();
    if (!q) return matchesTab;
    return (
      matchesTab &&
      (item.title.toLowerCase().includes(q) ||
        item.client.toLowerCase().includes(q) ||
        item.consultant.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.details.toLowerCase().includes(q) ||
        item.scopeServices.some((s) => s.toLowerCase().includes(q)))
    );
  });

  const tabs: { key: 'All' | 'Infrastructure' | 'Buildings'; label: string }[] = [
    { key: 'All', label: `All Projects (${allProjects.length})` },
    { key: 'Infrastructure', label: `Infrastructure (${infraCount})` },
    { key: 'Buildings', label: `Buildings (${buildingCount})` },
  ];

  return (
    <div>
      <PageBanner
        kicker="Selected Works · Infrastructure & Buildings"
        title="Engineering Project Portfolio"
        subtitle="Master-planned utility networks, urban roundabout rehabilitations, healthcare towers, and export industrial facilities."
        image={CHAR_MINAR_IMAGES[0]}
        imageAlt="Rehabilitation of Char Minar Chorangi urban engineering render"
        breadcrumbs={[{ label: 'Projects' }]}
        theme="green"
      />

      <section className="py-6 sm:py-8 bg-white border-b border-[#DCE5DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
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
                className="w-full pl-10 pr-4 py-2.5 border border-[#DCE5DF] bg-[#F8FAF9] text-sm text-[#0F1E16] focus:outline-none focus:border-[#11663E]"
              />
            </div>

            <p className="text-xs font-mono text-[#4A6154] tabular-nums">
              Showing {filtered.length} of {allProjects.length} projects
            </p>
          </div>

          <div className="flex flex-wrap gap-1 border border-[#DCE5DF] bg-[#F2F8F4] p-1 w-full sm:w-fit">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === tab.key
                    ? 'bg-green-gradient text-white'
                    : 'text-[#33483D] hover:text-[#0B2E1E]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14 bg-[#F8FAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="bg-white border border-[#DCE5DF] p-10 text-center">
              <p className="font-display text-lg font-bold text-[#0B2E1E]">
                No matching projects found
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('All');
                  setSearchTerm('');
                }}
                className="mt-4 px-5 py-2.5 bg-green-gradient text-white text-xs font-semibold rounded-[2px]"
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
                  onClick={() => navigate(item.routePath as RoutePath)}
                  className={`group text-left bg-white border overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-lg flex flex-col justify-between ${
                    item.theme === 'gold'
                      ? 'border-[#E7D8B7] hover:border-[#C6922E]'
                      : 'border-[#DCE5DF] hover:border-[#11663E]'
                  }`}
                >
                  <div>
                    <div className="aspect-[16/10] overflow-hidden bg-[#EDF3EF] border-b border-[#EEF3EF]">
                      <ResilientImage
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    <div className="p-5 sm:p-6">
                      <p
                        className={`text-xs font-semibold mb-1.5 ${
                          item.theme === 'gold' ? 'text-[#986914]' : 'text-[#11663E]'
                        }`}
                      >
                        {item.category} &middot; {item.location}
                      </p>
                      <h2 className="font-display text-lg font-bold text-[#0B2E1E] mb-2 line-clamp-2">
                        {item.title}
                      </h2>
                      <p className="text-xs font-medium text-[#556B5E] mb-2">
                        Client: <span className="text-[#0B2E1E]">{item.client}</span>
                      </p>
                      <p className="text-sm text-[#4A6154] leading-relaxed line-clamp-2">
                        {item.details}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 py-3.5 border-t border-[#EEF3EF] flex items-center justify-between text-xs bg-[#FAFBF9]">
                    <span
                      className={`font-mono font-bold tabular-nums ${
                        item.theme === 'gold' ? 'text-[#986914]' : 'text-[#11663E]'
                      }`}
                    >
                      {item.scaleValue}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-bold group-hover:translate-x-0.5 transition-transform ${
                        item.theme === 'gold' ? 'text-[#986914]' : 'text-[#11663E]'
                      }`}
                    >
                      <span>View Project</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 2. INFRASTRUCTURE PROJECTS PAGE (/projects/infrastructure) — 13 Projects
 * ==========================================================================*/
export function InfrastructureProjectsPage() {
  const { navigate } = useRouter();
  const [search, setSearch] = useState('');
  const allDossiers = useMemo(
    () => getAllProjectDossiers().filter((d) => d.category === 'Infrastructure'),
    []
  );
  const buildingsCount = useMemo(
    () => getAllProjectDossiers().filter((d) => d.category === 'Buildings').length,
    []
  );

  const filtered = allDossiers.filter((p) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      p.title.toLowerCase().includes(q) ||
      p.client.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q) ||
      p.consultant.toLowerCase().includes(q) ||
      p.details.toLowerCase().includes(q) ||
      p.scopeServices.some((s) => s.toLowerCase().includes(q))
    );
  });

  return (
    <div>
      <PageBanner
        kicker="Infrastructure Portfolio · Complete Specifications"
        title="Infrastructure Projects"
        subtitle="Roundabout rehabilitations, master-planned housing societies, CPEC Gwadar corridors, 11kV powerhouses & solar BESS utilities."
        image={CHAR_MINAR_IMAGES[4]}
        imageAlt="Char Minar Chorangi roundabout and urban utility infrastructure"
        breadcrumbs={[{ label: 'Projects', path: '/projects' }, { label: 'Infrastructure' }]}
        theme="green"
      />

      <section className="py-6 sm:py-8 bg-white border-b border-[#DCE5DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative max-w-md w-full">
            <Search
              className="w-4 h-4 text-[#556B5E] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search infrastructure project, city, client, or scope..."
              aria-label="Search infrastructure projects"
              className="w-full pl-10 pr-4 py-2.5 border border-[#DCE5DF] bg-[#F8FAF9] text-sm text-[#0F1E16] focus:outline-none focus:border-[#11663E]"
            />
          </div>

          <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#11663E] font-semibold tabular-nums">
            <Compass className="w-4 h-4" />
            {filtered.length} Infrastructure Projects
          </span>
        </div>
      </section>

      <section className="py-10 sm:py-14 bg-[#F8FAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filtered.map((proj, idx) => (
              <StaggerCard
                key={proj.id}
                index={idx}
                className="group bg-white border border-[#DCE5DF] hover:border-[#11663E] flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => navigate(proj.routePath as RoutePath)}
                    className="block w-full aspect-[16/9] overflow-hidden bg-[#EDF3EF] border-b border-[#DCE5DF] text-left"
                  >
                    <ResilientImage
                      src={proj.image}
                      alt={proj.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </button>

                  <div className="p-5 sm:p-6 border-b border-[#E6EEE9]">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-1.5">
                      <span className="font-mono font-bold text-[#11663E] tabular-nums">
                        INFRA-{String(idx + 1).padStart(2, '0')} &middot; {proj.location}
                      </span>
                      <span className="font-mono font-semibold text-[#556B5E] tabular-nums">
                        {proj.scopeServices.length} deliverables
                      </span>
                    </div>
                    <h2 className="font-display text-lg sm:text-xl font-bold text-[#0B2E1E] leading-snug">
                      {proj.title}
                    </h2>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E6EEE9] bg-[#F2F8F4] border-b border-[#DCE5DF] text-xs">
                    <div className="px-4 py-3">
                      <dt className="text-[#556B5E] font-medium mb-0.5">Client</dt>
                      <dd className="font-bold text-[#0B2E1E]">{proj.client}</dd>
                    </div>
                    <div className="px-4 py-3">
                      <dt className="text-[#556B5E] font-medium mb-0.5">Lead Consultant / EPC</dt>
                      <dd className="font-bold text-[#0B2E1E]">{proj.consultant}</dd>
                    </div>
                    <div className="px-4 py-3">
                      <dt className="text-[#556B5E] font-medium mb-0.5">{proj.scaleLabel}</dt>
                      <dd className="font-mono font-bold text-[#11663E] tabular-nums">
                        {proj.scaleValue}
                      </dd>
                    </div>
                  </dl>

                  <div className="p-5 sm:p-6">
                    <p className="text-sm text-[#33483D] leading-relaxed line-clamp-3">
                      {proj.details}
                    </p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-[#EEF3EF]">
                  <button
                    type="button"
                    onClick={() => navigate(proj.routePath as RoutePath)}
                    className="w-full py-2.5 px-4 rounded-[2px] bg-green-gradient bg-green-gradient-hover text-white text-xs font-bold flex items-center justify-center gap-2 transition-all"
                  >
                    <span>Open Project Details & Scope</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </StaggerCard>
            ))}
          </div>

          <div className="mt-10 flex justify-end">
            <button
              type="button"
              onClick={() => navigate('/projects/buildings')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[2px] bg-green-gradient bg-green-gradient-hover text-white text-sm font-semibold transition-all"
            >
              <span>Next: Buildings Projects ({buildingsCount})</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 3. BUILDINGS PROJECTS PAGE (/projects/buildings) — 13 Supplied Projects
 *    Dedicated Golden Gradient & Champagne Theme
 * ==========================================================================*/
export function BuildingsProjectsPage() {
  const { navigate } = useRouter();
  const buildingDossiers = useMemo(
    () => getAllProjectDossiers().filter((d) => d.category === 'Buildings'),
    []
  );

  return (
    <div>
      <PageBanner
        kicker="Signature Buildings · Healthcare, Factories, Cold Storage & Education"
        title="Buildings Projects"
        subtitle="Complete MEP design including MV substations, medical gases, HVAC, solar coordination, fire detection & BOQs."
        image="https://i.postimg.cc/KzdrCKXc/2-Dr-D-K-Riaz-Hospital-Turbat-(1).jpg"
        imageAlt="Dr. D.K Riaz Memorial Hospital multi-storey building MEP project"
        breadcrumbs={[{ label: 'Projects', path: '/projects' }, { label: 'Buildings' }]}
        theme="gold"
      />

      <section className="py-10 sm:py-14 bg-[#FAF6EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <RevealBlock className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#986914] mb-1">
                Complete MEP Building Dossiers
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2E1E]">
                Healthcare, Industrial Factories, Cold Storage & Educational MEP
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#986914] tabular-nums">
              <Layers className="w-4 h-4" />
              {buildingDossiers.length} Building Projects
            </span>
          </RevealBlock>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {buildingDossiers.map((proj, idx) => (
              <StaggerCard
                key={proj.id}
                index={idx}
                className="group bg-white border border-[#E7D8B7] hover:border-[#C6922E] flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => navigate(proj.routePath as RoutePath)}
                    className="block w-full aspect-[16/10] overflow-hidden bg-[#F5ECD9] border-b border-[#E7D8B7] text-left"
                  >
                    <ResilientImage
                      src={proj.image}
                      alt={proj.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </button>

                  <div className="p-5 sm:p-6 border-b border-[#F0E6D2]">
                    <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                      <span className="font-mono font-bold text-[#986914] tabular-nums">
                        BLDG-{String(idx + 1).padStart(2, '0')} &middot; {proj.location}
                      </span>
                      <span className="font-mono font-semibold text-[#5D4312] tabular-nums">
                        {proj.scaleValue}
                      </span>
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#0B2E1E]">
                      {proj.title}
                    </h3>
                  </div>

                  <dl className="divide-y divide-[#F0E6D2] bg-[#FAF6EE] border-b border-[#E7D8B7] text-xs">
                    <div className="px-5 py-2.5 flex justify-between gap-4">
                      <dt className="text-[#5D4312] font-medium shrink-0">Client</dt>
                      <dd className="font-bold text-[#0B2E1E] text-right">{proj.client}</dd>
                    </div>
                    <div className="px-5 py-2.5 flex justify-between gap-4">
                      <dt className="text-[#5D4312] font-medium shrink-0">Lead Consultant</dt>
                      <dd className="font-bold text-[#0B2E1E] text-right">{proj.consultant}</dd>
                    </div>
                    <div className="px-5 py-2.5 flex justify-between gap-4">
                      <dt className="text-[#5D4312] font-medium shrink-0">Deliverables</dt>
                      <dd className="font-mono font-bold text-[#986914] text-right tabular-nums">
                        {proj.scopeServices.length} scopes
                      </dd>
                    </div>
                  </dl>

                  <div className="p-5 sm:p-6">
                    <p className="text-sm text-[#33483D] leading-relaxed line-clamp-3">
                      {proj.details}
                    </p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-[#F0E6D2]">
                  <button
                    type="button"
                    onClick={() => navigate(proj.routePath as RoutePath)}
                    className="w-full py-2.5 px-4 rounded-[2px] bg-gold-gradient bg-gold-gradient-hover text-white text-xs font-bold flex items-center justify-center gap-2 transition-all"
                  >
                    <span>Open Project Details & Scope</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </StaggerCard>
            ))}
          </div>

          <div className="pt-2 flex justify-between items-center">
            <button
              type="button"
              onClick={() => navigate('/projects/infrastructure')}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#E7D8B7] bg-white hover:border-[#986914] text-[#0B2E1E] text-xs font-semibold transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Infrastructure Projects</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[2px] bg-gold-gradient bg-gold-gradient-hover text-white text-xs sm:text-sm font-semibold transition-all"
            >
              <span>Request Building MEP Proposal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 4. DEDICATED INDIVIDUAL PROJECT PAGE (/projects/:projectId)
 *    Clean architectural framing (zero nested boxes/pills), responsive multi-photo
 *    gallery strip, full verbatim details, full Scope of Services checklist.
 * ==========================================================================*/
export function IndividualProjectPage({ projectId }: { projectId: string }) {
  const { navigate } = useRouter();
  const allProjects = useMemo(() => getAllProjectDossiers(), []);
  const normalizedId = projectId === 'kal-kola-factory' ? 'kala-kola-factory' : projectId;
  const currentIdx = allProjects.findIndex((p) => p.id === normalizedId);
  const project = currentIdx >= 0 ? allProjects[currentIdx] : allProjects[0];

  const prevProject =
    allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length];
  const nextProject =
    allProjects[(currentIdx + 1) % allProjects.length];

  const [activeIdx, setActiveIdx] = useState(0);

  React.useEffect(() => {
    setActiveIdx(0);
  }, [project]);

  const activeImage = project.gallery[activeIdx] ?? project.image;
  const isGold = project.theme === 'gold';
  const parentBreadcrumb: { label: string; path: RoutePath } =
    project.category === 'Infrastructure'
      ? { label: 'Infrastructure', path: '/projects/infrastructure' }
      : { label: 'Buildings', path: '/projects/buildings' };

  return (
    <div>
      <PageBanner
        kicker={`${project.category} · ${project.location}`}
        title={project.title}
        subtitle={`${project.client} · ${project.scaleValue} · Lead Consultant: ${project.consultant}`}
        image={project.image}
        imageAlt={project.title}
        breadcrumbs={[
          { label: 'Projects', path: '/projects' },
          parentBreadcrumb,
          { label: project.title },
        ]}
        theme={project.theme}
      />

      <section className={`py-8 sm:py-12 ${isGold ? 'bg-[#FAF6EE]' : 'bg-[#F8FAF9]'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Main Left Column: Edge-to-Edge Gallery + Details + Full Scope Checklist */}
          <div className="lg:col-span-8 space-y-6">
            {/* Project Image Gallery (Clean single container — ready for many site images) */}
            <RevealBlock
              className={`bg-white border ${
                isGold ? 'border-[#E7D8B7]' : 'border-[#DCE5DF]'
              }`}
            >
              <div className="aspect-[16/9] overflow-hidden bg-[#EEF3EF]">
                <ResilientImage
                  src={activeImage}
                  alt={`${project.title} gallery photo ${activeIdx + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>

              <div
                className={`p-3 sm:p-4 border-t ${
                  isGold ? 'border-[#E7D8B7]' : 'border-[#DCE5DF]'
                }`}
              >
                <div className="flex items-center justify-between text-xs text-[#556B5E] mb-2.5">
                  <span className="font-medium">Project Gallery</span>
                  <span className="font-mono tabular-nums">
                    {activeIdx + 1} / {project.gallery.length}
                  </span>
                </div>

                <div
                  className={`grid gap-2 ${
                    project.gallery.length === 3
                      ? 'grid-cols-3'
                      : project.gallery.length === 4
                      ? 'grid-cols-2 sm:grid-cols-4'
                      : project.gallery.length === 5
                      ? 'grid-cols-3 sm:grid-cols-5'
                      : 'grid-cols-3 sm:grid-cols-6'
                  }`}
                >
                  {project.gallery.map((imgUrl, idx) => (
                    <button
                      key={`${imgUrl}-${idx}`}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      aria-label={`Select project image ${idx + 1}`}
                      className={`aspect-[4/3] overflow-hidden border-2 transition-opacity ${
                        activeIdx === idx
                          ? isGold
                            ? 'border-[#986914] opacity-100'
                            : 'border-[#11663E] opacity-100'
                          : 'border-transparent opacity-65 hover:opacity-100'
                      }`}
                    >
                      <ResilientImage
                        src={imgUrl}
                        alt={`${project.title} thumbnail ${idx + 1}`}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </RevealBlock>

            {/* Full Project Details Paragraph */}
            <RevealBlock
              className={`bg-white border p-5 sm:p-8 ${
                isGold ? 'border-[#E7D8B7]' : 'border-[#DCE5DF]'
              }`}
            >
              <p
                className={`text-xs font-bold uppercase tracking-wider mb-1.5 ${
                  isGold ? 'text-[#986914]' : 'text-[#11663E]'
                }`}
              >
                Details
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0B2E1E] mb-3">
                Project Overview
              </h2>
              <p className="text-sm sm:text-base text-[#33483D] leading-relaxed">
                {project.details}
              </p>
            </RevealBlock>

            {/* Complete Scope of Services Checklist (Flat architectural grid, zero nested boxes) */}
            <RevealBlock
              className={`bg-white border p-5 sm:p-8 ${
                isGold ? 'border-[#E7D8B7]' : 'border-[#DCE5DF]'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#E6EEE9]">
                <div>
                  <p
                    className={`text-xs font-bold uppercase tracking-wider ${
                      isGold ? 'text-[#986914]' : 'text-[#11663E]'
                    }`}
                  >
                    {project.scopeCategory}
                  </p>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0B2E1E] mt-0.5">
                    Scope of Services
                  </h2>
                </div>
                <span className="font-mono text-xs font-bold text-[#556B5E] tabular-nums">
                  {project.scopeServices.length} Services
                </span>
              </div>

              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                {project.scopeServices.map((srv, idx) => (
                  <li
                    key={`${srv}-${idx}`}
                    className="flex items-start gap-2.5 py-2 border-b border-[#F0F4F1] text-sm font-medium text-[#0B2E1E]"
                  >
                    <Check
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        isGold ? 'text-[#986914]' : 'text-[#11663E]'
                      }`}
                    />
                    <span>{srv}</span>
                  </li>
                ))}
              </ul>
            </RevealBlock>
          </div>

          {/* Sidebar: Structured Particulars + CTA + Prev/Next Switcher */}
          <div className="lg:col-span-4 space-y-6">
            <RevealBlock
              direction="right"
              className={`bg-white border ${
                isGold ? 'border-[#E7D8B7]' : 'border-[#DCE5DF]'
              }`}
            >
              <div
                className={`px-5 sm:px-6 py-4 text-white ${
                  isGold ? 'bg-gold-gradient' : 'bg-green-gradient'
                }`}
              >
                <h3 className="font-display text-base font-bold text-white">
                  Project Particulars
                </h3>
              </div>

              <dl className="divide-y divide-[#EEF3EF] text-sm">
                <div className="px-5 sm:px-6 py-4 flex items-start gap-3">
                  <Building2
                    className={`w-4 h-4 shrink-0 mt-1 ${
                      isGold ? 'text-[#986914]' : 'text-[#11663E]'
                    }`}
                  />
                  <div>
                    <dt className="text-xs text-[#556B5E]">Client</dt>
                    <dd className="font-bold text-[#0B2E1E] mt-0.5">{project.client}</dd>
                  </div>
                </div>

                <div className="px-5 sm:px-6 py-4 flex items-start gap-3">
                  <UserCheck
                    className={`w-4 h-4 shrink-0 mt-1 ${
                      isGold ? 'text-[#986914]' : 'text-[#11663E]'
                    }`}
                  />
                  <div>
                    <dt className="text-xs text-[#556B5E]">Lead Consultant / Partner</dt>
                    <dd className="font-bold text-[#0B2E1E] mt-0.5">{project.consultant}</dd>
                  </div>
                </div>

                <div className="px-5 sm:px-6 py-4 flex items-start gap-3">
                  <MapPin
                    className={`w-4 h-4 shrink-0 mt-1 ${
                      isGold ? 'text-[#986914]' : 'text-[#11663E]'
                    }`}
                  />
                  <div>
                    <dt className="text-xs text-[#556B5E]">Location</dt>
                    <dd className="font-bold text-[#0B2E1E] mt-0.5">{project.location}</dd>
                  </div>
                </div>

                <div
                  className={`px-5 sm:px-6 py-4 ${
                    isGold ? 'bg-[#FAF6EE]' : 'bg-[#F2F8F4]'
                  }`}
                >
                  <dt className="text-xs text-[#556B5E]">{project.scaleLabel}</dt>
                  <dd
                    className={`font-mono text-lg font-bold tabular-nums mt-0.5 ${
                      isGold ? 'text-[#986914]' : 'text-[#11663E]'
                    }`}
                  >
                    {project.scaleValue}
                  </dd>
                </div>
              </dl>
            </RevealBlock>

            <RevealBlock
              direction="right"
              className={`p-6 text-white space-y-4 ${
                isGold ? 'bg-gold-gradient' : 'bg-green-gradient'
              }`}
            >
              <h3 className="font-display text-lg font-bold text-white">
                Planning a Similar Development?
              </h3>
              <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                Engage MESCOMM Consulting Engineers for masterplan utilities, MEP design, BOQ estimation, or supervision.
              </p>
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="w-full py-2.5 px-4 rounded-[2px] bg-white text-[#0B2E1E] hover:bg-[#F8FAF9] text-xs font-bold transition-colors"
              >
                Request Proposal &rarr;
              </button>
            </RevealBlock>

            {/* Prev / Next Project Switcher */}
            <div
              className={`bg-white border divide-y ${
                isGold ? 'border-[#E7D8B7] divide-[#F0E6D2]' : 'border-[#DCE5DF] divide-[#EEF3EF]'
              }`}
            >
              <div className="px-5 py-3 bg-[#FAFBF9]">
                <p className="text-xs font-bold uppercase tracking-wider text-[#556B5E]">
                  More Projects
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate(prevProject.routePath as RoutePath)}
                className="w-full text-left px-5 py-3.5 hover:bg-[#F8FAF9] transition-colors flex items-center gap-3"
              >
                <ArrowLeft className="w-4 h-4 text-[#11663E] shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] text-[#556B5E]">Previous</p>
                  <p className="text-xs font-bold text-[#0B2E1E] truncate">
                    {prevProject.title}
                  </p>
                </div>
              </button>
              <button
                type="button"
                onClick={() => navigate(nextProject.routePath as RoutePath)}
                className="w-full text-left px-5 py-3.5 hover:bg-[#F8FAF9] transition-colors flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-[11px] text-[#556B5E]">Next</p>
                  <p className="text-xs font-bold text-[#0B2E1E] truncate">
                    {nextProject.title}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#11663E] shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => navigate(parentBreadcrumb.path)}
                className="w-full px-5 py-3 text-xs font-semibold text-[#11663E] hover:bg-[#F8FAF9] text-center"
              >
                &larr; All {parentBreadcrumb.label}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
