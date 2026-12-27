const textEncoder = new TextEncoder();

export function sanitizeValue(val) {
  return (val || '').replace(/[\r\n]+/g, ' ').trim();
}

export function sanitizeFormValues(values) {
  return Object.fromEntries(
    Object.entries(values).map(([key, value]) => [key, sanitizeValue(value)])
  );
}

export function hasContactContent(v) {
  return Boolean(
    v.nameEn ||
      v.nameBn ||
      v.titleEn ||
      v.titleBn ||
      v.orgEn ||
      v.orgBn ||
      v.addrEn ||
      v.addrBn ||
      v.phone ||
      v.email ||
      v.website
  );
}

export function buildVCard3(v) {
  const lines = ['BEGIN:VCARD', 'VERSION:3.0'];

  const nValue = v.nameBn || v.nameEn;
  const fnValue =
    v.nameBn && v.nameEn ? `${v.nameBn} (${v.nameEn})` : v.nameBn || v.nameEn;
  lines.push(`N;CHARSET=UTF-8:${nValue};;;;`);
  lines.push(`FN;CHARSET=UTF-8:${fnValue}`);

  if (v.orgBn || v.orgEn) {
    const orgValue =
      v.orgBn && v.orgEn ? `${v.orgBn} / ${v.orgEn}` : v.orgBn || v.orgEn;
    lines.push(`ORG;CHARSET=UTF-8:${orgValue}`);
  }

  if (v.titleBn || v.titleEn) {
    const titleValue =
      v.titleBn && v.titleEn
        ? `${v.titleBn} / ${v.titleEn}`
        : v.titleBn || v.titleEn;
    lines.push(`TITLE;CHARSET=UTF-8:${titleValue}`);
  }

  if (v.addrBn || v.addrEn) {
    const addrValue =
      v.addrBn && v.addrEn ? `${v.addrBn} / ${v.addrEn}` : v.addrBn || v.addrEn;
    lines.push(`ADR;TYPE=WORK;CHARSET=UTF-8:;;${addrValue};;;;`);
  }

  if (v.phone) {
    lines.push(`TEL;TYPE=CELL:${v.phone}`);
  }

  if (v.email) {
    lines.push(`EMAIL:${v.email}`);
  }

  if (v.website) {
    lines.push(`URL:${v.website}`);
  }

  lines.push('END:VCARD');
  return lines.join('\n');
}

export function toQrUtf8ByteString(utf16String) {
  const bytes = textEncoder.encode(utf16String);
  let byteString = '';
  for (let i = 0; i < bytes.length; i += 1) {
    byteString += String.fromCharCode(bytes[i]);
  }
  return { byteString, bytes };
}

export function countBanglaChars(str) {
  const matches = str.match(/[\u0980-\u09FF]/g);
  return matches ? matches.length : 0;
}

export function formatHexPreview(bytes, maxBytes = 14) {
  const slice = bytes.slice(0, maxBytes);
  const hex = Array.from(
    slice,
    (b) => '0x' + b.toString(16).toUpperCase().padStart(2, '0')
  ).join(' ');
  return bytes.length > maxBytes
    ? `${hex} ... [${bytes.length} Bytes]`
    : `${hex} [${bytes.length} Bytes]`;
}

export function getDownloadBaseName(v) {
  const raw = (v.nameEn || v.nameBn || 'bilingual-vcard')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '');
  return `${raw || 'bilingual-vcard'}-qr`;
}

export function buildQrOptions({
  encodedByteString,
  size = 280,
  type = 'svg',
  fgColor,
  cornerColor,
  dotStyle,
  logoUrl,
}) {
  return {
    width: size,
    height: size,
    type,
    data: encodedByteString,
    margin: 4,
    image: logoUrl,
    qrOptions: {
      typeNumber: 0,
      mode: 'Byte',
      errorCorrectionLevel: 'H',
    },
    dotsOptions: {
      color: fgColor,
      type: dotStyle,
    },
    cornersSquareOptions: {
      color: cornerColor,
      type: dotStyle === 'square' ? 'square' : 'extra-rounded',
    },
    cornersDotOptions: {
      color: cornerColor,
      type: dotStyle === 'square' ? 'square' : 'dot',
    },
    backgroundOptions: {
      color: '#ffffff',
    },
    imageOptions: {
      crossOrigin: 'anonymous',
      margin: 6,
      imageSize: 0.34,
      hideBackgroundDots: true,
      saveAsBlob: true,
    },
  };
}
