import React from 'react';

export default function Header({ lang, t, onToggleLang }) {
  const isBn = lang === 'bn';

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: App Icon + Title */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center shadow-sm shrink-0">
            <svg
              className="w-6 h-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
              <path d="M14 14h3v3h-3z" />
              <path d="M20 14v3" />
              <path d="M14 20h7" />
              <path d="M20 20v.01" />
            </svg>
          </div>
          <div className="min-w-0">
            <h1 className="text-base sm:text-lg font-bold text-slate-900 truncate">
              {t.appTitle}
            </h1>
            <p className="text-xs text-slate-500 hidden sm:block truncate">
              {t.appSubtitle}
            </p>
          </div>
        </div>

        {/* Right: UI Language Toggle Switch */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            role="switch"
            aria-checked={isBn}
            aria-label="Toggle interface language between Bangla and English"
            onClick={onToggleLang}
            className="group inline-flex items-center gap-2.5 px-2.5 py-1.5 rounded-full border border-slate-200 bg-slate-50 hover:bg-slate-100/80 transition focus:outline-none focus:ring-2 focus:ring-teal-500/40"
          >
            <span
              className={`text-xs sm:text-sm transition-colors ${
                isBn
                  ? 'font-semibold text-slate-900'
                  : 'font-medium text-slate-500'
              }`}
            >
              বাংলা
            </span>
            <span className="relative inline-flex h-6 w-11 items-center rounded-full bg-teal-600 transition-colors">
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform duration-200 ${
                  isBn ? 'translate-x-1' : 'translate-x-6'
                }`}
              />
            </span>
            <span
              className={`text-xs sm:text-sm transition-colors ${
                isBn
                  ? 'font-medium text-slate-500'
                  : 'font-semibold text-slate-900'
              }`}
            >
              English
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
