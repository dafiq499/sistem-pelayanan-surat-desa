# Sistem Pelayanan Surat Desa Sindangjawa

Aplikasi web berbasis standar HTML5, CSS3, dan JavaScript modular untuk pelayanan administrasi persuratan dan tata kelola kependudukan di **Kantor Kepala Desa Sindangjawa, Kecamatan Cibingbin, Kabupaten Kuningan**.

---

## 📌 Ketentuan Teknis & Arsitektur
1. **Penyimpanan Data Lokal**: Menggunakan browser `localStorage` sebagai media penyimpanan data master penduduk dan arsip transaksi surat.
2. **Arsitektur Modular**: Seluruh berkas dipisahkan secara terstruktur ke dalam folder `css/`, `html/`, dan `js/`, dengan jumlah baris kode yang ringkas, bersih, dan mudah dirawat.
3. **Penyimpanan Sesi**: Menggunakan browser `sessionStorage` untuk otentikasi sesi dan pengaturan hak akses menu (*Role-Based Access Control*).
4. **Media Cetak Naskah Dinas**: Menggunakan CSS `@media print` dan `window.print()` standar kertas **A4** lengkap dengan Kop Surat resmi Pemerintah Kabupaten Kuningan, isi naskah dinas, dan tanda tangan Kepala Desa.

---

## 👥 Akun Pengguna & Kredensial Masuk

| Akun / Role | Username | Password | Pejabat / Tokoh | Hak Akses & Kewenangan |
|---|---|---|---|---|
| **petugas** | `petugas` | `123` | **Pak Bihi** (Kasi Pemerintahan) | CRUD Master Data Warga, Buat Pengajuan Surat (Autofill & Auto-numbering), Register Arsip Surat, Cetak Surat jika disetujui. |
| **kepala_desa** | `kades` | `123` | **H. Toto Kusmanta** (Kepala Desa) | Dashboard Statistik, Menu Verifikasi & Legalitas Surat (Setujui / Tolak dengan catatan alasan), Register Surat, Laporan Rekapitulasi Pelayanan. |
| **sekretaris_desa** | `sekdes` | `123` | **Bpk. Andi S Robani** (Sekretaris Desa / Narasumber) | **Super Admin**: Akses seluruh modul sistem, Master Klasifikasi Jenis Surat, Master Pengguna, Pengesahan & Cetak Laporan Rekapitulasi. |

---

## 📂 Struktur Berkas Proyek Modular

```
project Webdes/
├── buka-aplikasi.bat      # Peluncur cepat (1-klik buka server lokal & browser otomatis)
├── index.html             # Berkas utama aplikasi (minimalis, ~62 baris kode)
├── logo-kuningan.svg      # Lambang resmi Pemerintah Kabupaten Kuningan beresolusi vektor
├── README.md              # Dokumentasi teknis & panduan operasional sistem
│
├── css/                   # Modul Stylesheet CSS Terpisah (Semua < 330 baris)
│   ├── base.css           # Reset dasar, tipografi, dan tata letak inti
│   ├── components.css     # Komponen UI: tombol, badge status, kartu, dan panel
│   ├── form.css           # Styling form input, grid formulir, dan select option
│   ├── header-nav.css     # Header atas, profil pengguna, dan bilah navigasi menu
│   ├── modal.css          # Dialog modal pop-up interaktif
│   ├── print.css          # Format cetak resmi dokumen A4 (@media print)
│   ├── table.css          # Styling tabel data responsif dan filter toolbar
│   ├── toast.css          # Notifikasi pop-up feedback (toast alerts)
│   └── variables.css      # Variabel warna resmi, bayangan, dan radius tema desa
│
├── html/                  # Template HTML Parsial & Tampilan Komponen
│   ├── footer.html        # Catatan kaki dan kredit resmi desa
│   ├── header.html        # Bilah header dan status pengguna aktif
│   ├── login.html         # Form autentikasi masuk sistem
│   ├── navbar.html        # Bilah navigasi menu utama berbasis role
│   ├── modals/            # Kumpulan form modal dialog
│   │   ├── modal-detail-surat.html  # Pratinjau detail isi naskah dinas
│   │   ├── modal-jenis-surat.html   # Form tambah/edit klasifikasi jenis surat
│   │   ├── modal-pengguna.html      # Form manajemen akun pengguna sistem
│   │   ├── modal-pilih-warga.html   # Dialog pencarian & pilih cepat warga
│   │   ├── modal-tolak-surat.html   # Dialog input alasan penolakan naskah
│   │   └── modal-warga.html         # Form pendaftaran & edit data penduduk
│   └── views/             # Konten halaman utama (SPA Views)
│       ├── buat-surat.html          # Form pengajuan surat & autofill NIK
│       ├── dashboard.html           # Statistik pelayanan & surat terbaru
│       ├── jenis-surat.html         # Tabel master klasifikasi surat dinas
│       ├── laporan.html             # Filter rekapitulasi & cetak laporan
│       ├── pengguna.html            # Tabel manajemen pengguna & hak akses
│       ├── register.html            # Buku register & riwayat arsip surat
│       ├── verifikasi.html          # Meja verifikasi Kepala Desa / Sekdes
│       └── warga.html               # Tabel master data kependudukan desa
│
└── js/                    # Modul Logika JavaScript Terpisah (Semua < 340 baris)
    ├── app.js             # Router halaman (SPA), pengatur sesi, dan event bindings
    ├── auth.js            # Sistem otentikasi & manajemen perizinan menu (RBAC)
    ├── data.js            # Master data awal Desa Sindangjawa & akun pengguna
    ├── loader.js          # Dynamic component loader pemuat template html/
    ├── storage.js         # Adapter LocalStorage CRUD & formula penomoran dinas
    ├── ui.js              # Utilitas antarmuka: toast notification & modal dialog
    └── modules/           # Modul logika bisnis fungsional
        ├── buat-surat.js  # Autofill NIK, preview nomor otomatis, dan submit surat
        ├── cetak.js       # Generator dokumen cetak A4 kop resmi dan tanda tangan
        ├── dashboard.js   # Kalkulasi metrik statistik & render ringkasan
        ├── laporan.js     # Filter rentang tanggal & laporan rekapitulasi dinas
        ├── master.js      # Pengelolaan master klasifikasi surat & pengguna
        ├── register.js    # Tabel register dinas & proteksi tombol cetak
        ├── verifikasi.js  # Alur persetujuan/penolakan surat oleh Kepala Desa
        └── warga.js       # Manajemen CRUD data kependudukan (NIK, KK, Alamat)
```

---

## ⚙️ Fitur-Fitur Utama Sistem

### 1. Autofill Identitas Pemohon (NIK 16 Digit)
Pada menu **Buat Surat**, petugas cukup mengetik 16 digit NIK warga (atau klik tombol pencarian warga). Sistem secara otomatis menarik data dari `db_warga` di LocalStorage:
* Nama Lengkap, Nomor Kartu Keluarga (KK)
* Tempat & Tanggal Lahir, Jenis Kelamin, Agama
* Status Perkawinan, Pendidikan, Pekerjaan
* Alamat Lengkap (RT/RW, Dusun)

### 2. Auto-Numbering Surat Dinas Realtime
Penomoran surat dinas diformulasikan secara otomatis saat jenis surat dipilih:
$$\text{Format: } [\text{KODE\_KLASIFIKASI}] / [\text{NO\_URUT}] / [\text{BULAN\_ROMAWI}] / [\text{TAHUN}]$$
*Contoh*: `400.9/006/XI/2026` untuk Surat Keterangan Usaha (SKU).

### 3. Klasifikasi Surat Dinas Desa Sindangjawa
1. **SKU (400.9)** - Surat Keterangan Usaha
2. **SKDM (474.1)** - Surat Keterangan Domisili
3. **SKTM (400.1.9)** - Surat Keterangan Tidak Mampu
4. **SKP (474.1)** - Surat Keterangan Pindah
5. **SKTP (400.1.2)** - Surat Keterangan Tidak Bekerja / Penghasilan
6. **SKKK (474.2)** - Surat Keterangan Kehilangan / Pembaharuan KK
7. **SKL (474.3)** - Surat Keterangan Kelahiran
8. **SKBM (474.4)** - Surat Keterangan Belum Menikah

### 4. Alur Verifikasi & Proteksi Cetak
* Surat yang baru diajukan secara otomatis berstatus **`draft`**.
* Kepala Desa atau Sekdes memeriksa permohonan di menu **Verifikasi Surat**:
  - Klik **Setujui** $\rightarrow$ Status berubah menjadi **`disetujui`**, tanggal pengesahan dan nama verifikator tercatat.
  - Klik **Tolak** $\rightarrow$ Muncul dialog catatan alasan penolakan, status menjadi **`ditolak`**.
* **Proteksi Tombol Cetak**: Pada menu Register Surat, tombol cetak **HANYA AKTIF** untuk surat yang berstatus `disetujui`. Surat berstatus `draft` atau `ditolak` terkunci secara otomatis.

### 5. Dokumen Cetak Standar Naskah Dinas Resmi (A4)
Saat tombol Cetak ditekan:
* Antarmuka web disembunyikan secara otomatis oleh `css/print.css`.
* Muncul **Kop Surat Resmi Pemerintah Kabupaten Kuningan, Kecamatan Cibingbin, Kantor Kepala Desa Sindangjawa** dengan garis pemisah ganda tebal-tipis.
* Format tata letak dokumen resmi standar dinas: font *Times New Roman*, tabel data pemohon rapi, titi mangsa resmi, dan tanda tangan Kepala Desa H. Toto Kusmanta beserta simulasi verifikasi digital.

### 6. Laporan Rekapitulasi Pelayanan
* Filter berdasarkan rentang **Tanggal Awal** dan **Tanggal Akhir**.
* Filter menurut **Jenis Surat** dan **Status Pelayanan**.
* Ringkasan statistik (Total Pengajuan, Disetujui, Draf, Ditolak).
* Cetak Laporan Rekapitulasi Dinas dengan kolom tanda tangan Kepala Desa dan Sekretaris Desa.

---

## 🚀 Cara Menjalankan Aplikasi

Aplikasi ini menggunakan arsitektur modular yang rapi. Untuk menjalankannya di komputer lokal:

### Cara 1: Menggunakan Peluncur Otomatis (Paling Mudah)
Klik dua kali file **`buka-aplikasi.bat`** di folder proyek. Skrip akan secara otomatis menjalankan server lokal dan membuka peramban web di `http://localhost:8080`.

### Cara 2: Menggunakan Terminal / Command Prompt
```bash
# Jalankan perintah berikut di folder proyek:
python -m http.server 8080
```
Lalu buka peramban web dan kunjungi: [http://localhost:8080](http://localhost:8080)

### Cara 3: Menggunakan VS Code
Buka folder proyek di Visual Studio Code, klik kanan file `index.html`, lalu pilih **Open with Live Server**.
#   s i s t e m - p e l a y a n a n - s u r a t - d e s a  
 