# Portal Alumni UNINGRAT

Aplikasi tracer study alumni sederhana yang kini disusun memakai **PHP**, **CSS**, dan **JavaScript** tanpa React, Vite, Node.js, atau TypeScript.

## Fitur

- Beranda portal alumni.
- Login admin dan alumni berbasis session PHP.
- Registrasi akun alumni.
- Dashboard admin untuk melihat statistik, mencari data alumni, mencetak laporan, dan menghapus alumni.
- Dashboard alumni untuk melihat profil, mengisi tracer study, dan melihat hasil analisis forward chaining.
- Database SQLite otomatis dibuat di `data/alumni_uningrat.sqlite`.

## Struktur Folder

```text
assets/
  css/style.css      # Tampilan aplikasi
  js/app.js          # Interaksi browser sederhana
config/
  database.php       # Koneksi, migrasi, dan seed database SQLite
includes/
  helpers.php        # Helper session, flash, query, dan forward chaining
  table-alumni.php   # Tabel data alumni untuk dashboard/laporan
index.php            # Front controller aplikasi PHP
```

## Cara Menjalankan Lokal

**Prasyarat:** PHP 8.1+ dengan ekstensi PDO SQLite.

```bash
php -S localhost:8000
```

Buka `http://localhost:8000` di browser.

## Akun Admin Default

- Username: `admin`
- Password: `admin123`
