import React from 'react';

export default function Footer({ t }) {
  return (
    <footer className="bg-white border-t border-slate-200/90 mt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-slate-600">
        <div className="flex items-center gap-1.5 text-center md:text-left">
          <span>{t.footerDevPrefix}</span>
          <span className="font-semibold text-slate-900">
            Md. Hadiuzzaman (Sohan)
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <a
            href="https://hadiuzzamansohan.pages.dev/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200 font-medium transition focus:outline-none focus:ring-2 focus:ring-teal-500/30"
          >
            <svg
              className="w-4 h-4 text-teal-600 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
            <span>
              <span>{t.footerWebsiteLabel}</span>{' '}
              <span className="font-medium text-teal-700">
                hadiuzzamansohan.pages.dev
              </span>
            </span>
          </a>

          <a
            href="https://wa.me/8801859650372"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 hover:bg-teal-100/80 text-teal-800 border border-teal-200/80 font-medium transition focus:outline-none focus:ring-2 focus:ring-teal-500/30"
          >
            <svg
              className="w-4 h-4 text-teal-600 shrink-0"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.42-.14-.97-.32-1.67-.62-2.94-1.27-4.86-4.23-5.01-4.42-.15-.2-1.2-1.59-1.2-3.04 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.04.91 2.19.08.15.13.32.02.52-.1.2-.15.32-.3.5-.15.18-.31.4-.44.53-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.47.12.64-.07.18-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.49.22.57.34.07.12.07.72-.17 1.4z" />
            </svg>
            <span>
              <span>{t.footerWhatsappLabel}</span>{' '}
              <span className="font-mono font-semibold">01859650372</span>
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
