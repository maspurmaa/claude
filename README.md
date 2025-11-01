# Website Company Profile - Jasa Dokumentasi

Website company profile modern untuk jasa dokumentasi foto dan video profesional, dibangun dengan Next.js 15, React 19, TypeScript, dan Tailwind CSS.

## Fitur 🙏

- **Halaman Beranda**: Hero section, preview layanan, testimoni klien, dan portofolio
- **Tentang Kami**: Cerita perusahaan, nilai-nilai, statistik, dan tim profesional
- **Layanan**: Daftar lengkap layanan dengan paket harga yang detail
- **Portofolio**: Galeri proyek dengan filter berdasarkan kategori
- **Kontak**: Form kontak, informasi kontak lengkap, dan peta lokasi
- **Responsive Design**: Tampilan optimal di semua perangkat (desktop, tablet, mobile)
- **Modern UI/UX**: Interface yang menarik dan user-friendly

## Teknologi

- **Framework**: Next.js 15 (App Router)
- **UI Library**: React 19
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Image Optimization**: Next.js Image Component

## Struktur Proyek

```
website-dokumentasi/
├── app/                      # App Router Pages
│   ├── about/               # Halaman Tentang Kami
│   ├── contact/             # Halaman Kontak
│   ├── portfolio/           # Halaman Portofolio
│   ├── services/            # Halaman Layanan
│   ├── layout.tsx           # Root Layout
│   ├── page.tsx             # Halaman Beranda
│   └── globals.css          # Global Styles
├── components/              # Reusable Components
│   ├── Header.tsx           # Komponen Header/Navigasi
│   ├── Footer.tsx           # Komponen Footer
│   ├── ServiceCard.tsx      # Kartu Layanan
│   ├── Testimonial.tsx      # Kartu Testimoni
│   └── PortfolioItem.tsx    # Item Portofolio
├── public/                  # Static Assets
│   └── assets/
│       ├── images/          # Gambar
│       └── css/             # CSS tambahan
├── next.config.ts           # Konfigurasi Next.js
├── tailwind.config.ts       # Konfigurasi Tailwind
├── tsconfig.json            # Konfigurasi TypeScript
└── package.json             # Dependencies

```

## Instalasi

1. **Clone atau ekstrak proyek ini**

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Jalankan development server**:

   ```bash
   npm run dev
   ```

4. **Buka browser** dan akses:
   ```
   http://localhost:3000
   ```

## Perintah Tersedia

- `npm run dev` - Menjalankan development server
- `npm run build` - Build proyek untuk production
- `npm run start` - Menjalankan production server
- `npm run lint` - Menjalankan ESLint

## Kustomisasi

### Mengubah Konten

1. **Informasi Perusahaan**: Edit komponen di folder `components/`
2. **Warna Brand**: Ubah konfigurasi di `tailwind.config.ts`
3. **Logo**: Ganti dengan logo Anda di komponen `Header.tsx`
4. **Gambar**: Tambahkan gambar Anda di folder `public/assets/images/`

### Mengganti Gambar dari Unsplash

Saat ini website menggunakan gambar placeholder dari Unsplash. Untuk menggunakan gambar sendiri:

1. Simpan gambar di `public/assets/images/`
2. Update path di komponen yang menggunakan `Image` component
3. Contoh: Ubah `src="https://images.unsplash.com/..."` menjadi `src="/assets/images/nama-file.jpg"`

### Mengaktifkan Form Kontak

Form kontak saat ini hanya simulasi. Untuk mengaktifkan:

1. Integrasikan dengan backend API (REST/GraphQL)
2. Atau gunakan service seperti Formspree, EmailJS, atau SendGrid
3. Update function `handleSubmit` di `app/contact/page.tsx`

### Menambahkan Google Maps

Ganti placeholder map di halaman kontak dengan embed Google Maps:

1. Dapatkan API key dari Google Maps Platform
2. Install `@googlemaps/react-wrapper`
3. Atau gunakan iframe embed dari Google Maps

## Deployment

### Vercel (Recommended)

1. Push proyek ke GitHub
2. Import di [Vercel](https://vercel.com)
3. Deploy secara otomatis

### Platform Lain

- **Netlify**: `npm run build` kemudian deploy folder `.next`
- **Manual**: Build dengan `npm run build` dan deploy hasil build

## Browser Support

Website ini support browser modern:

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Lisensi

Proyek ini bebas digunakan untuk keperluan pribadi atau komersial.

## Kontak & Dukungan

Untuk pertanyaan atau dukungan, silakan hubungi:

- Email: info@docsmedia.com
- Website: [Tambahkan URL website Anda]

---

Dibuat dengan Next.js dan Tailwind CSS
