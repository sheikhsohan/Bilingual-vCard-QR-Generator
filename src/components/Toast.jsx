import React from 'react';

export default function Toast({ visible, message }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-5 right-5 z-50 pointer-events-none transition-all duration-200 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
      }`}
    >
      <div className="flex items-center gap-2.5 bg-slate-900 text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-xl shadow-lg border border-slate-800">
        <span className="w-2 h-2 rounded-full bg-teal-400" />
        <span>{message}</span>
      </div>
    </div>
  );
}
