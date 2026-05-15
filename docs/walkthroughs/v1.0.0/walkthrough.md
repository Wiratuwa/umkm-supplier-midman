# Walkthrough Aplikasi UMKM Desktop - v1.0.0

Versi ini memperkenalkan perubahan besar dari aplikasi web statis menjadi aplikasi desktop fungsional dengan database lokal.

## Fitur Utama v1.0.0

### 1. Konversi ke Desktop (Electron)
- Aplikasi sekarang berjalan sebagai aplikasi Windows (.exe) menggunakan Electron.
- Integrasi sistem operasi seperti tombol "Buka Folder Project" di Header.
- Performa lebih cepat karena aset dimuat secara lokal.

### 2. Database Lokal (Standalone)
- **Tanpa MongoDB**: Tidak perlu menginstall database eksternal. Data disimpan langsung di komputer Anda.
- **Penyimpanan JSON**: Data disimpan dalam file `db.json` di folder data aplikasi.
- **Persistence**: Data tidak akan hilang saat aplikasi ditutup atau komputer dimatikan.

### 3. Forum Request Real-Time
- **Formulir Dinamis**: UMKM dapat membuat request baru dengan Nama Toko yang bisa diatur.
- **Sinkronisasi Otomatis**: Request yang dibuat oleh UMKM akan langsung muncul di tab Supplier tanpa perlu refresh.
- **Kategori Ikon**: Ikon otomatis berubah berdasarkan kategori barang (Sembako, Alat Makan, dll).

## Cara Menjalankan

### Mode Pengembangan (Developer)
Jika ingin melihat kode:
```powershell
npm run electron:dev
```

### Mode Aplikasi (User)
Jalankan file executable yang sudah di-build:
`dist_electron/win-unpacked/UMKM.exe`

## Struktur Data
Data disimpan dengan format berikut:
- `storeName`: Nama toko peminta.
- `title`: Nama barang yang dibutuhkan.
- `qty`: Jumlah barang.
- `urgent`: Status tingkat kepentingan.
- `iconType`: Jenis ikon yang ditampilkan.

---
*Dibuat oleh Antigravity pada 13 Mei 2026*
