<div align="center">

# 📇 Bilingual vCard QR Generator

A modern, responsive **Bangla & English** digital contact card generator built with **React**, **Vite**, and **Tailwind CSS**, featuring true **UTF-8 Byte-mode QR encoding** for seamless smartphone contact scanning.

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![vCard 3.0](https://img.shields.io/badge/vCard-3.0_UTF--8-0D9488?style=for-the-badge)](#)

[Live Demo](https://bilingual-v-card-qr-generator.vercel.app/) · [Report Bug](https://github.com/YOUR_USERNAME/bilingual-vcard-qr/issues) · [Portfolio](https://hadiuzzamansohan.pages.dev/)

</div>

---

## ✨ Key Features

- **🌐 Instant Bilingual UI (EN / বাংলা):** Switch effortlessly between English and Bangla interfaces with clean `Inter` and `Noto Sans Bengali` typography.
- **📱 True UTF-8 vCard 3.0 Encoding:** Encodes dual-language contact fields (`N`, `FN`, `ORG`, `TITLE`, `ADR`, `TEL`, `EMAIL`, `URL`) using raw UTF-8 bytes in QR `Byte` mode so Android and iOS cameras import Bangla text without garbled characters.
- **🎨 Live QR Customization:** Customize QR foreground color, corner dot color, and module styles (`Rounded`, `Classic Square`, `Circular Dots`, `Classy Rounded`).
- **🖼️ Center Logo / Photo Support:** Includes a crisp default vector emblem or lets you upload your own logo or profile photo, protected by **Error Correction Level H (~30%)**.
- **📊 Real-Time UTF-8 Byte Capacity Meter:** Tracks exact UTF-8 payload size against the **1,273-byte** Level H QR limit and displays Bangla character counts (3 bytes/char).
- **💾 Multi-Format Export:**
  - High-resolution **PNG** (`1024 × 1024`)
  - Scalable vector **SVG**
  - Standard UTF-8 **`.vcf`** contact file
  - One-click **Copy vCard Data**
- **🔍 Raw Payload Inspector:** Inspect the live generated vCard 3.0 payload and UTF-8 hex byte preview anytime.

---

## 🛠️ Tech Stack

| Technology | Purpose |
| :--- | :--- |
| **React 18** | Modular UI components & reactive state management |
| **Vite** | Lightning-fast dev server & optimized production builds |
| **Tailwind CSS** | Responsive split-screen layout & utility-first styling |
| **qr-code-styling** | Custom QR rendering with logos, colors & PNG/SVG exports |

---

## 📁 Project Structure

```text
bilingual-vcard-qr/
├── .gitignore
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
```

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/bilingual-vcard-qr.git
cd bilingual-vcard-qr
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### 4. Build for production
```bash
npm run build
```
The production-ready static files will be generated in the `dist/` directory.

---

## ☁️ Deploying to Vercel

1. Push your repository to **GitHub**.
2. Go to **[Vercel](https://vercel.com)** and click **Add New → Project**.
3. Import your `bilingual-vcard-qr` repository.
4. Vercel auto-detects **Vite**:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy** — future `git push` updates will redeploy automatically.

---

## 👨‍💻 Developer Information

| Field | Details |
| :--- | :--- |
| **Name** | **Md. Hadiuzzaman (Sohan)** |
| **Portfolio** | [https://hadiuzzamansohan.pages.dev/](https://hadiuzzamansohan.pages.dev/) |
| **WhatsApp** | [01859650372](https://wa.me/8801859650372) |

[![Portfolio](https://img.shields.io/badge/Portfolio-hadiuzzamansohan.pages.dev-0D9488?style=for-the-badge&logo=googlechrome&logoColor=white)](https://hadiuzzamansohan.pages.dev/)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-01859650372-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/8801859650372)

---

<div align="center">
  <sub>Made with ❤️ by <strong>Md. Hadiuzzaman (Sohan)</strong></sub>
</div>
