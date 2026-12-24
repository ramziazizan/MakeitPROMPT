<div align="center">
  <img src="./public/branding/og-banner.jpg" alt="MakeitPROMPT Banner" width="100%" />

  <br /><br />

  <img src="./public/branding/logo-horizontal.jpg" alt="makeitPROMPT Logo" width="280" />

  <br /><br />

  <p>
    <strong>Ideas In. Specs Out.</strong> — Universal AI Spec Pack Generator for AI Coding Agents.
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-18-1E2429?style=flat-square&logo=react&logoColor=F5DEB3" alt="React 18" />
    <img src="https://img.shields.io/badge/Vite-6-1E2429?style=flat-square&logo=vite&logoColor=F5DEB3" alt="Vite 6" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-4-1E2429?style=flat-square&logo=tailwindcss&logoColor=F5DEB3" alt="Tailwind CSS 4" />
    <img src="https://img.shields.io/badge/BYOK-100%25_Client--Side-F5DEB3?style=flat-square&labelColor=1E2429" alt="BYOK 100% Client-Side" />
    <img src="https://img.shields.io/badge/License-MIT-F5DEB3?style=flat-square&labelColor=1E2429" alt="License MIT" />
  </p>

  <p>
    <a href="#quick-start">Live Demo</a> &bull;
    <a href="#key-features">Features</a> &bull;
    <a href="#quick-start">Quick Start</a> &bull;
    <a href="#security--privacy">Security</a>
  </p>
</div>

---

## Overview

**MakeitPROMPT** menjembatani jarak antara ide proyek mentah dan implementasi kode. Dalam satu alur kerja di browser, aplikasi ini mengompilasi deskripsi ide, pilihan tech stack, dan target AI coding agent menjadi paket dokumentasi teknis terstruktur yang siap dibaca oleh agent maupun tim engineer:

- **`prd.md`** — Problem statement, target pengguna, user stories, fitur MVP, dan batasan scope.
- **`arsitektur.md`** — Arsitektur sistem, diagram ASCII, tabel tech stack, alur data, serta skema data/endpoint.
- **`structure.md`** — Struktur direktori proyek lengkap sesuai stack yang dipilih.
- **`AGENT.md`** — Aturan coding, konvensi penamaan, rencana eksekusi bertahap, dan Definition of Done yang dioptimalkan untuk AI coding agent pilihan Anda.

---

## Key Features

| Feature | Description |
| :--- | :--- |
| **100% Client-Side & BYOK** | Bring Your Own Key — tanpa server perantara, tanpa biaya langganan. Mendukung Google Gemini dan endpoint OpenAI-Compatible, dengan API key tersimpan aman di `localStorage` browser. |
| **Universal Tech Stack** | Cakupan lintas domain dengan live search dan tab kategori: Frontend, Backend, Mobile/Desktop, Database/Vector DB, AI/Data, IoT, Game Dev, DevOps, hingga Testing. |
| **Smart Project Presets** | Auto-select kombinasi tech stack berdasarkan tipe proyek seperti SaaS, E-Commerce, Mobile, AI Agent, IoT, CLI, Game 3D, dan lainnya. |
| **25+ AI Coding Agents** | Menghasilkan instruksi `AGENT.md` yang disesuaikan untuk Antigravity, Cursor, Claude Code, GitHub Copilot, Cline, Roo Code, Windsurf, Opencode, Aider, dan lainnya. |
| **Markdown Preview & Raw Viewer** | Beralih instan antara tampilan rendered Markdown (`remark-gfm`) dan raw source, lengkap dengan tombol **Copy File**. |
| **One-Click ZIP Export** | Kemas dan unduh seluruh file spesifikasi yang dihasilkan ke dalam satu arsip `.zip` langsung dari browser. |

---

## Tech Stack

- **Framework**: React 18 & Vite 6
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React (`lucide-react`)
- **Markdown**: React-Markdown & Remark-GFM
- **Packaging**: JSZip & FileSaver

---

## Quick Start

Pastikan **Node.js** (v18+ disarankan) dan **npm** sudah terinstal.

```bash
# 1. Clone repository
git clone https://github.com/ramziazizan/MakeitPROMPT.git
cd MakeitPROMPT

# 2. Instal dependensi
npm install

# 3. Jalankan development server
npm run dev
```

Untuk membuat dan menguji build produksi secara lokal:

```bash
npm run build
npm run preview
```

---

## How to Use (BYOK Flow)

1. **Dapatkan API Key** — Jika belum punya, Anda dapat membuat API key **Google Gemini gratis** (Free Tier tanpa kartu kredit) melalui [Google AI Studio](https://aistudio.google.com/apikey), atau gunakan API key dari provider OpenAI-Compatible lainnya.
2. **Konfigurasi API Settings** — Klik tombol **API Settings** di pojok kanan atas, pilih provider (`Google Gemini` atau `OpenAI-Compatible`), tempel API key Anda, lalu klik **Simpan**.
3. **Susun Spesifikasi** — Tulis ide proyek mentah, pilih preset tipe proyek atau cari tech stack secara manual, tentukan target AI coding agent, dan centang file output yang dibutuhkan.
4. **Generate & Export** — Klik **Generate Spec Pack**, tinjau hasilnya melalui mode **Preview** atau **Raw**, salin per file, atau klik **Download ZIP** untuk langsung dipakai di repository proyek Anda.

---

## Security & Privacy

- **Zero Server Storage**: MakeitPROMPT berjalan 100% di sisi klien (browser). API key Anda disimpan lokal di `localStorage` browser dan **tidak pernah dikirim ke server mana pun** selain langsung ke endpoint provider LLM yang Anda pilih.
- **No Hardcoded Secrets**: Tidak ada API key, token, atau kredensial yang di-hardcode di dalam repositori.
- **Full Control**: Anda dapat melihat, memperbarui, atau menghapus API key kapan saja lewat tombol **Hapus Key** di modal **API Settings**.
- **Transparent Error Handling**: Jika kuota atau rate limit tercapai (**HTTP 429**), aplikasi menampilkan pesan error yang jelas tanpa melakukan fallback ke data dummy atau mock.

---

## Contributing & License

Kontribusi, laporan bug, dan saran fitur baru sangat terbuka. Silakan buat **Issue** atau kirimkan **Pull Request** dengan perubahan yang rapi dan terfokus.

Didistribusikan di bawah lisensi **MIT**. Lihat atau tambahkan file `LICENSE` di repository untuk detail lengkap.
