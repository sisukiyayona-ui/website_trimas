# Konsep Redesign Website PT Trimas
### Gaya Modern ala Webflow — Premium, Bersih, Tidak Monoton

---

## 1. Diagnosa Masalah Website Saat Ini

| Masalah | Penyebab |
| --- | --- |
| Terkesan kuno/tua | Font heading `Times New Roman`, kotak tumpuk tebal, bayangan hitam pekat (`4px 4px 10px rgba(0,0,0,0.25)`) |
| Monoton / itu-itu saja | Hampir semua section pakai kombinasi blok navy `#0A2D5F` + gold `#FFAC00` yang sama berulang |
| Sesak & tidak bernafas | Ukuran patok dari Figma 1440px, gap raksasa (198px, 120px), banyak overlay |
| Hirarki tidak jelas | Ukuran font campur-campur (16/18/25/40/48/90px) tanpa sistem yang konsisten |
| Kurang profesional | Ikon search/more di header yang tidak berfungsi, logo klien hasil teks SVG buatan |
| Responsive lemah | Banyak `w-[412px]`, `h-[563px]` hardcode sehingga pecah di layar kecil |

---

## 2. Prinsip Desain Baru (Webflow Style)

1. **Whitespace dulu** — setiap section bernafas (padding 96–128px antar section).
2. **Satu ide per section** — hierarki jelas, tidak tumpang tindih elemen.
3. **Tipografi besar & modern** — buang Times New Roman, ganti display font kekinian.
4. **Bayangan lembut, sudut membulat** — card radius 16px, shadow soft & hangat.
5. **Motion halus** — fade-up saat scroll, hover lift, marquee, count-up statistik.
6. **Sistem desain konsisten** — token warna, font, radius, shadow di satu tempat.

---

## 3. Design System

### 3.1 Warna (palet baru, tetap mempertahankan identitas brand)

| Token | Warna | Penggunaan |
| --- | --- | --- |
| `navy` | `#0A2D5F` | Header, footer, CTA utama, teks judul (identitas brand, dipertahankan) |
| `gold` | `#FFAC00` | Aksen hemat: highlight kata, garis bawah, hover, tombol kecil |
| `off-white` | `#FAF9F7` | Background section selingan (pengganti putih polos yang monoton) |
| `slate-900` | `#1E293B` | Teks utama |
| `slate-500` | `#64748B` | Teks sekunder |
| `white` | `#FFFFFF` | Kartu & section utama |

> Aturan: **gold maksimal 1 aksen per section**. Kalau semua gold, tidak ada yang menonjol.

### 3.2 Tipografi (ganti Times New Roman)

- **Display / Judul** → `Space Grotesk` atau `Sora` (modern, khas fashion/manufacturing premium).
- **Aksen editorial** (opsional, untuk kutipan) → `Fraunces` (serif modern yang elegan).
- **Body** → `Inter` atau `Plus Jakarta Sans`.
- Skala: Hero **64–96px** → H2 **40–48px** → H3 **24–28px** → Body **16–18px**.

### 3.3 Shape, Shadow & Spacing

- Card radius: **16px**; tombol: **pill (999px)** atau radius 10px.
- Shadow: `0 10px 40px -12px rgba(10,45,95,0.18)` — lembut, bukan hitam pekat.
- Container: **1200px**, padding responsif `px-6 md:px-10`.
- Spasi berbasis sistem 8pt (space-y-4/6/8/10), bukan angka acak.

---

## 4. Struktur Halaman Baru

### 4.1 Header (global)
- Sticky + backdrop blur, logo kiri, nav tengah, **CTA "Start Your Order"** di kanan.
- Hapus ikon search & more yang tidak berfungsi.
- Mobile: drawer menu modern.

### 4.2 Home (satu halaman mengalir, 9 section)

| # | Section | Desain Baru |
| --- | --- | --- |
| 1 | **Hero** | Full-bleed foto produksi + gradien navy lembut, headline besar dengan 1 kata beraksen gold, sub-headline, 2 CTA ("Explore Products", "Our Story"), baris 3 angka kecil di bawah hero |
| 2 | **Client logos** | Marquee logo grayscale yang berjalan (hover jadi warna asli) — bukti kredibilitas langsung di halaman depan |
| 3 | **About strip** | Split: foto rounded + card statistik melayang, teks + checklist 4 poin |
| 4 | **Stats** | 4 kartu angka besar (1,000+ / 90,000 / 5 / 30+) dengan **count-up** saat masuk layar |
| 5 | **Categories** | 4 kartu produk elegan: foto atas, judul + deskripsi + link panah; hover: zoom foto + aksen gold |
| 6 | **Services** | Grid 2x2 modern bernomor 01–04 (OEM, Product, Capacity, Quality), kartu putih radius 16px |
| 7 | **Vision/Mission** | Dua kartu split (navy & off-white), bersih tanpa border tebal |
| 8 | **Testimonial / quote** | Satu kutipan besar bergaya editorial dari President Director |
| 9 | **Contact CTA** | Blok navy dengan form — bisa langsung dipakai sebagai section penutup |

### 4.3 About
- Hero kutipan besar editorial (bukan kotak tumpuk gold/navy).
- Company overview: split teks + foto.
- What We Do → **pill chips** modern, bukan kotak navy berulang.
- Manufacturing Strength → kartu metric bersih + progress bar lembut.
- Vision/Mission → dua kartu split dengan salah satu bergaya off-white (bukan navy-gold semua).
- Certifications → carousel/strip ringan.

### 4.4 Product
- Tab **pill** (Formal / Casual / Sport / Uniform) — bukan bar bertekstur.
- Split layout: foto besar rounded + detail (nama besar, deskripsi, spec gold, karakteristik list).
- Thumbnail detail tetap, tapi lebih minimalis (radius, border soft).

### 4.5 Client
- Grid logo **grayscale** di background off-white, hover menjadi full-color + lift.
- Bagian ini sudah bagus secara isi, cukup dirapikan visualnya.

### 4.6 Membership
- Carousel sertifikat bersih dengan dot indicator.
- Banner Social Compliance → kartu modern bergaya off-white dengan border gold tipis.

### 4.7 Contact
- Split: kiri info kontak dalam kartu, kanan form putih di atas card radius 16px.
- Input modern (border soft, focus ring gold, radius 10px) — ganti `#D9D9D9` yang kusam.

---

## 5. Motion & Interaksi

- **Scroll reveal** fade-up ber-stagger (hook `useScrollReveal` sudah ada, tinggal dirapikan).
- **Hover**: lift + shadow lembut + zoom gambar (bukan resize kotak yang melompat).
- **Hero**: ken-burns zoom lambat / parallax halus.
- **Marquee** untuk logo klien.
- **Count-up** angka statistik.
- Transisi halaman fade halus.

---

## 6. Aset yang Perlu Disiapkan

- [ ] Logo resmi vektor (SVG) dari brand
- [ ] Foto produksi resolusi tinggi (hero & workshop)
- [ ] Foto produk per kategori (4) + close-up detail
- [ ] Logo klien vektor asli (sekarang dibuat teks/SVG tiruan)
- [ ] Foto President Director & kutipan
- [ ] Scan sertifikat (sudah ada 3)

---

## 7. Catatan Teknis

- **Tetap pakai stack sekarang** (React + TanStack Router + Tailwind CSS v4). "Webflow style" di sini adalah **gaya visual**, bukan wajib pindah ke platform Webflow.
- Semua token desain didefinisikan di `src/styles.css` (`@theme`) agar konsisten.
- Komponen dipecah reusable: `Stat`, `CategoryCard`, `ServiceCard`, `LogoMarquee`, dll.
- Prettier/lint sudah tersedia — proses penulisan tetap mengikuti format yang ada.

---

## 8. Urutan Eksekusi

1. **Design system** — token warna/font/radius/shadow di `styles.css`
2. **Header + Footer** baru
3. **Home** — hero, marquee, about, stats, categories, services, contact
4. **Halaman lain** — about, product, client, membership, contact
5. **Animasi & polish** — scroll reveal, hover, count-up, marquee
6. **Responsive & final check** — build + lint

---

## 9. Referensi Gaya (keyword riset)

> "Webflow fashion template", "apparel manufacturer landing page", "clean corporate 2026", "editorial manufacturing website".

Direkomendasikan meniru gaya: **Minimal & Clean** (banyak whitespace, tipografi besar, aksen emas) — bukan gaya dark/heavy.
