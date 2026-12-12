# Kartu Ucapan Natal

Website statis (HTML/CSS/JS), siap di-host gratis di GitHub Pages.

## File
- `index.html`  : halaman penerima (amplop, tombol Open, kartu, lagu Natal)
- `admin.html`  : halaman admin (buat/edit/hapus kartu, upload foto)
- `cards.json`  : data kartu (diganti setiap kali ada kartu baru)
- `style.css`, `common.js` : tampilan dan fungsi bersama

## Cara pasang di GitHub Pages
1. Buat repository baru di GitHub (mis. `kartu-natal`), lalu upload semua file di folder ini.
2. Buka **Settings → Pages**, pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu **Save**.
3. Tunggu 1 menit. Alamat web: `https://USERNAME.github.io/kartu-natal/`

## Cara membuat kartu
1. Buka `https://USERNAME.github.io/kartu-natal/admin.html`.
2. Klik **+ Kartu baru**, isi nama, pesan, dan foto, lalu **Simpan**.
3. Klik **Unduh cards.json**.
4. Di GitHub, upload file `cards.json` itu ke repository (replace file lama) lalu **Commit**.
5. Tunggu sekitar 1 menit, lalu klik **Tautan** pada kartu di admin dan kirim tautannya ke penerima.

## Catatan
- Kartu yang kamu buat di admin tersimpan di browser sampai kamu unduh dan upload `cards.json`. Gunakan **Impor cards.json** untuk melanjutkan dari perangkat lain.
- Admin tidak memakai password, tetapi perubahan hanya tampil di website setelah kamu meng-upload `cards.json` ke repository. Kamu bisa mengganti nama `admin.html` agar alamatnya tidak mudah ditebak.
- Untuk uji coba di komputer, jalankan `python -m http.server` di folder ini lalu buka `http://localhost:8000/admin.html` (membuka file langsung tanpa server tidak bisa memuat `cards.json`).
