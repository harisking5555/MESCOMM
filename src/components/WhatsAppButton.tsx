import React from 'react';

export function WhatsAppButton() {
  const whatsappUrl =
    'https://wa.me/923345444640?text=Hello%20MESCOMM%20Consulting%20Engineers%2C%20I%20would%20like%20to%20discuss%20an%20engineering%20project.';

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp (+92 334 5444 640)"
      title="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 w-12 h-12 rounded-full bg-green-gradient bg-green-gradient-hover text-white shadow-lg border border-white/30 flex items-center justify-center transition-all duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#11663E]"
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-6 h-6 text-white"
        aria-hidden="true"
      >
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.02c-.24.67-1.42 1.29-1.95 1.37-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.15-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.82 2.02.89 2.17.07.15.12.32.02.52-.1.2-.15.32-.29.5-.15.18-.31.39-.44.52-.15.15-.3.31-.13.6.18.29.78 1.29 1.67 2.09 1.15 1.03 2.12 1.35 2.41 1.5.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.15.27.1 1.71.81 2 .95.29.15.49.22.56.34.07.12.07.7-.17 1.37z" />
      </svg>
    </a>
  );
}
