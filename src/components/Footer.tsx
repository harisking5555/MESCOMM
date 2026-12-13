import React, { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { FIRM_DETAILS, LOGO_URL } from '../data/mescommData';
import { RoutePath, useRouter } from '../context/RouterContext';
import { SocialIcons } from './SocialIcons';

export function Footer() {
  const { navigate } = useRouter();
  const [logoError, setLogoError] = useState(false);

  const linkGroups: { title: string; links: { label: string; path: RoutePath }[] }[] = [
    {
      title: 'Who We Are',
      links: [
        { label: 'CEO’s Vision', path: '/who-we-are/ceos-vision' },
        { label: 'History', path: '/who-we-are/history' },
        { label: 'Why Us', path: '/who-we-are/why-us' },
        { label: 'Corporate Responsibility', path: '/who-we-are/corporate-responsibility' },
      ],
    },
    {
      title: 'Sectors & Services',
      links: [
        { label: 'Infrastructure & Building Sectors', path: '/sectors' },
        { label: 'Urban & Infra Planning', path: '/services/urban-planning' },
        { label: 'Civil, Architectural & MEP', path: '/services/mep' },
        { label: 'Project Management & Contracts', path: '/services/project-management' },
      ],
    },
    {
      title: 'Company & Career',
      links: [
        { label: 'Projects Portfolio', path: '/projects' },
        { label: 'Leadership & Our Team', path: '/leadership/our-team' },
        { label: 'Awards & Accreditation', path: '/leadership/awards-accreditation' },
        { label: 'Career & Openings', path: '/career/job-opportunities' },
      ],
    },
  ];

  return (
    <footer className="bg-white text-[#0F1E16] border-t border-[#DCE5DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10 border-b border-[#E6EEE9]">
          <div className="lg:col-span-5 space-y-4">
            <div>
              {!logoError ? (
                <img
                  src={LOGO_URL}
                  alt="MESCOMM Consulting Engineers"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="h-20 sm:h-24 w-auto object-contain"
                />
              ) : (
                <div className="h-20 w-20 bg-green-gradient text-white font-display font-bold text-2xl flex items-center justify-center">
                  M
                </div>
              )}
            </div>

            <div className="space-y-2 text-sm text-[#4A6154]">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#11663E] shrink-0 mt-1" aria-hidden="true" />
                <span>{FIRM_DETAILS.shortAddress}</span>
              </p>
              <p className="flex items-center gap-2.5 tabular-nums">
                <Phone className="w-4 h-4 text-[#11663E] shrink-0" aria-hidden="true" />
                <a href="tel:+923345444640" className="hover:text-[#11663E] transition-colors">
                  {FIRM_DETAILS.phoneMobile}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#11663E] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${FIRM_DETAILS.emailPrimary}`}
                  className="hover:text-[#11663E] transition-colors"
                >
                  {FIRM_DETAILS.emailPrimary}
                </a>
              </p>
            </div>

            <div className="pt-1">
              <SocialIcons variant="light" />
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {linkGroups.map((group) => (
              <div key={group.title}>
                <h3 className="font-display text-sm font-bold text-[#0B2E1E] mb-3.5">
                  {group.title}
                </h3>
                <ul className="space-y-2">
                  {group.links.map((link) => (
                    <li key={link.path}>
                      <button
                        type="button"
                        onClick={() => navigate(link.path)}
                        className="text-sm text-[#4A6154] hover:text-[#11663E] transition-colors text-left"
                      >
                        {link.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#556B5E]">
          <p>
            &copy; {new Date().getFullYear()} {FIRM_DETAILS.name}. All rights reserved.
          </p>
          <p className="font-mono tabular-nums">
            {FIRM_DETAILS.website} &middot; PEC {FIRM_DETAILS.pecLicense}
          </p>
        </div>
      </div>
    </footer>
  );
}
