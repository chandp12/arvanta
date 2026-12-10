# ARVANTA EQUIPMENT: Website Rental Alat Berat (Next.js + TypeScript)

Website lengkap: Beranda, Produk, 10 halaman produk, Layanan, Area Layanan, Tentang Kami, Artikel (5 artikel), Kontak, FAQ, Kebijakan Privasi, Syarat dan Ketentuan, halaman 404, `sitemap.xml`, dan `robots.txt`.

---

## 1. Menjalankan di komputer sendiri

Butuh **Node.js 20 atau lebih baru** (unduh di nodejs.org).

```bash
cd arvanta-equipment
npm install
npm run dev        # buka http://localhost:3000
```

Uji versi produksi sebelum online:

```bash
npm run build
npm start
```

---

## 2. Di mana meletakkan logo Anda

Letakkan file logo di:

```
public/assets/logo.jpg
```

Sudah terisi logo ARVANTA EQUIPMENT yang Anda kirim. Jika ingin mengganti, timpa file itu dengan nama yang sama `logo.jpg`. Logo dipakai di header, footer, ikon tab browser, dan data SEO.

---

## 3. Struktur folder gambar (semua media di `public/assets`)

Setiap halaman/produk punya folder sendiri, nama file `gambar1.jpg`, `gambar2.jpg`, dan seterusnya. `gambar1.jpg` selalu menjadi **gambar hero** halaman itu.

```
public/assets/
  logo.jpg
  beranda/            gambar1 - gambar10
  sewa-forklift/      gambar1 - gambar6
  sewa-crane/         ... (sama untuk 10 produk)
  layanan/  area-layanan/  tentang-kami/  artikel/  kontak/  faq/  ...
```

**PENTING: gambar saat ini adalah ILUSTRASI buatan** (bukan foto unit asli). Website sudah memberi label "Foto ilustrasi" agar tidak mengesankan armada aktual. **Untuk SEO dan kepercayaan, ganti dengan foto unit asli Anda**: cukup timpa file dengan nama yang sama (misalnya `public/assets/sewa-excavator/gambar1.jpg`), ukuran ideal 1600x900 px. Teks alt gambar ada di `src/data/products.ts`. Jika sudah memakai foto asli, hapus label ilustrasi (`IMG_NOTE` di `src/lib/site.ts`, teks "Foto ilustrasi" di komponen).

---

## 4. Data yang WAJIB Anda isi / ubah

Semua di satu file: **`src/lib/site.ts`**

| Field | Keterangan |
|---|---|
| `url` | Ganti dengan domain asli (atau set variabel `NEXT_PUBLIC_SITE_URL` di Vercel) |
| `email`, `address`, `openingHours`, `legalInfo` | Kosong = tidak ditampilkan. Isi **hanya jika data benar**. Contoh `legalInfo`: "PT ... / NIB ..." |
| `googleSiteVerification` | Kode verifikasi Google Search Console (env `NEXT_PUBLIC_GSC_VERIFICATION`) |
| `gaId` | ID Google Analytics, contoh `G-XXXXXXX` (env `NEXT_PUBLIC_GA_ID`) |

Konten produk: `src/data/products.ts`. Artikel: `src/data/articles.ts`. FAQ, keunggulan, layanan: `src/data/general.ts`.

> Website sengaja **tidak memuat harga, stok, kapasitas, jumlah unit, testimoni, klien, atau sertifikasi** karena belum ada data terverifikasi. Tambahkan hanya yang benar.

---

## 5. Cara membuat website online + domain (langkah demi langkah)

### Langkah A. Simpan kode di GitHub
1. Buat akun di github.com, lalu buat repository baru (private tidak apa-apa), misalnya `arvanta-equipment`.
2. Unggah seluruh isi folder proyek (tanpa `node_modules` dan `.next`; sudah diabaikan oleh `.gitignore`).

### Langkah B. Deploy gratis di Vercel (paling mudah untuk Next.js)
1. Daftar di vercel.com dengan akun GitHub.
2. Klik **Add New, Project**, pilih repository tadi, lalu **Deploy**. Biarkan pengaturan bawaan.
3. Setelah 1-2 menit, website Anda online di alamat sementara `nama-proyek.vercel.app`. Periksa semua halaman di sana.

### Langkah C. Beli domain
Beli di penyedia domain, misalnya Niagahoster, Rumahweb, Domainesia, atau Namecheap.
- `.com` / `.id` / `.co.id`: nama yang pendek dan mudah diingat, misalnya `arvantaequipment.com`.
- Catatan: `.co.id` dan `.id` umumnya meminta dokumen identitas/usaha; `.com` biasanya lebih cepat aktif.

### Langkah D. Sambungkan domain ke Vercel
1. Di Vercel: **Project, Settings, Domains, Add**, ketik domain Anda (contoh `arvantaequipment.com`) dan juga `www.arvantaequipment.com`.
2. Vercel menampilkan **record DNS** yang harus dibuat. Di panel domain Anda (menu DNS / Manage DNS), tambahkan:
   - Record **A** untuk `@` ke alamat IP yang ditampilkan Vercel (umumnya `76.76.21.21`)
   - Record **CNAME** untuk `www` ke nilai yang ditampilkan Vercel (umumnya `cname.vercel-dns.com`)
   Ikuti nilai yang tertera di dashboard Vercel (itu yang paling akurat).
3. Tunggu propagasi (beberapa menit sampai beberapa jam). **HTTPS/SSL aktif otomatis.**
4. Di Vercel: **Settings, Environment Variables**, tambahkan `NEXT_PUBLIC_SITE_URL` = `https://www.domainanda.com` (domain utama pilihan Anda), lalu **Redeploy**. Ini penting agar canonical, sitemap, dan Open Graph memakai domain yang benar. Pilih satu versi utama (`www` atau tanpa `www`) dan arahkan yang lain ke sana (Vercel melakukannya di menu Domains).

### Langkah E. Daftarkan ke Google
1. **Google Search Console** (search.google.com/search-console): tambahkan properti domain Anda, verifikasi (salin kode ke `NEXT_PUBLIC_GSC_VERIFICATION` atau via DNS), lalu buka **Sitemaps** dan kirim `sitemap.xml`.
2. Di Search Console, gunakan **Inspeksi URL** pada beranda dan halaman produk utama, lalu klik **Minta pengindeksan**.
3. **Google Analytics 4** (analytics.google.com): buat properti, salin ID `G-...` ke `NEXT_PUBLIC_GA_ID`, redeploy.
4. **Google Business Profile**: hanya jika Anda punya alamat/lokasi usaha yang nyata dan dapat diverifikasi.

---

## 6. SEO yang sudah dipasang di setiap halaman

- Title tag unik (maks. ~61 karakter) dan meta description unik (maks. ~153 karakter)
- Satu H1 per halaman, heading H2/H3 berstruktur
- Canonical URL, Open Graph, Twitter Card, meta keywords, `lang="id"`, robots index/follow
- Structured data: Organization, WebSite, BreadcrumbList (semua halaman), Service (10 produk), Article (artikel). `FAQPage` sengaja tidak dipasang karena Google membatasi tampilan rich result-nya; `LocalBusiness` belum dipasang karena butuh alamat nyata.
- `sitemap.xml` dan `robots.txt` otomatis (25 URL)
- Internal link: antarproduk, produk ke artikel, artikel ke produk, breadcrumb, footer
- Gambar: lazy loading, dimensi eksplisit, format WebP/AVIF otomatis oleh Next.js, alt text deskriptif
- Responsif PC, tablet, HP; tanpa scroll horizontal; navigasi keyboard + "lewati ke konten"

## 7. Checklist sebelum peluncuran

- [ ] Ganti gambar ilustrasi dengan foto unit asli (hero tiap produk dulu)
- [ ] Isi `src/lib/site.ts` (domain, email/alamat/jam bila ada)
- [ ] Set `NEXT_PUBLIC_SITE_URL` di Vercel
- [ ] Klik semua tombol WhatsApp di HP (harus membuka 081385253051 dengan pesan terisi)
- [ ] Minta penasihat hukum meninjau Kebijakan Privasi dan Syarat Ketentuan
- [ ] Kirim sitemap di Search Console, pasang Analytics
- [ ] Cek kecepatan di pagespeed.web.dev

## 8. Realita tentang "nomor satu Google"

Tidak ada yang bisa menjamin peringkat pertama, dan website ini tidak menjanjikannya. Yang dapat dilakukan: fondasi teknis dan on-page terbaik (sudah ada di sini), lalu secara berkelanjutan: foto asli, artikel baru tiap minggu atau bulan, ulasan pelanggan asli, backlink dari situs relevan, profil Google Business (bila ada alamat), dan **halaman per kota** (sistem rute sudah siap, lihat di bawah).

## 9. Halaman per kota (tahap berikutnya)

Rute produk memakai `src/app/[slug]/page.tsx` dengan `dynamicParams = false`. Untuk menambah halaman lokasi (misalnya `/sewa-forklift-bekasi`), buat data kota dengan konten lokal yang benar-benar unik dan terverifikasi, lalu tambahkan slug tersebut ke `generateStaticParams` dan ke `sitemap.ts`. Jangan membuat halaman tipis yang hanya mengganti nama kota.
