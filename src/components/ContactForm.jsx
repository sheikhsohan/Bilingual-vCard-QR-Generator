import React, { useRef, useState } from 'react';
import { DEFAULT_LOGO_DATA_URL } from '../constants/i18n';

export default function ContactForm({
  t,
  formValues,
  onFieldChange,
  customization,
  onCustomChange,
  customLogoDataUrl,
  onLogoUpload,
  onRemoveLogo,
  onSubmit,
  onReset,
}) {
  const [isCustomOpen, setIsCustomOpen] = useState(true);
  const fileInputRef = useRef(null);

  const logoPreviewSrc = customLogoDataUrl || DEFAULT_LOGO_DATA_URL;
  let logoStatusText = t.logoDisabledNote;
  if (customization.includeLogo) {
    logoStatusText = customLogoDataUrl ? t.logoCustomNote : t.logoDefaultNote;
  }

  const handleFileChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      onLogoUpload(ev.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveLogoClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    onRemoveLogo();
  };

  const handleResetClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    onReset();
  };

  const inputClass =
    'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20 transition';

  return (
    <section className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-7">
      <div className="border-b border-slate-100 pb-4 mb-6">
        <h2 className="text-xl font-bold text-slate-900">{t.formHeading}</h2>
        <p className="text-sm text-slate-500 mt-1">{t.formSubheading}</p>
      </div>

      <form onSubmit={onSubmit} className="space-y-5" noValidate>
        {/* Paired Input: Full Name */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="nameEn"
              className="flex items-center justify-between text-sm font-medium text-slate-700 mb-1.5"
            >
              <span>{t.labelNameEn}</span>
              <span className="text-[11px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                EN
              </span>
            </label>
            <input
              type="text"
              id="nameEn"
              name="nameEn"
              value={formValues.nameEn}
              onChange={(e) => onFieldChange('nameEn', e.target.value)}
              placeholder={t.placeholders.nameEn}
              className={inputClass}
            />
          </div>
          <div>
            <label
              htmlFor="nameBn"
              className="flex items-center justify-between text-sm font-medium text-slate-700 mb-1.5"
            >
              <span>{t.labelNameBn}</span>
              <span className="text-[11px] font-semibold px-1.5 py-0.5 rounded bg-teal-50 text-teal-700">
                বাংলা
              </span>
            </label>
            <input
              type="text"
              id="nameBn"
              name="nameBn"
              value={formValues.nameBn}
              onChange={(e) => onFieldChange('nameBn', e.target.value)}
              placeholder={t.placeholders.nameBn}
              className={inputClass}
            />
          </div>
        </div>

        {/* Paired Input: Designation / Job Title */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="titleEn"
              className="flex items-center justify-between text-sm font-medium text-slate-700 mb-1.5"
            >
              <span>{t.labelTitleEn}</span>
              <span className="text-[11px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                EN
              </span>
            </label>
            <input
              type="text"
              id="titleEn"
              name="titleEn"
              value={formValues.titleEn}
              onChange={(e) => onFieldChange('titleEn', e.target.value)}
              placeholder={t.placeholders.titleEn}
              className={inputClass}
            />
          </div>
          <div>
            <label
              htmlFor="titleBn"
              className="flex items-center justify-between text-sm font-medium text-slate-700 mb-1.5"
            >
              <span>{t.labelTitleBn}</span>
              <span className="text-[11px] font-semibold px-1.5 py-0.5 rounded bg-teal-50 text-teal-700">
                বাংলা
              </span>
            </label>
            <input
              type="text"
              id="titleBn"
              name="titleBn"
              value={formValues.titleBn}
              onChange={(e) => onFieldChange('titleBn', e.target.value)}
              placeholder={t.placeholders.titleBn}
              className={inputClass}
            />
          </div>
        </div>

        {/* Paired Input: Organization / Company */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="orgEn"
              className="flex items-center justify-between text-sm font-medium text-slate-700 mb-1.5"
            >
              <span>{t.labelOrgEn}</span>
              <span className="text-[11px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                EN
              </span>
            </label>
            <input
              type="text"
              id="orgEn"
              name="orgEn"
              value={formValues.orgEn}
              onChange={(e) => onFieldChange('orgEn', e.target.value)}
              placeholder={t.placeholders.orgEn}
              className={inputClass}
            />
          </div>
          <div>
            <label
              htmlFor="orgBn"
              className="flex items-center justify-between text-sm font-medium text-slate-700 mb-1.5"
            >
              <span>{t.labelOrgBn}</span>
              <span className="text-[11px] font-semibold px-1.5 py-0.5 rounded bg-teal-50 text-teal-700">
                বাংলা
              </span>
            </label>
            <input
              type="text"
              id="orgBn"
              name="orgBn"
              value={formValues.orgBn}
              onChange={(e) => onFieldChange('orgBn', e.target.value)}
              placeholder={t.placeholders.orgBn}
              className={inputClass}
            />
          </div>
        </div>

        {/* Paired Input: Address / Location */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="addrEn"
              className="flex items-center justify-between text-sm font-medium text-slate-700 mb-1.5"
            >
              <span>{t.labelAddrEn}</span>
              <span className="text-[11px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                EN
              </span>
            </label>
            <input
              type="text"
              id="addrEn"
              name="addrEn"
              value={formValues.addrEn}
              onChange={(e) => onFieldChange('addrEn', e.target.value)}
              placeholder={t.placeholders.addrEn}
              className={inputClass}
            />
          </div>
          <div>
            <label
              htmlFor="addrBn"
              className="flex items-center justify-between text-sm font-medium text-slate-700 mb-1.5"
            >
              <span>{t.labelAddrBn}</span>
              <span className="text-[11px] font-semibold px-1.5 py-0.5 rounded bg-teal-50 text-teal-700">
                বাংলা
              </span>
            </label>
            <input
              type="text"
              id="addrBn"
              name="addrBn"
              value={formValues.addrBn}
              onChange={(e) => onFieldChange('addrBn', e.target.value)}
              placeholder={t.placeholders.addrBn}
              className={inputClass}
            />
          </div>
        </div>

        {/* Shared Contact Fields: Phone & Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              {t.labelPhone}
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formValues.phone}
              onChange={(e) => onFieldChange('phone', e.target.value)}
              placeholder={t.placeholders.phone}
              className={inputClass}
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              {t.labelEmail}
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formValues.email}
              onChange={(e) => onFieldChange('email', e.target.value)}
              placeholder={t.placeholders.email}
              className={inputClass}
            />
          </div>
        </div>

        {/* Shared Contact Field: Website URL */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label
              htmlFor="website"
              className="block text-sm font-medium text-slate-700"
            >
              {t.labelWebsite}
            </label>
            <span className="text-xs text-slate-400">{t.optionalTag}</span>
          </div>
          <input
            type="url"
            id="website"
            name="website"
            value={formValues.website}
            onChange={(e) => onFieldChange('website', e.target.value)}
            placeholder={t.placeholders.website}
            className={inputClass}
          />
        </div>

        {/* Customization & Center Logo Accordion */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 overflow-hidden">
          <button
            type="button"
            aria-expanded={isCustomOpen}
            aria-controls="customAccordionPanel"
            onClick={() => setIsCustomOpen((prev) => !prev)}
            className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-slate-100/70 transition focus:outline-none"
          >
            <div className="flex items-center gap-2.5">
              <svg
                className="w-4 h-4 text-teal-600"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
                <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
                <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
                <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
                <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
              </svg>
              <span className="text-sm font-semibold text-slate-800">
                {t.customSectionTitle}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span
                className="w-3.5 h-3.5 rounded-full border border-slate-300"
                style={{ backgroundColor: customization.fgColor }}
              />
              <span
                className="w-3.5 h-3.5 rounded-full border border-slate-300"
                style={{ backgroundColor: customization.cornerColor }}
              />
              <svg
                className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${
                  isCustomOpen ? 'rotate-180' : ''
                }`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </div>
          </button>

          {isCustomOpen && (
            <div
              id="customAccordionPanel"
              className="px-4 pb-4 pt-2 border-t border-slate-200/80 space-y-4"
            >
              {/* Colors & Dot Shape */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div>
                  <label
                    htmlFor="fgColor"
                    className="block text-xs font-medium text-slate-600 mb-1.5"
                  >
                    {t.labelFgColor}
                  </label>
                  <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5">
                    <input
                      type="color"
                      id="fgColor"
                      value={customization.fgColor}
                      onChange={(e) => onCustomChange('fgColor', e.target.value)}
                      className="w-7 h-7 rounded cursor-pointer border-0 bg-transparent p-0"
                    />
                    <span className="text-xs font-mono text-slate-700 uppercase">
                      {customization.fgColor}
                    </span>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cornerColor"
                    className="block text-xs font-medium text-slate-600 mb-1.5"
                  >
                    {t.labelCornerColor}
                  </label>
                  <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5">
                    <input
                      type="color"
                      id="cornerColor"
                      value={customization.cornerColor}
                      onChange={(e) =>
                        onCustomChange('cornerColor', e.target.value)
                      }
                      className="w-7 h-7 rounded cursor-pointer border-0 bg-transparent p-0"
                    />
                    <span className="text-xs font-mono text-slate-700 uppercase">
                      {customization.cornerColor}
                    </span>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="dotStyle"
                    className="block text-xs font-medium text-slate-600 mb-1.5"
                  >
                    {t.labelDotStyle}
                  </label>
                  <select
                    id="dotStyle"
                    value={customization.dotStyle}
                    onChange={(e) => onCustomChange('dotStyle', e.target.value)}
                    className="w-full h-[40px] rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                  >
                    <option value="rounded">{t.dotRounded}</option>
                    <option value="square">{t.dotSquare}</option>
                    <option value="dots">{t.dotDots}</option>
                    <option value="classy-rounded">{t.dotClassy}</option>
                  </select>
                </div>
              </div>

              {/* Center Logo / Photo Upload */}
              <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-center overflow-hidden shrink-0">
                      <img
                        src={logoPreviewSrc}
                        alt="Center logo preview"
                        className={`w-8 h-8 object-contain transition-opacity ${
                          customization.includeLogo ? '' : 'opacity-40'
                        }`}
                      />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-800">
                        {t.labelCenterLogo}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {logoStatusText}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <label
                      htmlFor="logoUpload"
                      className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700 transition"
                    >
                      <svg
                        className="w-3.5 h-3.5 text-teal-600"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="17 8 12 3 7 8" />
                        <line x1="12" y1="3" x2="12" y2="15" />
                      </svg>
                      <span>{t.btnUploadLogo}</span>
                    </label>
                    <input
                      ref={fileInputRef}
                      type="file"
                      id="logoUpload"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />

                    {customLogoDataUrl && (
                      <button
                        type="button"
                        onClick={handleRemoveLogoClick}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-xs font-medium text-rose-700 transition"
                      >
                        {t.btnRemoveLogo}
                      </button>
                    )}
                  </div>
                </div>

                <label className="inline-flex items-center gap-2 cursor-pointer select-none pt-1">
                  <input
                    type="checkbox"
                    checked={customization.includeLogo}
                    onChange={(e) =>
                      onCustomChange('includeLogo', e.target.checked)
                    }
                    className="w-4 h-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
                  />
                  <span className="text-xs font-medium text-slate-700">
                    {t.labelIncludeLogo}
                  </span>
                </label>
              </div>
            </div>
          )}
        </div>

        {/* Form Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            type="submit"
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 hover:bg-teal-700 active:bg-teal-800 text-white font-semibold text-sm px-5 py-3 shadow-sm transition focus:outline-none focus:ring-2 focus:ring-teal-500/40"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
            >
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
              <path d="M14 14h3v3h-3z" />
              <path d="M17 20h4v-4" />
            </svg>
            <span>{t.btnGenerate}</span>
          </button>

          <button
            type="button"
            onClick={handleResetClick}
            className="sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-medium text-sm px-5 py-3 transition focus:outline-none focus:ring-2 focus:ring-slate-300"
          >
            <svg
              className="w-4 h-4 text-slate-500"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            <span>{t.btnReset}</span>
          </button>
        </div>
      </form>
    </section>
  );
}
