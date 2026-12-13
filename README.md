# Morotanjek Web

Website modern untuk Jalan Morotanjek, RT 2 RW 13, Purwoasri, Singosari, Malang.

## 🚀 Stack

- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS 4
- **Animation:** Framer Motion
- **Icons:** Lucide React
- **Language:** TypeScript

## 📁 Struktur Project

```
morotanjek-web/
├── app/
│   ├── layout.tsx          # Root layout dengan navbar & footer
│   ├── page.tsx            # Homepage
│   ├── acara/
│   │   └── 17-agustus/
│   │       └── page.tsx    # Detail acara 17 Agustus
│   └── globals.css         # Global styles & Tailwind
├── components/
│   ├── Navbar.tsx          # Navigation dengan dark mode
│   ├── Hero.tsx            # Hero section homepage
│   ├── About.tsx           # About/Profil section
│   ├── EventPreview.tsx    # Event showcase
│   ├── Testimonial.tsx     # Testimonial section
│   └── Footer.tsx          # Footer
├── lib/
│   └── cn.ts               # Utility functions
├── styles/
└── public/
```

## ⚡ Getting Started

### Prerequisites
- Node.js 18+
- npm atau yarn

### Installation

```bash
cd morotanjek-web
npm install
```

### Development

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000)

### Build & Deploy

```bash
npm run build
npm run start
```

## 🎨 Features

- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Dark/Light mode dengan auto-detect
- ✅ Smooth animations (Framer Motion)
- ✅ SEO optimized
- ✅ Glass morphism UI
- ✅ Modern gradient design
- ✅ Fast performance
- ✅ TypeScript type-safe

## 📄 Pages

- **/** - Homepage dengan hero, about, event preview, testimonial
- **/acara/17-agustus** - Detail acara 17 Agustus dengan rangkaian kegiatan

## 🛠️ Customization

### Edit konten:
- Ubah text di components (Hero.tsx, About.tsx, dll)
- Tambah/edit events di EventPreview.tsx
- Update kontak di Footer.tsx

### Edit styling:
- Colors di `tailwind.config.ts`
- Global styles di `app/globals.css`

## 🚀 Deploy

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# Drag & drop `out` folder to Netlify
```

## 📝 License

MIT - Bebas digunakan untuk keperluan pribadi & komersial

## 🤝 Kontribusi

Silakan buka issue atau PR untuk perbaikan & saran

---

Made with ❤️ for Jl. Morotanjek Community
