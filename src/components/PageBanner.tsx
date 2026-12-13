import React from 'react';
import { ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { ResilientImage } from './ResilientImage';
import { RoutePath, useRouter } from '../context/RouterContext';

interface BreadcrumbItem {
  label: string;
  path?: RoutePath;
}

interface PageBannerProps {
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  breadcrumbs: BreadcrumbItem[];
  kicker?: string;
  theme?: 'green' | 'gold';
}

export function PageBanner({
  title,
  subtitle,
  image,
  imageAlt,
  breadcrumbs,
  kicker,
  theme = 'green',
}: PageBannerProps) {
  const { navigate } = useRouter();

  const scrimGradient =
    theme === 'gold'
      ? 'linear-gradient(95deg, rgba(78,51,8,0.62) 0%, rgba(152,105,20,0.38) 55%, rgba(198,146,46,0.14) 100%)'
      : 'linear-gradient(95deg, rgba(9,52,32,0.62) 0%, rgba(17,102,62,0.38) 55%, rgba(30,158,97,0.14) 100%)';

  return (
    <section
      className={`relative w-full overflow-hidden text-white border-b ${
        theme === 'gold'
          ? 'bg-[#6E490A] border-[#986914]/30'
          : 'bg-[#083B23] border-[#0B4F30]/30'
      }`}
    >
      <div className="absolute inset-0">
        <ResilientImage
          src={image}
          alt={imageAlt}
          className="w-full h-full object-cover object-center opacity-100"
        />
        <div className="absolute inset-0" style={{ background: scrimGradient }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 md:py-16 drop-shadow-sm">
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-white/80 mb-3"
        >
          <button
            type="button"
            onClick={() => navigate('/')}
            className="hover:text-white transition-colors"
          >
            Home
          </button>
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={crumb.label}>
              <ChevronRight className="w-3.5 h-3.5 text-white/60" aria-hidden="true" />
              {crumb.path && idx < breadcrumbs.length - 1 ? (
                <button
                  type="button"
                  onClick={() => navigate(crumb.path!)}
                  className="hover:text-white transition-colors"
                >
                  {crumb.label}
                </button>
              ) : (
                <span className="text-white">{crumb.label}</span>
              )}
            </React.Fragment>
          ))}
        </motion.nav>

        {kicker && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs font-semibold tracking-wide text-white/85 mb-1.5"
          >
            {kicker}
          </motion.p>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-tight text-white max-w-3xl leading-[1.1]"
        >
          {title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="mt-3 text-sm sm:text-base text-white/90 max-w-xl leading-relaxed"
        >
          {subtitle}
        </motion.p>
      </div>
    </section>
  );
}
