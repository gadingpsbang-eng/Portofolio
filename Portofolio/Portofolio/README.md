# Portofolio Audy Gading Pramudya

Situs portofolio ini siap di-hosting sebagai halaman statis.

## Struktur File
- `index.html` — Halaman utama
- `public/css/style.css` — Styling utama
- `asset/` — Gambar dan asset pendukung

## Hosting
### GitHub Pages
1. Buat repository GitHub dengan nama `portofolio`.
2. Jalankan skrip deploy lokal dengan URL repository GitHub:
```powershell
cd c:\Users\USER\Documents\gading\Portofolio
.\deploy.ps1 -remoteUrl https://github.com/<your-github-username>/portofolio.git
```
3. Pastikan branch `main` ada dan terisi.
4. `GitHub Actions` akan otomatis menjalankan workflow di `.github/workflows/pages.yml`.
5. Aktifkan GitHub Pages di Settings > Pages, pilih deployment source `GitHub Actions`.

### Netlify
1. Login ke Netlify.
2. Pilih `Add new site` > `Deploy manually` atau gunakan `Connect to Git`.
3. Upload folder `Portofolio` atau drag semua file ke Netlify.
4. Jika menggunakan Git, Netlify akan otomatis membaca `netlify.toml`.

### Hosting Lokal
Jalankan server statis sederhana, misalnya dengan Python:
```bash
cd c:\Users\USER\Documents\gading\Portofolio
python -m http.server 8000
```
Lalu buka `http://127.0.0.1:8000`.

### Halaman 404
File `404.html` sudah disiapkan untuk menangani halaman tidak ditemukan.

### File Pendukung
- `robots.txt` untuk memberikan izin perayapan mesin pencari.
- `manifest.webmanifest` untuk metadata aplikasi web.
- `sitemap.xml` untuk membantu mesin pencari mengindeks halaman.
- `netlify.toml` untuk konfigurasi deploy Netlify.

## Catatan
- Pastikan semua path menggunakan rute relatif: `public/css/style.css`, `asset/...`.
- Jika ingin menambahkan file lain, letakkan di dalam folder `asset` atau `public`.
