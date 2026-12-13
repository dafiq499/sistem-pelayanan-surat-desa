/**
 * js/loader.js - Dynamic Component Loader
 * Sistem Pelayanan Surat Desa Sindangjawa
 * Memuat file-file modular HTML dari folder html/ ke dalam DOM
 */

const AppLoader = {
  components: [
    { id: 'login-placeholder', file: 'html/login.html' },
    { id: 'header-placeholder', file: 'html/header.html' },
    { id: 'navbar-placeholder', file: 'html/navbar.html' },
    { id: 'footer-placeholder', file: 'html/footer.html' }
  ],

  views: [
    'html/views/dashboard.html',
    'html/views/warga.html',
    'html/views/buat-surat.html',
    'html/views/verifikasi.html',
    'html/views/register.html',
    'html/views/jenis-surat.html',
    'html/views/pengguna.html',
    'html/views/laporan.html'
  ],

  modals: [
    'html/modals/modal-warga.html',
    'html/modals/modal-pilih-warga.html',
    'html/modals/modal-detail-surat.html',
    'html/modals/modal-tolak-surat.html',
    'html/modals/modal-jenis-surat.html',
    'html/modals/modal-pengguna.html'
  ],

  async fetchHtml(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Gagal memuat ${url}: HTTP ${res.status}`);
    return await res.text();
  },

  async loadAll() {
    try {
      // 1. Muat komponen dasar utama
      for (const comp of this.components) {
        const html = await this.fetchHtml(comp.file);
        const el = document.getElementById(comp.id);
        if (el) el.outerHTML = html;
      }

      // 2. Muat semua views ke dalam #app-main
      const mainEl = document.getElementById('app-main');
      if (mainEl) {
        const viewContents = await Promise.all(this.views.map(f => this.fetchHtml(f)));
        mainEl.innerHTML = viewContents.join('\n');
      }

      // 3. Muat semua modal dialog ke dalam #modals-container
      const modalsContainer = document.getElementById('modals-container');
      if (modalsContainer) {
        const modalContents = await Promise.all(this.modals.map(f => this.fetchHtml(f)));
        modalsContainer.innerHTML = modalContents.join('\n');
      }

      // Sembunyikan loading screen jika ada
      const loadingScreen = document.getElementById('app-loading-screen');
      if (loadingScreen) loadingScreen.style.display = 'none';

      return true;
    } catch (err) {
      console.error('Error saat memuat komponen HTML modular:', err);
      this.showCorsError();
      return false;
    }
  },

  showCorsError() {
    const loadingScreen = document.getElementById('app-loading-screen');
    if (loadingScreen) {
      loadingScreen.innerHTML = `
        <div style="max-width: 560px; margin: 40px auto; padding: 28px; background: #ffffff; border-radius: 12px; box-shadow: 0 4px 25px rgba(0,0,0,0.12); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; text-align: center; color: #1e293b;">
          <div style="font-size: 42px; margin-bottom: 12px;">🏛️</div>
          <h2 style="font-size: 20px; color: #0f5132; margin-bottom: 8px;">Sistem Pelayanan Surat Desa Sindangjawa</h2>
          <p style="font-size: 13.5px; color: #475569; line-height: 1.6; margin-bottom: 18px;">
            Aplikasi ini telah dirancang dengan struktur <strong>modular</strong> (file HTML, CSS, dan JS terpisah rapi). 
            Browser membatasi pembacaan file HTML modular jika dibuka langsung dengan klik ganda via <code>file:///</code> (CORS security).
          </p>
          <div style="text-align: left; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 14px 16px; font-size: 13px; margin-bottom: 20px;">
            <strong style="color: #0f5132;">Cara Menjalankan Aplikasi:</strong>
            <ol style="margin: 8px 0 0 18px; padding: 0; line-height: 1.8; color: #334155;">
              <li>Klik dua kali file <strong><code>buka-aplikasi.bat</code></strong> di folder proyek ini (Otomatis & Praktis), ATAU</li>
              <li>Buka di VS Code dan klik kanan <code>index.html</code> &rarr; <strong>Open with Live Server</strong>, ATAU</li>
              <li>Jalankan terminal: <code>python -m http.server 8080</code> lalu buka browser.</li>
            </ol>
          </div>
          <a href="http://localhost:8080" style="display: inline-block; padding: 10px 22px; background: #166534; color: #ffffff; text-decoration: none; border-radius: 6px; font-weight: 600; font-size: 14px; box-shadow: 0 2px 6px rgba(22,101,52,0.3);">
            Buka di Localhost:8080 &rarr;
          </a>
        </div>
      `;
      loadingScreen.style.display = 'block';
    }
  }
};
