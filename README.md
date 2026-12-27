<div align="center">

# 📇 Bilingual vCard QR Generator
### দ্বিভাষিক ভিকার্ড কিউআর জেনারেটর

A modern, responsive **Bangla & English** digital contact card generator built with **React**, **Vite**, and **Tailwind CSS**, featuring true **UTF-8 Byte-mode QR encoding** for seamless smartphone contact scanning.

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![vCard 3.0](https://img.shields.io/badge/vCard-3.0_UTF--8-0D9488?style=for-the-badge)](#)

</div>

---

## ✨ Key Features

- **🌐 Full Bilingual UI (EN / বাংলা):** Instant toggle between English and Bangla interfaces using `Inter` and `Noto Sans Bengali` typography.
- **📱 True UTF-8 vCard 3.0 Encoding:** Encodes Bangla and English fields (`N`, `FN`, `ORG`, `TITLE`, `ADR`, `TEL`, `EMAIL`, `URL`) using raw UTF-8 bytes in QR `Byte` mode so iOS and Android cameras import Bangla text accurately.
- **🎨 Live QR Customization:** Customize foreground color, corner dot color, and dot shapes (`Rounded`, `Classic Square`, `Circular Dots`, `Classy Rounded`).
- **🖼️ Center Logo Support:** Includes a crisp default vector emblem or lets you upload your own logo/profile photo with **Level H (~30%) Error Correction**.
- **📊 Real-Time UTF-8 Byte Capacity Meter:** Tracks byte usage against the **1,273-byte** Level H limit and displays Bangla character counts (3 bytes/char).
- **💾 Multi-Format Export:**
  - High-resolution **PNG** (`1024×1024`)
  - Scalable vector **SVG**
  - Standard UTF-8 **`.vcf`** contact file
  - One-click **Copy vCard Data**
- **🔍 Raw Payload Inspector:** Inspect the generated vCard 3.0 text and UTF-8 hex byte preview in real time.

---

## 🛠️ Tech Stack

| Technology | Purpose |
| :--- | :--- |
| **React 18** | Component-based UI & state management |
| **Vite** | Fast development server & optimized production bundling |
| **Tailwind CSS** | Responsive split-screen layout & modern styling |
| **qr-code-styling** | Custom-styled QR generation (`SVG` & `Canvas` exports) |

---

## 📁 Project Structure

```text
bilingual-vcard-qr/
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── constants/
    │   └── i18n.js
    ├── utils/
    │   └── vcard.js
    └── components/
        ├── Header.jsx
        ├── ContactForm.jsx
        ├── QrPreviewPanel.jsx
        ├── Footer.jsx
        └── Toast.jsx