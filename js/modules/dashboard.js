/**
 * js/modules/dashboard.js - Panel Statistik & Aktivitas Terkini
 * Sistem Pelayanan Surat Desa Sindangjawa
 */

function renderDashboard() {
  const user = Auth.getCurrentUser();
  if (!user) return;

  const wargaList = WargaDB.getAll();
  const suratList = SuratDB.getAll();

  const totalWarga = wargaList.length;
  const totalSurat = suratList.length;
  const totalDraft = suratList.filter(s => s.status === 'draft').length;
  const totalDisetujui = suratList.filter(s => s.status === 'disetujui').length;
  const totalDitolak = suratList.filter(s => s.status === 'ditolak').length;

  document.getElementById('stat-total-warga').textContent = totalWarga;
  document.getElementById('stat-total-surat').textContent = totalSurat;
  document.getElementById('stat-surat-draft').textContent = totalDraft;
  document.getElementById('stat-surat-disetujui').textContent = totalDisetujui;
  document.getElementById('stat-surat-ditolak').textContent = totalDitolak;

  const welcomeText = document.getElementById('dash-welcome-text');
  const welcomeDesc = document.getElementById('dash-welcome-desc');
  const rolePill = document.getElementById('dash-user-role-pill');

  if (user.role === 'petugas') {
    welcomeText.textContent = `Selamat Bertugas, ${user.nama_lengkap}!`;
    welcomeDesc.textContent = `Anda bertugas sebagai Petugas Layanan & Kasi Pemerintahan dalam melayani penerbitan draf surat kependudukan warga Desa Sindangjawa.`;
    rolePill.textContent = `Role: Petugas Pelayanan (${user.jabatan})`;
  } else if (user.role === 'kepala_desa') {
    welcomeText.textContent = `Selamat Datang, Bapak ${user.nama_lengkap}`;
    welcomeDesc.textContent = `Saat ini terdapat ${totalDraft} draf surat permohonan warga yang menunggu peninjauan dan persetujuan legalitas Anda.`;
    rolePill.textContent = `Role: Kepala Desa Sindangjawa`;
  } else {
    welcomeText.textContent = `Selamat Datang, ${user.nama_lengkap}`;
    welcomeDesc.textContent = `Sistem Pengelolaan Administrasi Persuratan Desa Sindangjawa beroperasi normal dalam kendali penuh Anda.`;
    rolePill.textContent = `Role: Sekretaris Desa (Super Administrator)`;
  }

  const tbody = document.getElementById('table-dashboard-recent-surat');
  tbody.innerHTML = '';

  const recentSurat = suratList.slice(0, 5);
  if (recentSurat.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" class="empty-state">Belum ada aktivitas pelayanan surat.</td></tr>`;
    return;
  }

  recentSurat.forEach(s => {
    const warga = WargaDB.getById(s.id_warga) || { nama: 'Warga Terhapus' };
    const jenis = JenisSuratDB.getById(s.id_jenis) || { singkatan: 'SURAT' };

    let badgeClass = 'badge-draft';
    if (s.status === 'disetujui') badgeClass = 'badge-disetujui';
    if (s.status === 'ditolak') badgeClass = 'badge-ditolak';

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${s.nomor_surat}</strong></td>
      <td>${formatTanggalIndo(s.tanggal_buat)}</td>
      <td><span class="badge badge-petugas">${jenis.singkatan}</span></td>
      <td>${warga.nama}</td>
      <td><span style="font-size: 0.82rem; color: #475569;">${s.keperluan}</span></td>
      <td><span class="badge ${badgeClass}">${s.status}</span></td>
      <td style="text-align: center;">
        <button class="btn btn-secondary btn-sm" onclick="detailSurat('${s.id}')">Lihat Detail</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}
