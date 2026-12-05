import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { LOGO_URL } from '../data/mescommData';
import { RoutePath, useRouter } from '../context/RouterContext';

interface DropdownLink {
  label: string;
  description: string;
  path: RoutePath;
}

interface NavGroup {
  id: string;
  label: string;
  path?: RoutePath;
  wide?: boolean;
  items?: DropdownLink[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    id: 'home',
    label: 'Home',
    path: '/',
  },
  {
    id: 'about',
    label: 'About Us',
    wide: true,
    items: [
      {
        label: 'About Us',
        description: 'Our story, independence & consultancy profile',
        path: '/about-us',
      },
      {
        label: 'Firm Details',
        description: 'Corporate profile, established date & contact directory',
        path: '/firm-overview',
      },
      {
        label: 'Registrations & Certificates',
        description: 'PEC CONSULT/2813, SECP 0328691 & NTN I614282',
        path: '/registrations',
      },
      {
        label: 'Vision & Mission',
        description: 'Long-term engineering purpose & client commitment',
        path: '/vision-values',
      },
      {
        label: 'Core Values (01–08)',
        description: 'Integrity, Excellence, Sustainability & Resilience',
        path: '/core-values',
      },
      {
        label: 'Founder & CEO',
        description: 'Engr. Khursheed Ali — 28+ years leadership',
        path: '/leadership/founder-ceo',
      },
      {
        label: 'Team & Organogram',
        description: 'Complete departmental engineering structure',
        path: '/team-associates',
      },
      {
        label: 'Engr. M. Naeem Khan',
        description: 'Director – Construction Management (28+ yrs)',
        path: '/associates/naeem-khan',
      },
      {
        label: 'Engr. Ali Ahmed Siddiqui',
        description: 'Director – IT & ELV Systems (28+ yrs)',
        path: '/associates/ali-ahmed-siddiqui',
      },
      {
        label: 'Ubaid Yousuf',
        description: 'Principal Engineer – Mechanical (20+ yrs)',
        path: '/associates/ubaid-yousuf',
      },
    ],
  },
  {
    id: 'services',
    label: 'Services',
    wide: true,
    items: [
      {
        label: 'All 12 Engineering Services',
        description: 'Complete technical capabilities directory',
        path: '/services',
      },
      {
        label: '01. Consultancy Services',
        description: 'Feasibility, BOQs, tender scrutiny & audits',
        path: '/services/consultancy',
      },
      {
        label: '02. Electrical Systems',
        description: 'MV/LV networks, Dialux, standby power & audits',
        path: '/services/electrical',
      },
      {
        label: '03. HVAC Systems',
        description: 'Chilled water, VRF/VRV, BMS & smoke extraction',
        path: '/services/hvac',
      },
      {
        label: '04. Plumbing System',
        description: 'Water supply, RO/STP plants, rainwater, Solar & BESS',
        path: '/services/plumbing',
      },
      {
        label: '05. Fire Protection Systems',
        description: 'Detection, hydrants, sprinklers & clean agent',
        path: '/services/fire-protection',
      },
      {
        label: '06. Mechanical Systems',
        description: 'Mechanical utilities, pumps, LPG/SNGPL & air',
        path: '/services/mechanical',
      },
      {
        label: '07. Structure Engineering',
        description: 'Seismic analysis, foundations & retrofitting',
        path: '/services/structure',
      },
      {
        label: '08. Alternate Energy Systems',
        description: 'Solar PV design, net metering & energy audits',
        path: '/services/alternate-energy',
      },
      {
        label: '09. Procurement Services',
        description: 'Vendor evaluation, approvals & bid comparison',
        path: '/services/procurement',
      },
      {
        label: '10. Vertical Transportation',
        description: 'Elevators, escalators & travelators engineering',
        path: '/services/vertical-transportation',
      },
      {
        label: '11. Construction Management',
        description: 'Site supervision, QA/QC & contractor coordination',
        path: '/services/construction-management',
      },
      {
        label: '12. 3D / BIM Modeling',
        description: 'Revit MEP/Structure, Civil 3D, clashes & EPANET',
        path: '/services/bim-modeling',
      },
    ],
  },
  {
    id: 'projects',
    label: 'Projects',
    wide: true,
    items: [
      {
        label: 'All Projects Portfolio',
        description: 'Interactive directory of all 50+ assignments',
        path: '/projects',
      },
      {
        label: 'Infrastructure Projects',
        description: '12 townships, solar plants & UAE parks',
        path: '/projects/infrastructure',
      },
      {
        label: 'Buildings Projects',
        description: '12 industrial plants, cold storage & offices',
        path: '/projects/buildings',
      },
      {
        label: 'Industrial Projects',
        description: 'Cold storages, warehouses, showrooms & labs',
        path: '/projects/industrial',
      },
      {
        label: 'Education & Public Sector',
        description: 'FC College 160 Acres, ADB schools & KPHCIP',
        path: '/projects/education',
      },
      {
        label: 'Health Care & Commercial',
        description: 'Hospitals, medical centers & histopathology labs',
        path: '/projects/healthcare',
      },
      {
        label: 'Electrical Audits & Design Reviews',
        description: 'PSO 23 terminals, 94 medical facilities & textiles',
        path: '/projects/audits-reviews',
      },
      {
        label: 'Residential Projects',
        description: 'Hostel & CEO Residence developments, Khushab',
        path: '/projects/residential',
      },
    ],
  },
  {
    id: 'sectors',
    label: 'Sectors',
    items: [
      {
        label: 'Sectors Served',
        description: 'Industrial, Commercial, Healthcare, Education & more',
        path: '/sectors',
      },
      {
        label: 'Quality & Methodology',
        description: 'Independence policy & standardized design',
        path: '/methodology',
      },
      {
        label: 'Client Value & Approach',
        description: 'One-window optimized vendor solutions',
        path: '/client-approach',
      },
    ],
  },
];

export function Navbar() {
  const { currentPath, navigate } = useRouter();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>('about');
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
    return group.items?.some((item) => item.path === currentPath) ?? false;
  };

  return (
    <header
      ref={navRef}
      className="relative z-40 w-full bg-white border-b border-[#DCE5DF]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 sm:h-24 flex items-center justify-between gap-6">
        {/* Zone 1: Larger Standalone Logo Only */}
        <button
          type="button"
          onClick={() => handleNavigate('/')}
          className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B4F30] rounded"
          aria-label="MESCOMM Consulting Engineers Home"
        >
          {!logoError ? (
            <img
              src={LOGO_URL}
              alt="MESCOMM Consulting Engineers"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-14 sm:h-16 md:h-[72px] w-auto object-contain"
            />
          ) : (
            <span className="h-14 w-14 rounded bg-[#0B4F30] text-white font-display font-bold text-xl flex items-center justify-center">
              M
            </span>
          )}
        </button>

        {/* Zone 2: 5 concise single-line nav links with multi-page dropdowns */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          {NAV_GROUPS.map((group) => {
            const active = isGroupActive(group);
            const isOpen = openDropdown === group.id;

            if (!group.items && group.path) {
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => handleNavigate(group.path!)}
                  className={`relative py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#0B4F30] ${
                    active ? 'text-[#0B4F30]' : 'text-[#1E2E25] hover:text-[#0B4F30]'
                  }`}
                >
                  {group.label}
                  {active && (
                    <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#0B4F30] rounded-full" />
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
                  className={`relative inline-flex items-center gap-1 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#0B4F30] ${
                    active || isOpen
                      ? 'text-[#0B4F30]'
                      : 'text-[#1E2E25] hover:text-[#0B4F30]'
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
                    <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#0B4F30] rounded-full" />
                  )}
                </button>

                <AnimatePresence>
                  {isOpen && group.items && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                      className={`absolute left-0 top-full pt-2 z-50 ${
                        group.wide ? 'w-[540px] -left-16' : 'w-80'
                      }`}
                    >
                      <div
                        className={`bg-white border border-[#DCE5DF] rounded-xl shadow-xl p-2.5 ${
                          group.wide ? 'grid grid-cols-2 gap-1' : 'flex flex-col gap-1'
                        }`}
                      >
                        {group.items.map((item) => {
                          const itemActive = currentPath === item.path;
                          return (
                            <button
                              key={item.path}
                              type="button"
                              onClick={() => handleNavigate(item.path)}
                              className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors duration-150 flex flex-col gap-0.5 ${
                                itemActive
                                  ? 'bg-[#0B4F30] text-white'
                                  : 'hover:bg-[#F2F8F4] text-[#0F1E16]'
                              }`}
                            >
                              <span className="text-sm font-semibold leading-snug">
                                {item.label}
                              </span>
                              <span
                                className={`text-xs leading-snug ${
                                  itemActive ? 'text-white/85' : 'text-[#556B5E]'
                                }`}
                              >
                                {item.description}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA button (Desktop) + Mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavigate('/contact')}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B4F30] hover:bg-[#11663E] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F30]"
          >
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-lg text-[#0B2E1E] hover:bg-[#EEF5F1] transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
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
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-white border-b border-[#DCE5DF] max-h-[82vh] overflow-y-auto px-4 py-4 space-y-2"
          >
            {NAV_GROUPS.map((group) => {
              if (!group.items && group.path) {
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => handleNavigate(group.path!)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-semibold min-h-[44px] ${
                      currentPath === group.path
                        ? 'bg-[#0B4F30] text-white'
                        : 'text-[#0F1E16] bg-[#F8FAF9]'
                    }`}
                  >
                    {group.label}
                  </button>
                );
              }

              const expanded = mobileExpanded === group.id;
              return (
                <div key={group.id} className="border border-[#DCE5DF] rounded-lg overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setMobileExpanded(expanded ? null : group.id)}
                    className="w-full flex items-center justify-between px-3.5 py-2.5 text-sm font-semibold text-[#0F1E16] bg-[#F8FAF9] min-h-[44px]"
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {expanded && group.items && (
                    <div className="p-1.5 space-y-1 bg-white">
                      {group.items.map((item) => (
                        <button
                          key={item.path}
                          type="button"
                          onClick={() => handleNavigate(item.path)}
                          className={`w-full text-left px-3 py-2 rounded-md text-sm min-h-[44px] flex flex-col justify-center ${
                            currentPath === item.path
                              ? 'bg-[#0B4F30] text-white font-semibold'
                              : 'text-[#1E2E25] hover:bg-[#F2F8F4]'
                          }`}
                        >
                          <span>{item.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <button
              type="button"
              onClick={() => handleNavigate('/contact')}
              className="w-full py-3 px-4 rounded-lg bg-[#0B4F30] text-white text-sm font-semibold flex items-center justify-center gap-2 min-h-[44px]"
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
