# Kartu Ucapan Natal

Website statis (HTML/CSS/JS) untuk GitHub Pages. Kartu yang dibuat di admin tersimpan otomatis ke `cards.json` di repository GitHub-mu lewat GitHub API.

## File
- `index.html`  : halaman penerima (amplop, tombol Open, kartu, lagu Natal)
- `admin.html`  : halaman admin (buat/edit/hapus kartu, upload foto, sinkron ke GitHub)
- `cards.json`  : data kartu (diperbarui otomatis oleh admin)
- `style.css`, `common.js` : tampilan dan fungsi bersama

## 1. Pasang di GitHub Pages
1. Buat repository (mis. `kartu-natal`), upload semua file.
2. Settings -> Pages -> Deploy from a branch -> `main` / `(root)` -> Save.
3. Alamat web: `https://USERNAME.github.io/kartu-natal/`

## 2. Buat token (sekali saja)
1. GitHub -> foto profil -> Settings -> Developer settings -> Personal access tokens -> Fine-grained tokens -> Generate new token.
2. Repository access: **Only select repositories**, pilih repository kartu-natal.
3. Repository permissions -> **Contents: Read and write**.
4. Generate, lalu salin token (hanya tampil sekali).

## 3. Hubungkan admin (sekali per browser)
1. Buka `.../admin.html`, klik **⚙ GitHub**.
2. Isi username, nama repository, branch (`main`), dan tempel token, lalu **Hubungkan**.
3. Selesai. Setiap kartu yang disimpan, diedit, atau dihapus langsung di-commit ke `cards.json`. Situs ter-update sekitar 1 menit kemudian. Tidak perlu login GitHub lagi.

## Jika penerima melihat "Kartu tidak ditemukan"
1. Pastikan di admin tombol **⚙ GitHub** sudah bertanda ✔. Tanpa itu, kartu hanya tersimpan di browser admin dan `cards.json` di repository tetap kosong.
2. Setelah menyimpan, tunggu sampai status admin berubah menjadi "✔ Tersimpan dan sudah online". Biasanya 1-2 menit.
3. Cek file `cards.json` di repository: harus berisi kartu, bukan `{"cards":[]}`.
4. Tautan harus lengkap, termasuk bagian setelah tanda `#`.

## Catatan keamanan
- Token disimpan hanya di browser yang kamu pakai (localStorage), tidak masuk ke repository. Jangan pakai di komputer umum dan jangan bagikan token.
- Gunakan token fine-grained yang hanya untuk satu repository, dengan izin Contents saja.
- `cards.json` bersifat publik (repository Pages publik), jadi nama, pesan, dan foto bisa dibaca oleh orang yang mengetahui alamat filenya. Jangan isi data yang rahasia.
- Tombol **⬇ cards.json** tetap ada untuk cadangan, dan **⬆ Impor** untuk memulihkan.
- Uji coba lokal: `python -m http.server` lalu buka `http://localhost:8000/admin.html`.
