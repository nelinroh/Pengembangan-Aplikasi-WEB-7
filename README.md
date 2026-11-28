# Petal Market — Katalog Produk React

Aplikasi katalog produk sederhana untuk tugas **Component-Based UI Development with React**.

## Identitas
- Nama: Neli Siti Nurohmah
- NIM: 1247050113
- Jurusan: Teknik Informatika
- Kampus: UIN Sunan Gunung Djati Bandung

## Fitur
- Pencarian produk berdasarkan nama, kategori, dan deskripsi.
- Filter kategori.
- Tambah produk melalui formulir.
- Hapus produk.
- Tandai / batal tandai produk favorit.
- Tambah / hapus produk dari keranjang (counter).
- Tampilan kosong saat hasil pencarian tidak ditemukan.
- Responsive untuk desktop dan handphone.

> Catatan: data produk dan keranjang disimpan pada state selama aplikasi dibuka. Data belum menggunakan database.

## Komponen React
1. `Header.jsx` — navigasi, jumlah favorit dan keranjang.
2. `Hero.jsx` — bagian pembuka/hero.
3. `Toolbar.jsx` — pencarian dan filter kategori.
4. `ProductCard.jsx` — kartu produk reusable yang menerima data melalui props.
5. `AddProductForm.jsx` — form tambah produk dengan state lokal.
6. `EmptyState.jsx` — tampilan conditional saat hasil kosong.
7. `Footer.jsx` — footer aplikasi.
8. `App.jsx` — parent component yang mengelola state dan mengirim props.

Konsep React:
- **Props:** `App` mengirim data produk dan callback ke `ProductCard`, `Toolbar`, `Header`, dan komponen lainnya.
- **State (`useState`):** produk, pencarian, kategori, favorit, dan keranjang.
- **Event handling:** `onChange`, `onClick`, dan `onSubmit`.
- **Conditional rendering:** badge produk, tombol favorit, modal form, dan empty state.
- **List rendering:** data kategori dan produk dirender menggunakan `map()` dengan `key`.

## Menjalankan di komputer
Pastikan Node.js versi LTS sudah terpasang.

```bash
npm install
npm run dev
```

Buka alamat lokal yang muncul di terminal, biasanya `http://localhost:5173`.

Cek build produksi:
```bash
npm run build
npm run preview
```

## Upload ke GitHub
1. Buat repository baru di GitHub.
2. Ekstrak ZIP ini, lalu buka folder `katalog-neli-react` di VS Code.
3. Buka terminal pada folder proyek.
4. Jalankan:

```bash
git init
git add .
git commit -m "Initial React product catalog"
git branch -M main
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git push -u origin main
```

Ganti URL remote dengan repository milik sendiri.

Untuk memenuhi syarat minimal 5 commit, lakukan perubahan kecil yang benar-benar dikerjakan lalu commit terpisah, misalnya:
```bash
git add .
git commit -m "Build reusable product card"
git commit -am "Add search and category filter"
git commit -am "Add favorite and cart interactions"
git commit -am "Add product form and delete action"
git commit -am "Polish responsive layout"
git push
```
Jangan hanya membuat commit tanpa perubahan; jalankan `git add` dan commit setiap kali selesai mengerjakan bagian tersebut.

## Publikasi online
Pilihan mudah: **Vercel**
1. Push repository ke GitHub.
2. Masuk ke https://vercel.com dan import repository.
3. Framework preset: Vite; Build command: `npm run build`; Output directory: `dist`.
4. Klik Deploy.
5. Salin URL hasil deploy, lalu tambahkan link tersebut pada website pribadi.

Atau gunakan GitHub Pages dengan konfigurasi base yang sesuai nama repository di `vite.config.js` dan workflow deployment Vite.

## Screenshot untuk pengumpulan
Setelah aplikasi berjalan, ambil screenshot tampilan katalog pada browser. Sertakan screenshot desktop dan, jika memungkinkan, tampilan mobile.

## Catatan gambar
Foto produk dimuat dari Unsplash, sehingga koneksi internet diperlukan untuk menampilkan foto. Fitur utama aplikasi tetap dapat dicoba tanpa backend.
