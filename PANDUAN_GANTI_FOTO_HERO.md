# 🎨 Panduan Mengganti Aktor & Animasi Hover Hero (Liquid Reveal)

Dokumen ini menjelaskan secara lengkap dan terperinci bagaimana cara kerja efek animasi **Liquid Reveal** pada bagian Hero, apa saja aset yang perlu disiapkan, di mana file harus ditaruh, serta cara menyesuaikan parameter animasinya.

---

## 🧠 1. Memahami Cara Kerja Efek Hero Saat Ini

Animasi di Hero dibangun menggunakan teknik **HTML5 Canvas Double-Image Stamping** ([src/components/sections/LiquidReveal.jsx](file:///d:/ProjectD/new%20porto/src/components/sections/LiquidReveal.jsx)):

1. **Gambar Dasar (`baseSrc`)**:
   - Ditampilkan sebagai elemen `<img>` standar di lapisan bawah (`object-fit: cover`).
   - Pada template bawaan, ini adalah foto aktor **tanpa kacamata** (*after.jpg*).
2. **Gambar Reveal (`revealSrc`)**:
   - Dimuat secara tersembunyi di memori browser.
   - Pada template bawaan, ini adalah foto aktor **yang memakai kacamata pintar Lunette futuristik** (*before.jpg*).
3. **Sapuan Kuas Canvas (`<canvas>`)**:
   - Di atas gambar dasar terdapat elemen `<canvas>`.
   - Ketika mouse / pointer digerakkan, canvas akan "mengecap" (*radial brush stamp*) potongan dari `revealSrc` tepat di posisi kursor Anda.
   - Perlahan-lahan jejak kuas tersebut akan memudar (*decay*) kembali transparan via `requestAnimationFrame` loop, menampakkan kembali foto dasar.

---

## 📦 2. Apa yang Perlu Anda Siapkan?

Untuk menghasilkan efek yang presisi dan tidak bergeser, Anda perlu menyiapkan **2 file gambar berpasangan**:

### 🎯 Spesifikasi Ideal Gambar:

| Parameter | Rekomendasi | Keterangan |
| :--- | :--- | :--- |
| **Jumlah File** | 2 Gambar (Gambar A & Gambar B) | Base + Reveal |
| **Format** | `.jpg`, `.webp`, atau `.png` | `.webp` sangat disarankan untuk performa |
| **Dimensi** | `1920 × 1080 px` atau `2560 × 1440 px` | Rasio lanskap (~16:9) |
| **Ukuran File** | `200 KB – 500 KB` per foto | Kompresi agar waktu load cepat |
| **Posisi / Framing** | **Wajib 1:1 Identik (Saling Tumpuk)** | Posisi kepala, mata, dan sudut kamera harus sama persis |

---

### 💡 Konsep / Ide Pasangan Gambar untuk Portofolio Anda:

1. **Tech / Cyberpunk Vision (Seperti Bawaan)**:
   - **Gambar A (Base)**: Foto potret profesional Anda biasa.
   - **Gambar B (Reveal)**: Foto Anda dengan kacamata augmented reality (AR), helm cyberpunk, atau efek sirkuit digital bercahaya di pelipis.
2. **Monokrom ke Berwarna (Black & White to Color)**:
   - **Gambar A (Base)**: Foto potret Anda dalam mode hitam-putih (B&W) dramatis.
   - **Gambar B (Reveal)**: Foto asli Anda yang penuh warna tajam. Saat kursor digerakkan, warna foto Anda "terbuka".
3. **Formal vs Builder / Kasual**:
   - **Gambar A (Base)**: Foto jas / kemeja formal.
   - **Gambar B (Reveal)**: Foto santai di depan laptop / setup monitor coding.
4. **Wajah Asli vs Digital Hologram / Wireframe**:
   - **Gambar A (Base)**: Foto Anda.
   - **Gambar B (Reveal)**: Vektor wireframe 3D atau siluet titik partikel AI dari wajah Anda.

---

## 🛠️ 3. Langkah-Langkah Mengganti Foto

### Langkah 1: Simpan File Foto ke Direktori `public/images/`
Pindahkan kedua foto Anda ke folder project:
- Buat folder `public/images/` jika belum ada.
- Simpan dengan nama yang rapi, contoh:
  - `d:\ProjectD\new porto\public\images\hero-base.jpg`
  - `d:\ProjectD\new porto\public\images\hero-reveal.jpg`

### Langkah 2: Hubungkan di [src/data/content.js](file:///d:/ProjectD/new%20porto/src/data/content.js)
Buka file `src/data/content.js`, cari baris objek `HERO`:

```javascript
// Ganti baris ini:
export const HERO = {
  ...
  images: {
    base: '/images/hero-base.jpg',      // <-- Foto utama Anda
    reveal: '/images/hero-reveal.jpg',  // <-- Foto efek saat kursor hover
  },
};
```

*Vite akan otomatis menyajikan file di dalam folder `public/` langsung dari root `/`.*

---

## ⚙️ 4. Menyesuaikan Parameter Efek Animasi Kuas

Jika Anda ingin mengubah ukuran sapuan kuas atau kecepatan pudarnya, Anda bisa mengaturnya di file [src/components/sections/LiquidReveal.jsx](file:///d:/ProjectD/new%20porto/src/components/sections/LiquidReveal.jsx):

Buka file tersebut pada sekitar baris 19–20:

```javascript
const brushRadius = 143; // <-- Ukuran radius kuas (dalam pixel)
const decay = 0.016;      // <-- Kecepatan memudar (0.01 = lambat, 0.05 = cepat)
```

- **Membuat sapuan lebih besar**: Ubah `brushRadius = 200;`
- **Membuat sapuan lebih kecil dan presisi**: Ubah `brushRadius = 90;`
- **Membuat jejak bertahan lebih lama**: Ubah `decay = 0.008;`
- **Membuat jejak cepat hilang**: Ubah `decay = 0.035;`

---

## ❓ 5. Bagaimana Jika Saat Ini Hanya Memiliki 1 Foto?

Jangan khawatir! Jika Anda belum memiliki foto variasi kedua, berikut 3 solusi praktis:

### Solusi A: Buat Versi Hitam-Putih (Paling Cepat & Mewah)
1. Ambil 1 foto potret terbaik Anda (`my-photo.jpg`).
2. Gandakan file tersebut dan ubah menjadi hitam-putih di Photoshop / Canva / photo editor bawaan HP, simpan sebagai `my-photo-bw.jpg`.
3. Pasang:
   - `base: '/images/my-photo-bw.jpg'` (tampilan awal hitam-putih misterius)
   - `reveal: '/images/my-photo.jpg'` (saat kursor diarahkan, foto berubah menjadi berwarna hidup)

### Solusi B: Gunakan AI Editor / Photoshop Generative Fill
1. Unggah foto Anda ke Photoshop (Generative Fill) atau tools AI (seperti Leonardo.ai / Canva Magic Edit).
2. Beri seleksi di area mata/wajah dengan prompt:
   - *"Add sleek futuristic transparent smart glasses with subtle orange glowing neon reflection"*.
3. Simpan hasilnya sebagai foto reveal.

### Solusi C: Menonaktifkan Efek Reveal (Foto Statis Tunggal)
Jika Anda hanya ingin menampilkan 1 foto saja tanpa efek canvas:
Buka file [src/components/sections/Hero.jsx](file:///d:/ProjectD/new%20porto/src/components/sections/Hero.jsx), dan ubah:

```jsx
{/* Dari: */}
<LiquidReveal baseSrc={HERO.images.base} revealSrc={HERO.images.reveal} />

{/* Menjadi foto statis biasa: */}
<div className="liquid-wrap">
  <img src={HERO.images.base} alt="Ilham Aly Abdillah" />
</div>
```

---

## 🚀 Ringkasan Cepat Checklist

- [ ] Siapkan 2 gambar beresolusi identik (16:9, ~1920x1080).
- [ ] Letakkan di folder `public/images/`.
- [ ] Ubah path di `src/data/content.js` pada properti `HERO.images`.
- [ ] Sesuaikan `brushRadius` dan `decay` di `LiquidReveal.jsx` jika ingin kuas lebih lebar atau lebih halus.
- [ ] Cek hasilnya langsung di browser (`http://localhost:5174/`)!
