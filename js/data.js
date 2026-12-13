/**
 * js/data.js - Data Awal & Master Konfigurasi
 * Sistem Pelayanan Surat Desa Sindangjawa, Kec. Cibingbin, Kab. Kuningan
 */

const STORAGE_KEYS = {
  PENGGUNA: 'sindangjawa_db_pengguna',
  WARGA: 'sindangjawa_db_warga',
  JENIS_SURAT: 'sindangjawa_db_jenis_surat',
  SURAT: 'sindangjawa_db_surat',
  CONFIG: 'sindangjawa_db_config',
  INITIALIZED: 'sindangjawa_initialized_v3'
};

// Data Awal: Profil Kantor Desa Sindangjawa
const INITIAL_CONFIG = {
  nama_desa: 'Sindangjawa',
  kecamatan: 'Cibingbin',
  kabupaten: 'Kuningan',
  provinsi: 'Jawa Barat',
  kode_pos: '45587',
  alamat_kantor: 'Jln. Raya Sindangjawa - Sukaharja, Kec. Cibingbin, Kab. Kuningan',
  telepon: '(0232) 8891234',
  email: 'pemdes.sindangjawa@kuningankab.go.id',
  website: 'http://desa-sindangjawa-cibingbin.kuningankab.go.id',
  nama_kepala_desa: 'H. TOTO KUSMANTA',
  jabatan_kepala_desa: 'Kepala Desa Sindangjawa',
  nama_sekretaris_desa: 'ANDI S ROBANI',
  jabatan_sekretaris_desa: 'Sekretaris Desa Sindangjawa',
  nama_petugas: 'BIHI',
  jabatan_petugas: 'Kasi Pemerintahan'
};

// Data Awal: Akun Pengguna
const INITIAL_PENGGUNA = [
  {
    id: 'USR-001',
    username: 'sekdes',
    password: '123',
    nama_lengkap: 'Andi S Robani',
    jabatan: 'Sekretaris Desa',
    role: 'sekretaris_desa',
    no_hp: '081234567890'
  },
  {
    id: 'USR-002',
    username: 'kades',
    password: '123',
    nama_lengkap: 'H. Toto Kusmanta',
    jabatan: 'Kepala Desa',
    role: 'kepala_desa',
    no_hp: '081398765432'
  },
  {
    id: 'USR-003',
    username: 'petugas',
    password: '123',
    nama_lengkap: 'Pak Bihi',
    jabatan: 'Kasi Pemerintahan',
    role: 'petugas',
    no_hp: '085712345678'
  }
];

// Data Awal: Klasifikasi Jenis Surat
const INITIAL_JENIS_SURAT = [
  {
    id: 'JS-01',
    kode: '400.9',
    singkatan: 'SKU',
    nama: 'Surat Keterangan Usaha',
    deskripsi: 'Keterangan kepemilikan dan legalitas operasional usaha mikro/kecil warga.',
    keperluan_default: 'Persyaratan Pengajuan KUR / Modal Usaha Bank BRI'
  },
  {
    id: 'JS-02',
    kode: '474.1',
    singkatan: 'SKDM',
    nama: 'Surat Keterangan Domisili',
    deskripsi: 'Keterangan tempat tinggal resmi warga di wilayah Desa Sindangjawa.',
    keperluan_default: 'Persyaratan Administrasi Lamaran Pekerjaan'
  },
  {
    id: 'JS-03',
    kode: '400.1.9',
    singkatan: 'SKTM',
    nama: 'Surat Keterangan Tidak Mampu',
    deskripsi: 'Keterangan kondisi ekonomi keluarga pra-sejahtera/kurang mampu.',
    keperluan_default: 'Pengajuan Beasiswa Pendidikan & Keringanan Biaya Kuliah'
  },
  {
    id: 'JS-04',
    kode: '474.1',
    singkatan: 'SKP',
    nama: 'Surat Keterangan Pindah',
    deskripsi: 'Pengantar perpindahan penduduk antar RT/Desa/Kecamatan.',
    keperluan_default: 'Pindah Domisili Mengikuti Suami / Istri'
  },
  {
    id: 'JS-05',
    kode: '400.1.2',
    singkatan: 'SKTP',
    nama: 'Surat Keterangan Tidak Bekerja / Penghasilan',
    deskripsi: 'Pernyataan belum memiliki pekerjaan tetap atau rincian penghasilan.',
    keperluan_default: 'Syarat Administrasi Pendaftaran KIP Kuliah'
  },
  {
    id: 'JS-06',
    kode: '474.2',
    singkatan: 'SKKK',
    nama: 'Surat Keterangan Kehilangan / Pembaharuan KK',
    deskripsi: 'Pengantar untuk pengurusan berkas Kartu Keluarga di Disdukcapil.',
    keperluan_default: 'Pengantar Pembuatan Kartu Keluarga Baru / Hilang'
  },
  {
    id: 'JS-07',
    kode: '474.3',
    singkatan: 'SKL',
    nama: 'Surat Keterangan Kelahiran',
    deskripsi: 'Keterangan kelahiran bayi sebagai syarat pengantar Akta Kelahiran.',
    keperluan_default: 'Pengurusan Penerbitan Akta Kelahiran di Disdukcapil Kuningan'
  },
  {
    id: 'JS-08',
    kode: '474.4',
    singkatan: 'SKBM',
    nama: 'Surat Keterangan Belum Menikah',
    deskripsi: 'Keterangan status lajang / belum pernah menikah untuk urusan formal.',
    keperluan_default: 'Persyaratan Kelengkapan Berkas Pendaftaran Calon Pegawai / CPNS'
  }
];

// Data Awal: Master Penduduk Desa Sindangjawa
const INITIAL_WARGA = [
  {
    id: 'WRG-001',
    nik: '3208031205850001',
    no_kk: '3208031502080005',
    nama: 'Dadan Supriatna',
    tempat_lahir: 'Kuningan',
    tanggal_lahir: '1985-05-12',
    jenis_kelamin: 'Laki-laki',
    agama: 'Islam',
    status_kawin: 'Kawin',
    pendidikan: 'SLTA / Sederajat',
    pekerjaan: 'Wiraswasta',
    alamat: 'Blok Manis RT 002 / RW 001',
    rt: '002',
    rw: '001',
    dusun: 'Dusun Manis',
    kewarganegaraan: 'WNI',
    no_hp: '081321456789'
  },
  {
    id: 'WRG-002',
    nik: '3208035508920002',
    no_kk: '3208031502080005',
    nama: 'Siti Rohayati',
    tempat_lahir: 'Kuningan',
    tanggal_lahir: '1992-08-15',
    jenis_kelamin: 'Perempuan',
    agama: 'Islam',
    status_kawin: 'Kawin',
    pendidikan: 'Diploma / Sarjana',
    pekerjaan: 'Guru Honorer',
    alamat: 'Blok Manis RT 002 / RW 001',
    rt: '002',
    rw: '001',
    dusun: 'Dusun Manis',
    kewarganegaraan: 'WNI',
    no_hp: '085223344556'
  },
  {
    id: 'WRG-003',
    nik: '3208032001020003',
    no_kk: '3208031006120010',
    nama: 'Rifki Pratama',
    tempat_lahir: 'Kuningan',
    tanggal_lahir: '2002-01-20',
    jenis_kelamin: 'Laki-laki',
    agama: 'Islam',
    status_kawin: 'Belum Kawin',
    pendidikan: 'SLTA / Sederajat',
    pekerjaan: 'Pelajar / Mahasiswa',
    alamat: 'Blok Puhun RT 005 / RW 002',
    rt: '005',
    rw: '002',
    dusun: 'Dusun Puhun',
    kewarganegaraan: 'WNI',
    no_hp: '089612345678'
  },
  {
    id: 'WRG-004',
    nik: '3208030807750004',
    no_kk: '3208030807050012',
    nama: 'Kusnan Kosasih',
    tempat_lahir: 'Cirebon',
    tanggal_lahir: '1975-07-08',
    jenis_kelamin: 'Laki-laki',
    agama: 'Islam',
    status_kawin: 'Kawin',
    pendidikan: 'SLTP / Sederajat',
    pekerjaan: 'Petani / Pekebun',
    alamat: 'Blok Wage RT 008 / RW 003',
    rt: '008',
    rw: '003',
    dusun: 'Dusun Wage',
    kewarganegaraan: 'WNI',
    no_hp: '081223456780'
  },
  {
    id: 'WRG-005',
    nik: '3208034411980005',
    no_kk: '3208032011150020',
    nama: 'Neng Nurlaila',
    tempat_lahir: 'Kuningan',
    tanggal_lahir: '1998-11-04',
    jenis_kelamin: 'Perempuan',
    agama: 'Islam',
    status_kawin: 'Belum Kawin',
    pendidikan: 'Diploma / Sarjana',
    pekerjaan: 'Karyawan Swasta',
    alamat: 'Blok Kliwon RT 011 / RW 004',
    rt: '011',
    rw: '004',
    dusun: 'Dusun Kliwon',
    kewarganegaraan: 'WNI',
    no_hp: '087822998811'
  },
  {
    id: 'WRG-006',
    nik: '3208031804680006',
    no_kk: '3208031804900030',
    nama: 'H. Suwandi',
    tempat_lahir: 'Kuningan',
    tanggal_lahir: '1968-04-18',
    jenis_kelamin: 'Laki-laki',
    agama: 'Islam',
    status_perkawinan: 'Kawin',
    pendidikan_terakhir: 'SLTA / Sederajat',
    pekerjaan: 'Pedagang',
    alamat: 'Blok Manis RT 001 / RW 001',
    rt: '001',
    rw: '001',
    dusun: 'Dusun Manis',
    kewarganegaraan: 'WNI',
    no_hp: '081399887766'
  },
  {
    id: 'WRG-007',
    nik: '3208035203890007',
    no_kk: '3208030503110008',
    nama: 'Yuyun Yuningsih',
    tempat_lahir: 'Kuningan',
    tanggal_lahir: '1989-03-12',
    jenis_kelamin: 'Perempuan',
    agama: 'Islam',
    status_perkawinan: 'Kawin',
    pendidikan_terakhir: 'SLTA / Sederajat',
    pekerjaan: 'Mengurus Rumah Tangga',
    alamat: 'Blok Puhun RT 004 / RW 002',
    rt: '004',
    rw: '002',
    dusun: 'Dusun Puhun',
    kewarganegaraan: 'WNI',
    no_hp: '085314253647'
  },
  {
    id: 'WRG-008',
    nik: '3208030909950008',
    no_kk: '3208030909180014',
    nama: 'Asep Saepudin',
    tempat_lahir: 'Kuningan',
    tanggal_lahir: '1995-09-09',
    jenis_kelamin: 'Laki-laki',
    agama: 'Islam',
    status_perkawinan: 'Belum Kawin',
    pendidikan_terakhir: 'Diploma / Sarjana',
    pekerjaan: 'Karyawan Swasta',
    alamat: 'Blok Wage RT 007 / RW 003',
    rt: '007',
    rw: '003',
    dusun: 'Dusun Wage',
    kewarganegaraan: 'WNI',
    no_hp: '082119283746'
  },
  {
    id: 'WRG-009',
    nik: '3208036106780009',
    no_kk: '3208031102030002',
    nama: 'Euis Kartika',
    tempat_lahir: 'Majalengka',
    tanggal_lahir: '1978-06-21',
    jenis_kelamin: 'Perempuan',
    agama: 'Islam',
    status_perkawinan: 'Cerai Mati',
    pendidikan_terakhir: 'SD / Sederajat',
    pekerjaan: 'Pedagang',
    alamat: 'Blok Kliwon RT 010 / RW 004',
    rt: '010',
    rw: '004',
    dusun: 'Dusun Kliwon',
    kewarganegaraan: 'WNI',
    no_hp: '085798765432'
  },
  {
    id: 'WRG-010',
    nik: '3208031412000010',
    no_kk: '3208031412000025',
    nama: 'Fajar Maulana',
    tempat_lahir: 'Kuningan',
    tanggal_lahir: '2000-12-14',
    jenis_kelamin: 'Laki-laki',
    agama: 'Islam',
    status_perkawinan: 'Belum Kawin',
    pendidikan_terakhir: 'SLTA / Sederajat',
    pekerjaan: 'Buruh Harian Lepas',
    alamat: 'Blok Manis RT 003 / RW 001',
    rt: '003',
    rw: '001',
    dusun: 'Dusun Manis',
    kewarganegaraan: 'WNI',
    no_hp: '089511223344'
  }
];

// Data Awal: Riwayat Naskah Surat Pelayanan
const INITIAL_SURAT = [
  {
    id: 'SRT-2026-001',
    nomor_surat: '400.9/001/XI/2026',
    id_jenis: 'JS-01',
    id_warga: 'WRG-001',
    id_petugas: 'USR-003',
    nama_petugas: 'Pak Bihi',
    tanggal_buat: '2026-11-18',
    keperluan: 'Syarat Tambahan Modal Usaha Ternak Ayam Petelur ke Bank BRI Unit Cibingbin',
    keterangan_tambahan: 'Nama Usaha: Ternak Berkah Sindangjawa, Bidang: Peternakan Unggas, Berdiri sejak 2021',
    status: 'disetujui',
    tanggal_verifikasi: '2026-11-19',
    verified_by: 'H. TOTO KUSMANTA',
    catatan_penolakan: ''
  },
  {
    id: 'SRT-2026-002',
    nomor_surat: '400.1.9/002/XI/2026',
    id_jenis: 'JS-03',
    id_warga: 'WRG-003',
    id_petugas: 'USR-003',
    nama_petugas: 'Pak Bihi',
    tanggal_buat: '2026-11-20',
    keperluan: 'Pengajuan Keringanan UKT Kuliah Semester Ganjil di Universitas Kuningan',
    keterangan_tambahan: 'Penghasilan orang tua rata-rata Rp 850.000 / bulan dengan tanggungan 3 orang',
    status: 'disetujui',
    tanggal_verifikasi: '2026-11-21',
    verified_by: 'H. TOTO KUSMANTA',
    catatan_penolakan: ''
  },
  {
    id: 'SRT-2026-003',
    nomor_surat: '474.4/003/XI/2026',
    id_jenis: 'JS-08',
    id_warga: 'WRG-005',
    id_petugas: 'USR-003',
    nama_petugas: 'Pak Bihi',
    tanggal_buat: '2026-11-22',
    keperluan: 'Persyaratan Administrasi Pendaftaran Formasi CPNS Kab. Kuningan 2026',
    keterangan_tambahan: 'Status hingga saat ini benar-benar belum pernah melangsungkan perkawinan/nikah',
    status: 'draft',
    tanggal_verifikasi: '',
    verified_by: '',
    catatan_penolakan: ''
  },
  {
    id: 'SRT-2026-004',
    nomor_surat: '474.1/004/XI/2026',
    id_jenis: 'JS-02',
    id_warga: 'WRG-004',
    id_petugas: 'USR-003',
    nama_petugas: 'Pak Bihi',
    tanggal_buat: '2026-11-21',
    keperluan: 'Pengurusan Bantuan Alsintan (Alat Mesin Pertanian) Kelompok Tani',
    keterangan_tambahan: 'Keterangan domisili untuk melengkapi data kelompok tani Mekar Sari Sindangjawa',
    status: 'draft',
    tanggal_verifikasi: '',
    verified_by: '',
    catatan_penolakan: ''
  },
  {
    id: 'SRT-2026-005',
    nomor_surat: '400.1.2/005/XI/2026',
    id_jenis: 'JS-05',
    id_warga: 'WRG-002',
    id_petugas: 'USR-003',
    nama_petugas: 'Pak Bihi',
    tanggal_buat: '2026-11-15',
    keperluan: 'Pengajuan Bantuan Sosial Tunai Kemensos',
    keterangan_tambahan: 'Pemohon saat ini sudah terdaftar sebagai tenaga pengajar aktif di instansi resmi',
    status: 'ditolak',
    tanggal_verifikasi: '2026-11-16',
    verified_by: 'H. TOTO KUSMANTA',
    catatan_penolakan: 'Data pemohon tercatat berstatus Guru dengan honorarium rutin, tidak memenuhi kriteria keterangan tidak bekerja.'
  },
  {
    id: 'SRT-2026-006',
    nomor_surat: '400.9/006/XII/2026',
    id_jenis: 'JS-01',
    id_warga: 'WRG-006',
    id_petugas: 'USR-003',
    nama_petugas: 'Pak Bihi',
    tanggal_buat: '2026-12-02',
    keperluan: 'Perpanjangan Kredit Modal Kerja Toko Sembako di Bank BJB',
    keterangan_tambahan: 'Nama Usaha: Toko Mandiri Suwandi, Bidang: Perdagangan Sembako, Omzet rata-rata Rp 15.000.000/bulan',
    status: 'disetujui',
    tanggal_verifikasi: '2026-12-03',
    verified_by: 'H. TOTO KUSMANTA',
    catatan_penolakan: ''
  },
  {
    id: 'SRT-2026-007',
    nomor_surat: '474.1/007/XII/2026',
    id_jenis: 'JS-02',
    id_warga: 'WRG-008',
    id_petugas: 'USR-003',
    nama_petugas: 'Pak Bihi',
    tanggal_buat: '2026-12-04',
    keperluan: 'Persyaratan Administrasi Pembuatan Rekening Gaji Karyawan',
    keterangan_tambahan: 'Pemohon berdomisili tetap di Blok Wage RT 007 / RW 003 Desa Sindangjawa sejak lahir',
    status: 'disetujui',
    tanggal_verifikasi: '2026-12-05',
    verified_by: 'H. TOTO KUSMANTA',
    catatan_penolakan: ''
  },
  {
    id: 'SRT-2026-008',
    nomor_surat: '400.1.9/008/XII/2026',
    id_jenis: 'JS-03',
    id_warga: 'WRG-009',
    id_petugas: 'USR-003',
    nama_petugas: 'Pak Bihi',
    tanggal_buat: '2026-12-06',
    keperluan: 'Pengajuan Bantuan Program Indonesia Pintar (PIP) Anak Sekolah',
    keterangan_tambahan: 'Pemohon merupakan orang tua tunggal (janda) dengan tanggungan 2 anak usia sekolah',
    status: 'disetujui',
    tanggal_verifikasi: '2026-12-07',
    verified_by: 'H. TOTO KUSMANTA',
    catatan_penolakan: ''
  },
  {
    id: 'SRT-2026-009',
    nomor_surat: '474.1/009/XII/2026',
    id_jenis: 'JS-04',
    id_warga: 'WRG-007',
    id_petugas: 'USR-003',
    nama_petugas: 'Pak Bihi',
    tanggal_buat: '2026-12-09',
    keperluan: 'Pengantar Pindah Domisili ke Kecamatan Luragung Mengikuti Suami',
    keterangan_tambahan: 'Alamat tujuan: Desa Cirahayu RT 002 / RW 001 Kec. Luragung Kab. Kuningan',
    status: 'draft',
    tanggal_verifikasi: '',
    verified_by: '',
    catatan_penolakan: ''
  },
  {
    id: 'SRT-2026-010',
    nomor_surat: '474.4/010/XII/2026',
    id_jenis: 'JS-08',
    id_warga: 'WRG-010',
    id_petugas: 'USR-003',
    nama_petugas: 'Pak Bihi',
    tanggal_buat: '2026-12-10',
    keperluan: 'Persyaratan Administrasi Pendaftaran Kerja di Pabrik Cikarang',
    keterangan_tambahan: 'Yang bersangkutan berstatus belum pernah menikah hingga surat ini diajukan',
    status: 'draft',
    tanggal_verifikasi: '',
    verified_by: '',
    catatan_penolakan: ''
  },
  {
    id: 'SRT-2026-011',
    nomor_surat: '400.9/011/XII/2026',
    id_jenis: 'JS-01',
    id_warga: 'WRG-010',
    id_petugas: 'USR-003',
    nama_petugas: 'Pak Bihi',
    tanggal_buat: '2026-12-11',
    keperluan: 'Pengajuan Pinjaman KUR Mikro Bank Mandiri',
    keterangan_tambahan: 'Usaha bengkel motor rumahan baru berjalan 2 minggu',
    status: 'ditolak',
    tanggal_verifikasi: '2026-12-12',
    verified_by: 'H. TOTO KUSMANTA',
    catatan_penolakan: 'Usaha belum memenuhi syarat minimal operasional 6 bulan dan belum melampirkan foto tempat usaha.'
  },
  {
    id: 'SRT-2026-012',
    nomor_surat: '400.1.2/012/XII/2026',
    id_jenis: 'JS-05',
    id_warga: 'WRG-001',
    id_petugas: 'USR-003',
    nama_petugas: 'Pak Bihi',
    tanggal_buat: '2026-12-13',
    keperluan: 'Kelengkapan Berkas Lamaran Pekerjaan Staf Administrasi',
    keterangan_tambahan: 'Pemohon berkelakuan baik dan tidak pernah tersangkut perkara hukum di wilayah Desa Sindangjawa',
    status: 'disetujui',
    tanggal_verifikasi: '2026-12-13',
    verified_by: 'H. TOTO KUSMANTA',
    catatan_penolakan: ''
  }
];

// Angka Romawi Bulan & Nama Bulan Bahasa Indonesia
const BULAN_ROMAWI = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

const NAMA_BULAN_INDONESIA = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];
