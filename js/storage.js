/**
 * js/storage.js - Adapter LocalStorage & Penomoran Otomatis Realtime
 * Sistem Pelayanan Surat Desa Sindangjawa
 */

function initDatabase(forceReset = false) {
  if (forceReset || !localStorage.getItem(STORAGE_KEYS.INITIALIZED)) {
    localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(INITIAL_CONFIG));
    localStorage.setItem(STORAGE_KEYS.PENGGUNA, JSON.stringify(INITIAL_PENGGUNA));
    localStorage.setItem(STORAGE_KEYS.JENIS_SURAT, JSON.stringify(INITIAL_JENIS_SURAT));
    localStorage.setItem(STORAGE_KEYS.WARGA, JSON.stringify(INITIAL_WARGA));
    localStorage.setItem(STORAGE_KEYS.SURAT, JSON.stringify(INITIAL_SURAT));
    localStorage.setItem(STORAGE_KEYS.INITIALIZED, 'true');
    console.log('[Storage] Inisialisasi basis data awal berhasil.');
  } else {
    // Sinkronisasi otomatis data pengguna & konfigurasi jika ada versi lama
    try {
      const rawUsers = localStorage.getItem(STORAGE_KEYS.PENGGUNA);
      if (rawUsers && rawUsers.includes('Kuwu')) {
        const cleaned = rawUsers.replace(/\s*\(\s*Kuwu\s*\)/gi, '').replace(/\s*\/\s*Kuwu/gi, '').replace(/Kuwu/gi, 'Kepala Desa');
        localStorage.setItem(STORAGE_KEYS.PENGGUNA, cleaned);
      }
      const rawCfg = localStorage.getItem(STORAGE_KEYS.CONFIG);
      if (rawCfg && rawCfg.includes('Kuwu')) {
        const cleanedCfg = rawCfg.replace(/\s*\(\s*Kuwu\s*\)/gi, '').replace(/\s*\/\s*Kuwu/gi, '').replace(/Kuwu/gi, 'Kepala Desa');
        localStorage.setItem(STORAGE_KEYS.CONFIG, cleanedCfg);
      }
    } catch (e) {}
  }
}

function getStorage(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error(`Gagal membaca ${key}:`, e);
    return [];
  }
}

function setStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (e) {
    console.error(`Gagal menyimpan ${key}:`, e);
    return false;
  }
}

const WargaDB = {
  getAll: () => getStorage(STORAGE_KEYS.WARGA),
  getById: (id) => getStorage(STORAGE_KEYS.WARGA).find(w => w.id === id),
  getByNik: (nik) => getStorage(STORAGE_KEYS.WARGA).find(w => w.nik === nik),
  add: (warga) => {
    const list = getStorage(STORAGE_KEYS.WARGA);
    if (list.some(w => w.nik === warga.nik)) {
      throw new Error(`NIK ${warga.nik} sudah terdaftar di sistem!`);
    }
    const newId = `WRG-${String(list.length + 1).padStart(3, '0')}`;
    const newWarga = { ...warga, id: newId };
    list.unshift(newWarga);
    setStorage(STORAGE_KEYS.WARGA, list);
    return newWarga;
  },
  update: (id, warga) => {
    const list = getStorage(STORAGE_KEYS.WARGA);
    const index = list.findIndex(w => w.id === id);
    if (index === -1) throw new Error('Data warga tidak ditemukan');
    if (list.some((w, idx) => w.nik === warga.nik && idx !== index)) {
      throw new Error(`NIK ${warga.nik} sudah digunakan oleh warga lain!`);
    }
    list[index] = { ...list[index], ...warga };
    setStorage(STORAGE_KEYS.WARGA, list);
    return list[index];
  },
  delete: (id) => {
    const list = getStorage(STORAGE_KEYS.WARGA);
    const suratList = getStorage(STORAGE_KEYS.SURAT);
    if (suratList.some(s => s.id_warga === id)) {
      throw new Error('Warga tidak dapat dihapus karena sudah memiliki riwayat surat dalam sistem.');
    }
    const filtered = list.filter(w => w.id !== id);
    setStorage(STORAGE_KEYS.WARGA, filtered);
    return true;
  }
};

const JenisSuratDB = {
  getAll: () => getStorage(STORAGE_KEYS.JENIS_SURAT),
  getById: (id) => getStorage(STORAGE_KEYS.JENIS_SURAT).find(j => j.id === id),
  add: (jenis) => {
    const list = getStorage(STORAGE_KEYS.JENIS_SURAT);
    const newId = `JS-${String(list.length + 1).padStart(2, '0')}`;
    const newItem = { ...jenis, id: newId };
    list.push(newItem);
    setStorage(STORAGE_KEYS.JENIS_SURAT, list);
    return newItem;
  },
  update: (id, jenis) => {
    const list = getStorage(STORAGE_KEYS.JENIS_SURAT);
    const index = list.findIndex(j => j.id === id);
    if (index === -1) throw new Error('Jenis surat tidak ditemukan');
    list[index] = { ...list[index], ...jenis };
    setStorage(STORAGE_KEYS.JENIS_SURAT, list);
    return list[index];
  },
  delete: (id) => {
    const list = getStorage(STORAGE_KEYS.JENIS_SURAT);
    const suratList = getStorage(STORAGE_KEYS.SURAT);
    if (suratList.some(s => s.id_jenis === id)) {
      throw new Error('Jenis surat tidak dapat dihapus karena sudah ada arsip surat yang menggunakannya.');
    }
    const filtered = list.filter(j => j.id !== id);
    setStorage(STORAGE_KEYS.JENIS_SURAT, filtered);
    return true;
  }
};

const SuratDB = {
  getAll: () => getStorage(STORAGE_KEYS.SURAT),
  getById: (id) => getStorage(STORAGE_KEYS.SURAT).find(s => s.id === id),
  getByStatus: (status) => getStorage(STORAGE_KEYS.SURAT).filter(s => s.status === status),

  generateNomorSurat: (idJenisSurat, customDate = null) => {
    const jenis = JenisSuratDB.getById(idJenisSurat);
    if (!jenis) return '';

    const date = customDate ? new Date(customDate) : new Date();
    const tahun = date.getFullYear();
    const bulanRomawi = BULAN_ROMAWI[date.getMonth()];

    const allSurat = getStorage(STORAGE_KEYS.SURAT);
    const suratTahunIni = allSurat.filter(s => {
      const sDate = new Date(s.tanggal_buat);
      return sDate.getFullYear() === tahun;
    });

    const noUrut = String(suratTahunIni.length + 1).padStart(3, '0');
    return `${jenis.kode}/${noUrut}/${bulanRomawi}/${tahun}`;
  },

  add: (suratData) => {
    const list = getStorage(STORAGE_KEYS.SURAT);
    const date = new Date();
    const tahun = date.getFullYear();
    const newId = `SRT-${tahun}-${String(list.length + 1).padStart(3, '0')}`;
    
    const newSurat = {
      ...suratData,
      id: newId,
      status: 'draft',
      tanggal_verifikasi: '',
      verified_by: '',
      catatan_penolakan: ''
    };

    list.unshift(newSurat);
    setStorage(STORAGE_KEYS.SURAT, list);
    return newSurat;
  },

  updateStatus: (id, status, verifikatorName, catatan = '') => {
    const list = getStorage(STORAGE_KEYS.SURAT);
    const index = list.findIndex(s => s.id === id);
    if (index === -1) throw new Error('Surat tidak ditemukan');

    const todayStr = new Date().toISOString().split('T')[0];
    list[index].status = status;
    list[index].tanggal_verifikasi = todayStr;
    list[index].verified_by = verifikatorName;
    list[index].catatan_penolakan = catatan || '';

    setStorage(STORAGE_KEYS.SURAT, list);
    return list[index];
  },

  delete: (id) => {
    const list = getStorage(STORAGE_KEYS.SURAT);
    const filtered = list.filter(s => s.id !== id);
    setStorage(STORAGE_KEYS.SURAT, filtered);
    return true;
  }
};

const PenggunaDB = {
  getAll: () => getStorage(STORAGE_KEYS.PENGGUNA),
  getById: (id) => getStorage(STORAGE_KEYS.PENGGUNA).find(u => u.id === id),
  getByUsername: (username) => {
    const clean = (username || '').toLowerCase().trim();
    return getStorage(STORAGE_KEYS.PENGGUNA).find(u => {
      const uName = (u.username || '').toLowerCase();
      if (uName === clean) return true;
      if (u.role === 'kepala_desa' && (clean === 'kades' || clean === 'kuwu' || clean === 'kepala_desa')) return true;
      return false;
    });
  },
  add: (user) => {
    const list = getStorage(STORAGE_KEYS.PENGGUNA);
    if (list.some(u => u.username.toLowerCase() === user.username.toLowerCase())) {
      throw new Error(`Username ${user.username} sudah digunakan!`);
    }
    const newId = `USR-${String(list.length + 1).padStart(3, '0')}`;
    const newUser = { ...user, id: newId };
    list.push(newUser);
    setStorage(STORAGE_KEYS.PENGGUNA, list);
    return newUser;
  },
  update: (id, user) => {
    const list = getStorage(STORAGE_KEYS.PENGGUNA);
    const index = list.findIndex(u => u.id === id);
    if (index === -1) throw new Error('Pengguna tidak ditemukan');
    if (list.some((u, idx) => u.username.toLowerCase() === user.username.toLowerCase() && idx !== index)) {
      throw new Error(`Username ${user.username} sudah digunakan oleh akun lain!`);
    }
    list[index] = { ...list[index], ...user };
    setStorage(STORAGE_KEYS.PENGGUNA, list);
    return list[index];
  },
  delete: (id) => {
    const list = getStorage(STORAGE_KEYS.PENGGUNA);
    if (list.length <= 1) {
      throw new Error('Minimal harus ada 1 pengguna di sistem.');
    }
    const filtered = list.filter(u => u.id !== id);
    setStorage(STORAGE_KEYS.PENGGUNA, filtered);
    return true;
  }
};

const ConfigDB = {
  get: () => {
    const data = getStorage(STORAGE_KEYS.CONFIG);
    return data && Object.keys(data).length > 0 ? data : INITIAL_CONFIG;
  },
  save: (config) => {
    setStorage(STORAGE_KEYS.CONFIG, config);
    return config;
  }
};

function formatTanggalIndo(dateStr) {
  if (!dateStr) return '-';
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  const tgl = d.getDate();
  const bln = NAMA_BULAN_INDONESIA[d.getMonth()];
  const thn = d.getFullYear();
  return `${tgl} ${bln} ${thn}`;
}

// Inisialisasi awal saat berkas dimuat
initDatabase(false);
