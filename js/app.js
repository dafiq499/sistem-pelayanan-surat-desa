/**
 * js/app.js - Pengendali Utama Sesi & Router Aplikasi
 * Sistem Pelayanan Surat Desa Sindangjawa
 */

function bindGlobalEvents() {
  const formLogin = document.getElementById('form-login');
  if (formLogin) {
    formLogin.addEventListener('submit', (e) => {
      e.preventDefault();
      const username = document.getElementById('login-username').value;
      const password = document.getElementById('login-password').value;

      const res = Auth.login(username, password);
      if (res.success) {
        showToast('Login Berhasil', `Selamat datang kembali, ${res.user.nama_lengkap}!`, 'success');
        formLogin.reset();
        initAppSession();
        window.location.hash = '#dashboard';
      } else {
        showToast('Gagal Masuk', res.message, 'error');
      }
    });
  }
}

function handleLogout() {
  if (confirm('Apakah Anda yakin ingin keluar dari sistem?')) {
    Auth.logout();
    showToast('Berhasil Keluar', 'Sesi Anda telah diakhiri dengan aman.', 'info');
    initAppSession();
  }
}

function initAppSession() {
  const isLoggedIn = Auth.isLoggedIn();
  const loginScreen = document.getElementById('login-screen');
  const appHeader = document.getElementById('app-header');
  const appNavbar = document.getElementById('app-navbar');
  const appMain = document.getElementById('app-main');
  const appFooter = document.getElementById('app-footer');

  if (!isLoggedIn) {
    if (loginScreen) loginScreen.style.display = 'flex';
    if (appHeader) appHeader.style.display = 'none';
    if (appNavbar) appNavbar.style.display = 'none';
    if (appMain) appMain.style.display = 'none';
    if (appFooter) appFooter.style.display = 'none';
    return;
  }

  if (loginScreen) loginScreen.style.display = 'none';
  if (appHeader) appHeader.style.display = 'block';
  if (appNavbar) appNavbar.style.display = 'block';
  if (appMain) appMain.style.display = 'block';
  if (appFooter) appFooter.style.display = 'block';

  const user = Auth.getCurrentUser();

  const nameEl = document.getElementById('user-display-name');
  if (nameEl) nameEl.textContent = user.nama_lengkap;

  const roleEl = document.getElementById('user-display-role');
  if (roleEl) roleEl.textContent = user.jabatan;

  const initials = user.nama_lengkap
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(w => w[0].toUpperCase())
    .join('');
  const avatarEl = document.getElementById('user-avatar-initial');
  if (avatarEl) avatarEl.textContent = initials || 'SJ';

  const menuIds = [
    'menu-dashboard',
    'menu-warga',
    'menu-buat-surat',
    'menu-verifikasi',
    'menu-register-surat',
    'menu-jenis-surat',
    'menu-pengguna',
    'menu-laporan'
  ];

  menuIds.forEach(mId => {
    const el = document.getElementById(mId);
    if (el) {
      el.style.display = Auth.canAccessMenu(mId) ? 'inline-flex' : 'none';
    }
  });

  const btnQuickBuat = document.getElementById('btn-quick-buat-surat');
  const btnQuickWarga = document.getElementById('btn-quick-tambah-warga');
  const btnQuickVerif = document.getElementById('btn-quick-verifikasi');
  const btnQuickLapor = document.getElementById('btn-quick-laporan');

  if (btnQuickBuat) btnQuickBuat.style.display = Auth.canAccessMenu('menu-buat-surat') ? 'inline-flex' : 'none';
  if (btnQuickWarga) btnQuickWarga.style.display = Auth.canAccessMenu('menu-warga') ? 'inline-flex' : 'none';
  if (btnQuickVerif) btnQuickVerif.style.display = Auth.canAccessMenu('menu-verifikasi') ? 'inline-flex' : 'none';
  if (btnQuickLapor) btnQuickLapor.style.display = Auth.canAccessMenu('menu-laporan') ? 'inline-flex' : 'none';

  updateVerifikasiCounterBadge();
  handleRoute();
}

function handleRoute() {
  if (!Auth.isLoggedIn()) return;

  const rawHash = window.location.hash || '#dashboard';
  const cleanHash = rawHash.replace('#', '');
  const menuId = `menu-${cleanHash}`;
  const targetSectionId = `view-${cleanHash}`;

  if (cleanHash !== 'dashboard' && !Auth.canAccessMenu(menuId)) {
    showToast('Akses Dibatasi', 'Role akun Anda tidak memiliki hak akses ke menu tersebut.', 'warning');
    window.location.hash = '#dashboard';
    return;
  }

  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('href') === `#${cleanHash}`) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  document.querySelectorAll('.view-section').forEach(sec => {
    sec.classList.remove('active');
  });

  const activeSection = document.getElementById(targetSectionId);
  if (activeSection) {
    activeSection.classList.add('active');
    loadViewData(cleanHash);
  } else {
    const dashSec = document.getElementById('view-dashboard');
    if (dashSec) dashSec.classList.add('active');
    loadViewData('dashboard');
  }
}

window.addEventListener('hashchange', handleRoute);

function loadViewData(route) {
  switch (route) {
    case 'dashboard':
      renderDashboard();
      break;
    case 'warga':
      renderTableWarga();
      break;
    case 'buat-surat':
      initFormBuatSurat();
      break;
    case 'verifikasi':
      renderTableVerifikasi();
      break;
    case 'register-surat':
      initRegisterSuratView();
      break;
    case 'jenis-surat':
      renderTableJenisSurat();
      break;
    case 'pengguna':
      renderTablePengguna();
      break;
    case 'laporan':
      initLaporanView();
      break;
  }
  updateVerifikasiCounterBadge();
}

document.addEventListener('DOMContentLoaded', async () => {
  const loaded = await AppLoader.loadAll();
  if (loaded) {
    bindGlobalEvents();
    initAppSession();
  }
});
