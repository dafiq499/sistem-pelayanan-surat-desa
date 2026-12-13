/**
 * js/auth.js - Autentikasi Pengguna & Hak Akses Menu (RBAC)
 * Sistem Pelayanan Surat Desa Sindangjawa
 */

const SESSION_KEY = 'sindangjawa_active_session';

const MENU_PERMISSIONS = {
  'menu-dashboard': ['petugas', 'kepala_desa', 'sekretaris_desa'],
  'menu-warga': ['petugas', 'sekretaris_desa'],
  'menu-buat-surat': ['petugas', 'sekretaris_desa'],
  'menu-verifikasi': ['kepala_desa', 'sekretaris_desa'],
  'menu-register-surat': ['petugas', 'kepala_desa', 'sekretaris_desa'],
  'menu-jenis-surat': ['sekretaris_desa'],
  'menu-pengguna': ['sekretaris_desa'],
  'menu-laporan': ['kepala_desa', 'sekretaris_desa']
};

const ROLE_DETAILS = {
  'petugas': {
    title: 'Petugas / Kasi Pemerintahan',
    badgeClass: 'badge-petugas',
    color: '#0284c7',
    desc: 'Layanan administrasi kependudukan & penerbitan draf surat'
  },
  'kepala_desa': {
    title: 'Kepala Desa',
    badgeClass: 'badge-kuwu',
    color: '#7c3aed',
    desc: 'Persetujuan / verifikasi surat & pemantauan laporan pelayanan'
  },
  'sekretaris_desa': {
    title: 'Sekretaris Desa (Super Admin)',
    badgeClass: 'badge-sekdes',
    color: '#15803d',
    desc: 'Akses penuh seluruh modul, data master & verifikasi naskah'
  }
};

const Auth = {
  isLoggedIn: () => {
    return sessionStorage.getItem(SESSION_KEY) !== null;
  },

  getCurrentUser: () => {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const user = JSON.parse(raw);
      if (user && user.jabatan) {
        user.jabatan = user.jabatan.replace(/\s*\(\s*Kuwu\s*\)/gi, '').replace(/\s*\/\s*Kuwu/gi, '').trim();
      }
      return user;
    } catch (e) {
      console.error('Error membaca sesi:', e);
      return null;
    }
  },

  login: (username, password) => {
    if (!username || !password) {
      return { success: false, message: 'Harap isi nama pengguna dan kata sandi!' };
    }

    const user = PenggunaDB.getByUsername(username.trim());
    if (!user) {
      return { success: false, message: 'Nama pengguna tidak terdaftar dalam sistem!' };
    }

    if (user.password !== password) {
      return { success: false, message: 'Kata sandi tidak sesuai!' };
    }

    const sessionData = {
      id: user.id,
      username: user.username,
      nama_lengkap: user.nama_lengkap,
      jabatan: user.jabatan.replace(/\s*\(\s*Kuwu\s*\)/gi, '').replace(/\s*\/\s*Kuwu/gi, '').trim(),
      role: user.role,
      no_hp: user.no_hp || '',
      login_time: new Date().toISOString()
    };

    sessionStorage.setItem(SESSION_KEY, JSON.stringify(sessionData));
    return { success: true, user: sessionData };
  },

  logout: () => {
    sessionStorage.removeItem(SESSION_KEY);
    window.location.hash = '';
    return true;
  },

  hasRole: (...allowedRoles) => {
    const user = Auth.getCurrentUser();
    if (!user) return false;
    return allowedRoles.includes(user.role);
  },

  canAccessMenu: (menuId) => {
    const user = Auth.getCurrentUser();
    if (!user) return false;
    const allowed = MENU_PERMISSIONS[menuId];
    return allowed ? allowed.includes(user.role) : false;
  },

  getRoleMeta: (roleKey) => {
    return ROLE_DETAILS[roleKey] || {
      title: roleKey,
      badgeClass: 'badge-default',
      color: '#475569',
      desc: ''
    };
  }
};
