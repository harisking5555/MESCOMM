import React from 'react';
import { INTRO_DATA } from '../data/mescommData';

export function MarqueeStrip() {
  const items = [
    ...INTRO_DATA.disciplines,
    'PEC CONSULT/2813',
    'SECP 0328691',
    '3D Revit BIM & Civil 3D',
    'Solar PV & BESS',
    'Electrical & Energy Audits',
    ...INTRO_DATA.sectorsServed,
  ];

  return (
    <div
      className="w-full overflow-hidden bg-green-gradient text-white border-y border-[#083B23] py-3.5 select-none"
      aria-label="Engineering disciplines and capabilities marquee"
    >
      <div className="animate-marquee items-center">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {items.map((item, idx) => (
              <React.Fragment key={`${dup}-${item}-${idx}`}>
                <span className="text-xs sm:text-sm font-medium tracking-wide text-white px-5 whitespace-nowrap">
                  {item}
                </span>
                <span className="text-white/50 text-xs" aria-hidden="true">
                  &bull;
                </span>
              </React.Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
