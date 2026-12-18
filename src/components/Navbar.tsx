import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  LOGO_URL,
  INFRASTRUCTURE_PROJECTS,
  BUILDINGS_PROJECTS,
} from '../data/mescommData';
import { RoutePath, useRouter } from '../context/RouterContext';

interface DropdownLink {
  label: string;
  path: RoutePath;
}

interface DropdownSection {
  heading?: string;
  links: DropdownLink[];
}

interface NavGroup {
  id: string;
  label: string;
  path?: RoutePath;
  sections?: DropdownSection[];
  columns?: 1 | 2 | 3;
}

const INFRA_COUNT = INFRASTRUCTURE_PROJECTS.length;
const BUILDINGS_COUNT = BUILDINGS_PROJECTS.length;
const TOTAL_PROJECTS_COUNT = INFRA_COUNT + BUILDINGS_COUNT;

const NAV_GROUPS: NavGroup[] = [
  {
    id: 'home',
    label: 'Home',
    path: '/',
  },
  {
    id: 'who-we-are',
    label: 'Who We Are',
    columns: 1,
    sections: [
      {
        heading: 'Firm & Governance',
        links: [
          { label: 'Who We Are Overview', path: '/who-we-are' },
          { label: 'CEO’s Vision', path: '/who-we-are/ceos-vision' },
          { label: 'History', path: '/who-we-are/history' },
          { label: 'Why Us', path: '/who-we-are/why-us' },
          { label: 'Corporate Responsibility', path: '/who-we-are/corporate-responsibility' },
        ],
      },
    ],
  },
  {
    id: 'sectors',
    label: 'Sectors',
    columns: 2,
    sections: [
      {
        heading: 'Infrastructure',
        links: [
          { label: 'Urban Development', path: '/sectors/urban-development' },
          { label: 'Public Health', path: '/sectors/public-health' },
          { label: 'Communal', path: '/sectors/communal' },
          { label: 'Amusement / Parks', path: '/sectors/amusement-parks' },
          { label: 'All Sectors Overview', path: '/sectors' },
        ],
      },
      {
        heading: 'Building',
        links: [
          { label: 'Offices', path: '/sectors/offices' },
          { label: 'Retails / Commercials', path: '/sectors/retails-commercials' },
          { label: 'Mixed Use Developments', path: '/sectors/mixed-use-developments' },
          { label: 'Education', path: '/sectors/education' },
          { label: 'Residential', path: '/sectors/residential' },
          { label: 'Hospital & Healthcare', path: '/sectors/hospital-healthcare' },
          { label: 'High Rises', path: '/sectors/high-rises' },
        ],
      },
    ],
  },
  {
    id: 'services',
    label: 'Services',
    columns: 2,
    sections: [
      {
        heading: 'Urban & Infra Planning',
        links: [
          { label: 'Urban Planning', path: '/services/urban-planning' },
          { label: 'All Services Overview', path: '/services' },
        ],
      },
      {
        heading: 'Civil, Architectural & Management',
        links: [
          { label: 'Architectural', path: '/services/architectural' },
          { label: 'Structure', path: '/services/structure' },
          { label: 'MEP (Mech, Elec, Plumbing, Fire)', path: '/services/mep' },
          { label: 'Project Management', path: '/services/project-management' },
          { label: 'Contracts', path: '/services/contracts' },
        ],
      },
    ],
  },
  {
    id: 'projects',
    label: 'Projects',
    columns: 2,
    sections: [
      {
        heading: 'Project Portfolio',
        links: [
          { label: `All Projects (${TOTAL_PROJECTS_COUNT})`, path: '/projects' },
          { label: `Infrastructure Projects (${INFRA_COUNT})`, path: '/projects/infrastructure' },
          { label: `Buildings Projects (${BUILDINGS_COUNT})`, path: '/projects/buildings' },
        ],
      },
      {
        heading: 'Featured Project Pages',
        links: [
          { label: 'Char Minar Chorangi Rehab', path: '/projects/char-minar-chorangi' },
          { label: 'FC College Lahore (150 Acre)', path: '/projects/fcc-lahore-rehab' },
          { label: 'Ghandhara ECHS (50kW + BESS)', path: '/projects/ghandhara-echs' },
          { label: 'Dr. D.K Riaz Hospital Turbat', path: '/projects/dk-riaz-memorial-hospital' },
          { label: 'Metromax Textile Factory', path: '/projects/metromax-kcip' },
          { label: 'Kala Kola Factory (KCIP)', path: '/projects/kala-kola-factory' },
        ],
      },
    ],
  },
  {
    id: 'leadership',
    label: 'Leadership',
    columns: 1,
    sections: [
      {
        heading: 'Directors & Accreditation',
        links: [
          { label: 'Leadership Overview', path: '/leadership' },
          { label: 'Our Team & Organogram', path: '/leadership/our-team' },
          { label: 'Awards & Accreditation', path: '/leadership/awards-accreditation' },
          { label: 'Engr. Naeem Khan (Director)', path: '/associates/naeem-khan' },
          { label: 'Engr. Ali Ahmed Siddiqui', path: '/associates/ali-ahmed-siddiqui' },
          { label: 'Ubaid Yousuf (Principal Mech.)', path: '/associates/ubaid-yousuf' },
        ],
      },
    ],
  },
  {
    id: 'career',
    label: 'Career',
    columns: 1,
    sections: [
      {
        heading: 'Join MESCOMM',
        links: [
          { label: 'Why Join Us', path: '/career/why-join-us' },
          { label: 'Job Opportunities', path: '/career/job-opportunities' },
        ],
      },
    ],
  },
];

export function Navbar() {
  const { currentPath, navigate } = useRouter();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [logoError, setLogoError] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleNavigate = (path: RoutePath) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    navigate(path);
  };

  const isGroupActive = (group: NavGroup) => {
    if (group.path) return currentPath === group.path;
    if (group.id === 'projects' && currentPath.startsWith('/projects')) return true;
    return (
      group.sections?.some((sec) =>
        sec.links.some((link) => link.path === currentPath)
      ) ?? false
    );
  };

  return (
    <header
      ref={navRef}
      className="relative z-40 w-full bg-white border-b border-[#DCE5DF]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 sm:h-24 flex items-center justify-between gap-4">
        {/* Zone 1: Larger Standalone Logo Only */}
        <button
          type="button"
          onClick={() => handleNavigate('/')}
          className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#11663E]"
          aria-label="MESCOMM Consulting Engineers Home"
        >
          {!logoError ? (
            <img
              src={LOGO_URL}
              alt="MESCOMM Consulting Engineers"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-14 sm:h-16 md:h-[74px] w-auto object-contain"
            />
          ) : (
            <span className="h-14 w-14 bg-green-gradient text-white font-display font-bold text-xl flex items-center justify-center">
              M
            </span>
          )}
        </button>

        {/* Zone 2: Refined Desktop Navigation with Multi-Column Mega Dropdowns */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-6" aria-label="Main navigation">
          {NAV_GROUPS.map((group) => {
            const active = isGroupActive(group);
            const isOpen = openDropdown === group.id;

            if (!group.sections && group.path) {
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => handleNavigate(group.path!)}
                  className={`relative py-2 text-[13px] xl:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    active ? 'text-[#11663E]' : 'text-[#1E2E25] hover:text-[#11663E]'
                  }`}
                >
                  {group.label}
                  {active && (
                    <span className="absolute inset-x-0 bottom-0 h-0.5 bg-green-gradient rounded-full" />
                  )}
                </button>
              );
            }

            return (
              <div
                key={group.id}
                className="relative"
                onMouseEnter={() => setOpenDropdown(group.id)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  onClick={() => setOpenDropdown(isOpen ? null : group.id)}
                  aria-expanded={isOpen}
                  className={`relative inline-flex items-center gap-1 py-2 text-[13px] xl:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    active || isOpen ? 'text-[#11663E]' : 'text-[#1E2E25] hover:text-[#11663E]'
                  }`}
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                  {active && (
                    <span className="absolute inset-x-0 bottom-0 h-0.5 bg-green-gradient rounded-full" />
                  )}
                </button>

                <AnimatePresence>
                  {isOpen && group.sections && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                      className={`absolute top-full pt-2.5 z-50 ${
                        group.columns === 2
                          ? 'w-[540px] -left-28'
                          : group.id === 'career' || group.id === 'leadership'
                          ? 'w-68 right-0'
                          : 'w-68 left-0'
                      }`}
                    >
                      <div className="bg-white border border-[#DCE5DF] shadow-xl overflow-hidden">
                        <div className="h-1 w-full bg-green-gradient" />
                        <div
                          className={`p-3.5 ${
                            group.columns === 2 ? 'grid grid-cols-2 gap-4' : 'space-y-1'
                          }`}
                        >
                          {group.sections.map((section, sIdx) => (
                            <div key={sIdx} className="space-y-0.5">
                              {section.heading && (
                                <p className="px-3 pt-1 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#986914] border-b border-[#E6EEE9] mb-1.5">
                                  {section.heading}
                                </p>
                              )}
                              {section.links.map((item) => {
                                const itemActive = currentPath === item.path;
                                return (
                                  <button
                                    key={item.path}
                                    type="button"
                                    onClick={() => handleNavigate(item.path)}
                                    className={`w-full text-left px-3 py-2 text-xs xl:text-[13px] font-medium transition-all duration-150 flex items-center justify-between gap-2 ${
                                      itemActive
                                        ? 'bg-green-gradient text-white font-semibold'
                                        : 'text-[#1E2E25] hover:bg-[#F2F8F4] hover:text-[#0B4F30] hover:translate-x-0.5'
                                    }`}
                                  >
                                    <span>{item.label}</span>
                                    {itemActive && <ArrowRight className="w-3 h-3 shrink-0" />}
                                  </button>
                                );
                              })}
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Zone 3: Contact Us CTA Button (Green Gradient) + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavigate('/contact')}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 text-xs xl:text-sm font-semibold text-white bg-green-gradient bg-green-gradient-hover rounded-[2px] transition-all duration-150 whitespace-nowrap shrink-0"
          >
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileExpanded(null);
              setMobileOpen((prev) => !prev);
            }}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 text-[#0B2E1E] hover:bg-[#EEF5F1] transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-white border-b border-[#DCE5DF] max-h-[82vh] overflow-y-auto px-4 py-4 space-y-2"
          >
            {NAV_GROUPS.map((group) => {
              if (!group.sections && group.path) {
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => handleNavigate(group.path!)}
                    className={`w-full text-left px-3.5 py-2.5 text-sm font-semibold min-h-[44px] border border-[#DCE5DF] ${
                      currentPath === group.path
                        ? 'bg-green-gradient text-white border-transparent'
                        : 'text-[#0F1E16] bg-[#F8FAF9]'
                    }`}
                  >
                    {group.label}
                  </button>
                );
              }

              const expanded = mobileExpanded === group.id;
              return (
                <div key={group.id} className="border border-[#DCE5DF] overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setMobileExpanded(expanded ? null : group.id)}
                    aria-expanded={expanded}
                    className="w-full flex items-center justify-between px-3.5 py-2.5 text-sm font-semibold text-[#0F1E16] bg-[#F8FAF9] min-h-[44px]"
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {expanded && group.sections && (
                    <div className="p-2 space-y-3 bg-white border-t border-[#E6EEE9]">
                      {group.sections.map((section, idx) => (
                        <div key={idx} className="space-y-1">
                          {section.heading && (
                            <p className="px-2.5 pt-1 text-[11px] font-bold uppercase tracking-wider text-[#986914]">
                              {section.heading}
                            </p>
                          )}
                          {section.links.map((item) => (
                            <button
                              key={item.path}
                              type="button"
                              onClick={() => handleNavigate(item.path)}
                              className={`w-full text-left px-3 py-2 text-sm min-h-[40px] flex items-center ${
                                currentPath === item.path
                                  ? 'bg-green-gradient text-white font-semibold'
                                  : 'text-[#1E2E25] hover:bg-[#F2F8F4]'
                              }`}
                            >
                              {item.label}
                            </button>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <button
              type="button"
              onClick={() => handleNavigate('/contact')}
              className="w-full py-3 px-4 rounded-[2px] bg-green-gradient text-white text-sm font-semibold flex items-center justify-center gap-2 min-h-[44px]"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
