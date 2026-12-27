import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  DEFAULT_CUSTOMIZATION,
  DEFAULT_DATA,
  EMPTY_DATA,
  I18N,
} from './constants/i18n';
import {
  buildVCard3,
  hasContactContent,
  sanitizeFormValues,
  toQrUtf8ByteString,
} from './utils/vcard';
import Header from './components/Header';
import ContactForm from './components/ContactForm';
import QrPreviewPanel from './components/QrPreviewPanel';
import Footer from './components/Footer';
import Toast from './components/Toast';

export default function App() {
  const [lang, setLang] = useState('en');
  const [formValues, setFormValues] = useState(DEFAULT_DATA);
  const [customization, setCustomization] = useState(DEFAULT_CUSTOMIZATION);
  const [customLogoDataUrl, setCustomLogoDataUrl] = useState(null);
  const [renderTrigger, setRenderTrigger] = useState(0);

  const [toast, setToast] = useState({ visible: false, message: '' });
  const toastTimerRef = useRef(null);

  const t = I18N[lang];

  useEffect(() => {
    document.documentElement.lang = lang === 'bn' ? 'bn' : 'en';
  }, [lang]);

  useEffect(() => {
    return () => clearTimeout(toastTimerRef.current);
  }, []);

  const showToast = useCallback((message) => {
    setToast({ visible: true, message });
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2600);
  }, []);

  const sanitizedValues = useMemo(
    () => sanitizeFormValues(formValues),
    [formValues]
  );

  const isPopulated = useMemo(
    () => hasContactContent(sanitizedValues),
    [sanitizedValues]
  );

  const vcardString = useMemo(
    () => (isPopulated ? buildVCard3(sanitizedValues) : ''),
    [isPopulated, sanitizedValues]
  );

  const { byteString, bytes } = useMemo(
    () => toQrUtf8ByteString(vcardString),
    [vcardString]
  );

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'bn' : 'en'));
  };

  const handleFieldChange = (field, value) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
  };

  const handleCustomChange = (field, value) => {
    setCustomization((prev) => ({ ...prev, [field]: value }));
  };

  const handleLogoUpload = (dataUrl) => {
    setCustomLogoDataUrl(dataUrl);
    setCustomization((prev) => ({ ...prev, includeLogo: true }));
    showToast(t.toastLogoUploaded);
  };

  const handleRemoveLogo = () => {
    setCustomLogoDataUrl(null);
    showToast(t.toastLogoRemoved);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setRenderTrigger((n) => n + 1);
    showToast(t.toastGenerated);
  };

  const handleReset = () => {
    setFormValues(EMPTY_DATA);
    setCustomLogoDataUrl(null);
    setCustomization(DEFAULT_CUSTOMIZATION);
    showToast(t.toastReset);
  };

  const handleLoadSample = () => {
    setFormValues(DEFAULT_DATA);
    showToast(t.toastSampleLoaded);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header lang={lang} t={t} onToggleLang={handleToggleLang} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <ContactForm
            t={t}
            formValues={formValues}
            onFieldChange={handleFieldChange}
            customization={customization}
            onCustomChange={handleCustomChange}
            customLogoDataUrl={customLogoDataUrl}
            onLogoUpload={handleLogoUpload}
            onRemoveLogo={handleRemoveLogo}
            onSubmit={handleSubmit}
            onReset={handleReset}
          />

          <QrPreviewPanel
            t={t}
            sanitizedValues={sanitizedValues}
            customization={customization}
            customLogoDataUrl={customLogoDataUrl}
            vcardString={vcardString}
            byteString={byteString}
            bytes={bytes}
            isPopulated={isPopulated}
            onLoadSample={handleLoadSample}
            onShowToast={showToast}
            renderTrigger={renderTrigger}
          />
        </div>
      </main>

      <Footer t={t} />
      <Toast visible={toast.visible} message={toast.message} />
    </div>
  );
}
