import React, { useEffect, useRef, useState } from 'react';
import QRCodeStyling from 'qr-code-styling';
import {
  DEFAULT_LOGO_DATA_URL,
  MAX_QR_BYTES_LEVEL_H,
} from '../constants/i18n';
import {
  buildQrOptions,
  countBanglaChars,
  formatHexPreview,
  getDownloadBaseName,
} from '../utils/vcard';

export default function QrPreviewPanel({
  t,
  sanitizedValues,
  customization,
  customLogoDataUrl,
  vcardString,
  byteString,
  bytes,
  isPopulated,
  onLoadSample,
  onShowToast,
  renderTrigger,
}) {
  const qrMountRef = useRef(null);
  const qrInstanceRef = useRef(null);
  const isFirstRenderRef = useRef(true);

  const [isInspectorOpen, setIsInspectorOpen] = useState(false);
  const [qrRenderError, setQrRenderError] = useState(false);

  const totalBytes = bytes.length;
  const isOverLimit = totalBytes > MAX_QR_BYTES_LEVEL_H;
  const canRenderQr = isPopulated && !isOverLimit && !qrRenderError;
  const activeLogoUrl = customization.includeLogo
    ? customLogoDataUrl || DEFAULT_LOGO_DATA_URL
    : undefined;

  // Clean up QR instance on unmount (StrictMode safe)
  useEffect(() => {
    const mountEl = qrMountRef.current;
    return () => {
      qrInstanceRef.current = null;
      if (mountEl) {
        mountEl.innerHTML = '';
      }
    };
  }, []);

  // Render or update QR code (immediate on first paint, debounced 140ms on typing)
  useEffect(() => {
    if (!isPopulated || isOverLimit) {
      setQrRenderError(false);
      return undefined;
    }

    const runRender = () => {
      if (!qrMountRef.current) return;
      const options = buildQrOptions({
        encodedByteString: byteString,
        size: 280,
        type: 'svg',
        fgColor: customization.fgColor,
        cornerColor: customization.cornerColor,
        dotStyle: customization.dotStyle,
        logoUrl: activeLogoUrl,
      });

      try {
        setQrRenderError(false);
        if (!qrInstanceRef.current) {
          qrInstanceRef.current = new QRCodeStyling(options);
          qrMountRef.current.innerHTML = '';
          qrInstanceRef.current.append(qrMountRef.current);
        } else {
          qrInstanceRef.current.update(options);
        }
      } catch (err) {
        console.error('QR generation failed:', err);
        setQrRenderError(true);
      }
    };

    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      runRender();
      return undefined;
    }

    const timer = setTimeout(runRender, 140);
    return () => clearTimeout(timer);
  }, [
    isPopulated,
    isOverLimit,
    byteString,
    customization.fgColor,
    customization.cornerColor,
    customization.dotStyle,
    activeLogoUrl,
    renderTrigger,
  ]);

  // Byte Capacity Meter Calculations
  const bnChars = countBanglaChars(vcardString);
  const pct = Math.min(100, Math.round((totalBytes / MAX_QR_BYTES_LEVEL_H) * 100));

  let progressColor = 'bg-teal-600';
  let statusColor = 'text-teal-700';
  let statusText = t.statusOptimal;

  if (totalBytes > MAX_QR_BYTES_LEVEL_H) {
    progressColor = 'bg-rose-600';
    statusColor = 'text-rose-700';
    statusText = t.statusOver;
  } else if (totalBytes > 950) {
    progressColor = 'bg-rose-600';
    statusColor = 'text-rose-700';
    statusText = t.statusHigh;
  } else if (totalBytes > 650) {
    progressColor = 'bg-amber-500';
    statusColor = 'text-amber-700';
    statusText = t.statusModerate;
  }

  // Export Handlers
  const handleDownloadPng = async () => {
    if (!canRenderQr) return;
    const hiResQr = new QRCodeStyling(
      buildQrOptions({
        encodedByteString: byteString,
        size: 1024,
        type: 'canvas',
        fgColor: customization.fgColor,
        cornerColor: customization.cornerColor,
        dotStyle: customization.dotStyle,
        logoUrl: activeLogoUrl,
      })
    );
    await hiResQr.download({
      name: getDownloadBaseName(sanitizedValues),
      extension: 'png',
    });
    onShowToast(t.toastPngDownloaded);
  };

  const handleDownloadSvg = async () => {
    if (!canRenderQr || !qrInstanceRef.current) return;
    await qrInstanceRef.current.download({
      name: getDownloadBaseName(sanitizedValues),
      extension: 'svg',
    });
    onShowToast(t.toastSvgDownloaded);
  };

  const handleDownloadVcf = () => {
    if (!canRenderQr) return;
    const blob = new Blob([vcardString], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${getDownloadBaseName(sanitizedValues)}.vcf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    onShowToast(t.toastVcfDownloaded);
  };

  const handleCopyVcard = async () => {
    if (!canRenderQr) return;
    try {
      await navigator.clipboard.writeText(vcardString);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = vcardString;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    onShowToast(t.toastCopied);
  };

  return (
    <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 mb-5">
          <h2 className="text-lg font-bold text-slate-900">
            {t.previewHeading}
          </h2>
          <span
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-teal-50 text-teal-700 border border-teal-200/70"
            title="Reed-Solomon Error Correction Level H supports ~30% center logo occlusion"
          >
            {t.eccBadge}
          </span>
        </div>

        {/* QR Canvas Frame */}
        <div className="flex flex-col items-center">
          <div className="relative p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
            {/* Subtle corner scanner brackets */}
            <span className="pointer-events-none absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-teal-500/40 rounded-tl" />
            <span className="pointer-events-none absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-teal-500/40 rounded-tr" />
            <span className="pointer-events-none absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-teal-500/40 rounded-bl" />
            <span className="pointer-events-none absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-teal-500/40 rounded-br" />

            <div
              id="qrPreviewMount"
              ref={qrMountRef}
              className={`w-56 h-56 sm:w-64 sm:h-64 items-center justify-center ${
                canRenderQr ? 'flex' : 'hidden'
              }`}
            />

            {/* Empty or Capacity Exceeded Overlay */}
            {!canRenderQr && (
              <div className="w-56 h-56 sm:w-64 sm:h-64 flex flex-col items-center justify-center text-center p-4 rounded-xl bg-slate-50 border border-dashed border-slate-300">
                <svg
                  className="w-9 h-9 text-slate-400 mb-2"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                  <path d="M14 14h7v7h-7z" strokeDasharray="2 2" />
                </svg>
                <p className="text-xs font-semibold text-slate-700">
                  {!isPopulated ? t.emptyTitle : t.overLimitTitle}
                </p>
                <p className="text-[11px] text-slate-500 mt-1">
                  {!isPopulated ? t.emptyDesc : t.overLimitDesc}
                </p>
                {!isPopulated && (
                  <button
                    type="button"
                    onClick={onLoadSample}
                    className="mt-3 text-xs font-semibold text-teal-600 hover:text-teal-700 underline underline-offset-2"
                  >
                    {t.btnLoadSample}
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Required UTF-8 vCard Badge */}
          <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs font-medium text-slate-600">
            <span className="w-2 h-2 rounded-full bg-teal-500" />
            <span>vCard 3.0 &bull; UTF-8 / বাংলা সমর্থিত</span>
          </div>
        </div>

        {/* Byte / Capacity Indicator */}
        <div className="mt-5 rounded-xl bg-slate-50 border border-slate-200/80 p-3.5">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-semibold text-slate-700">
              {t.capacityLabel}
            </span>
            <span className="font-mono font-semibold text-slate-800">
              {totalBytes.toLocaleString()} /{' '}
              {MAX_QR_BYTES_LEVEL_H.toLocaleString()} bytes
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${progressColor}`}
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-1 text-[11px] text-slate-500">
            <span>{t.banglaBytesText(bnChars)}</span>
            <span className={`font-medium ${statusColor}`}>{statusText}</span>
          </div>
        </div>

        {/* Export Action Bar */}
        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            disabled={!canRenderQr}
            onClick={handleDownloadPng}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-xs sm:text-sm px-3.5 py-2.5 shadow-sm transition"
          >
            <svg
              className="w-4 h-4 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span>{t.btnDownloadPng}</span>
          </button>

          <button
            type="button"
            disabled={!canRenderQr}
            onClick={handleDownloadSvg}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed text-slate-800 font-semibold text-xs sm:text-sm px-3.5 py-2.5 transition"
          >
            <svg
              className="w-4 h-4 text-teal-600 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <path d="M12 18v-6" />
              <path d="m9 15 3 3 3-3" />
            </svg>
            <span>{t.btnDownloadSvg}</span>
          </button>

          <button
            type="button"
            disabled={!canRenderQr}
            onClick={handleDownloadVcf}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed text-slate-800 font-semibold text-xs sm:text-sm px-3.5 py-2.5 transition"
          >
            <svg
              className="w-4 h-4 text-slate-600 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <span>{t.btnDownloadVcf}</span>
          </button>

          <button
            type="button"
            disabled={!canRenderQr}
            onClick={handleCopyVcard}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed text-slate-800 font-semibold text-xs sm:text-sm px-3.5 py-2.5 transition"
          >
            <svg
              className="w-4 h-4 text-slate-600 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
            <span>{t.btnCopyVcard}</span>
          </button>
        </div>

        {/* Raw UTF-8 vCard Inspector Accordion */}
        <div className="mt-4 pt-3 border-t border-slate-100">
          <button
            type="button"
            aria-expanded={isInspectorOpen}
            aria-controls="inspectorPanel"
            onClick={() => setIsInspectorOpen((prev) => !prev)}
            className="w-full flex items-center justify-between text-xs font-medium text-slate-500 hover:text-slate-800 transition py-1"
          >
            <span>{t.inspectorToggle}</span>
            <svg
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                isInspectorOpen ? 'rotate-180' : ''
              }`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>

          {isInspectorOpen && (
            <div id="inspectorPanel" className="mt-2 space-y-2">
              <pre className="vcard-scroll text-[11px] leading-relaxed font-mono bg-slate-900 text-teal-200 rounded-xl p-3 overflow-x-auto whitespace-pre">
                {vcardString || '(Empty)'}
              </pre>
              <div className="text-[11px] font-mono text-slate-500 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 truncate">
                <span className="font-semibold text-slate-700">UTF-8 Hex: </span>
                <span>{bytes.length ? formatHexPreview(bytes) : '0x00'}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
