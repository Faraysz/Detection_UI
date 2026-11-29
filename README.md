<div align="center">

# 🤖 Detection UI

**Antarmuka Pengguna Modern untuk AI Detection — Cepat, Intuitif, dan Bertenaga AI**

[![React](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-Next%20Gen%20Build-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Gemini API](https://img.shields.io/badge/Gemini%20API-AI%20Powered-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)](https://ai.google.dev/)
[![Design](https://img.shields.io/badge/Designed%20by-Stitch%20by%20Google-4285F4?style=for-the-badge)](https://stitch.withgoogle.com/)

</div>

---

## 🎯 Tentang Proyek Ini

**Detection UI** adalah antarmuka pengguna (UI) modern yang dirancang khusus untuk aplikasi **AI Detection** (pendeteksian berbasis kecerdasan buatan). Proyek ini bertujuan untuk menyediakan pengalaman pengguna yang mulus, bersih, dan responsif dalam berinteraksi dengan model AI.

Dibangun menggunakan **React.js** dan **TypeScript** dengan *bundler* **Vite** untuk performa pengembangan yang sangat cepat. Desain antarmuka dibuat menggunakan **Stitch by Google**, memastikan estetika yang modern dan mengikuti pedoman desain terkini. Di balik layar, aplikasi ini terintegrasi dengan **Gemini API** untuk memproses permintaan AI secara real-time.

---

## ✨ Fitur Utama

| Fitur | Deskripsi |
|---------|-------------|
| 🎨 **Desain Modern (Stitch by Google)** | Antarmuka yang bersih, intuitif, dan estetis, dirancang menggunakan tools desain terbaru dari Google. |
| ⚡ **Lightning Fast (Vite + React)** | Pengalaman *hot-reload* yang instan dan performa produksi yang optimal. |
| 🤖 **Integrasi Gemini API** | Terhubung langsung dengan model AI Google Gemini untuk analisis dan deteksi cerdas. |
| 🛡️ **Type-Safe (TypeScript)** | 99% kodebase ditulis dalam TypeScript, memastikan kode yang lebih bersih dan minim *bug*. |
| 📱 **Fully Responsive** | Tampilan yang beradaptasi dengan sempurna di perangkat desktop, tablet, maupun mobile. |

---

## 🛠️ Tech Stack

- **Frontend Framework**: [React.js](https://react.dev/)
- **Bahasa Pemrograman**: [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **AI Backend**: [Google Gemini API](https://ai.google.dev/)
- **UI/UX Design**: [Stitch by Google](https://stitch.withgoogle.com/)

---

## 📂 Struktur Proyek

```text
Detection_UI/
├── src/                    # Kode sumber utama React & TypeScript
│   ├── components/         # Komponen UI modular
│   ├── hooks/              # Custom React hooks
│   └── App.tsx             # Root component aplikasi
├── public/                 # Aset statis (favicon, gambar)
├── .env.example            # Template variabel lingkungan (API Key)
├── server.ts               # Konfigurasi server (jika ada backend lokal)
├── metadata.json           # Metadata aplikasi untuk AI Studio
├── index.html              # Entry point HTML
├── vite.config.ts          # Konfigurasi Vite
├── tsconfig.json           # Konfigurasi TypeScript
├── package.json            # Dependensi dan skrip npm
└── Implementation of IndoRoBERTa to Improve.pdf # Dokumen riset referensi (NLP/Detection)
