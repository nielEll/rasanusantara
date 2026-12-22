# Rasa Nusantara

Landing page untuk Rasa Nusantara, jenama kuliner Indonesia fiktif di Kemang, Jakarta.
Dibangun sebagai pengalaman editorial satu halaman dengan visual makanan 3D interaktif.

## Menjalankan proyek

```bash
npm install
npm run dev
```

Buka `http://127.0.0.1:5173`.

```bash
npm run build
npm run preview
```

## Stack

- React 19 + Vite 8
- Tailwind CSS 3
- Three.js, React Three Fiber, Drei
- GSAP + ScrollTrigger
- Lenis untuk smooth scrolling
- Lucide React

## Struktur

```
src/
  components/   elemen UI global (navbar, modal, lightbox, image, tombol)
  sections/     bagian halaman berurutan
  three/        scene 3D, material, dan model prosedural
  hooks/        smooth scroll, reveal, dialog, reduced motion
  data/         menu, galeri, testimoni, kontak
  lib/          konfigurasi GSAP, Lenis, dan WebGL
public/images/  foto makanan WebP + varian responsif
```

## Catatan

- Semua foto dan font disajikan secara lokal; tidak ada dependensi CDN saat runtime.
- Visual 3D dibuat prosedural dari primitive Three.js, dimuat secara lazy, dan memiliki fallback foto bila WebGL tidak tersedia.
- Animasi menghormati `prefers-reduced-motion`.
- Nomor WhatsApp, Instagram, dan alamat adalah data demo untuk jenama fiktif ini.
- Pipeline aset: `node scripts/optimize-images.mjs` lalu `node scripts/make-variants.mjs`
  (membutuhkan `sharp`).
