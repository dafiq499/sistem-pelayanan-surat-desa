/**
 * js/modules/verifikasi.js - Verifikasi & Pengesahan Surat (Kepala Desa & Sekdes)
 * Sistem Pelayanan Surat Desa Sindangjawa
 */

function renderTableVerifikasi() {
  const tbody = document.getElementById('table-verifikasi-body');
  if (!tbody) return;

  const keyword = (document.getElementById('search-verifikasi-input')?.value || '').toLowerCase().trim();
  const statusFilter = document.getElementById('filter-verifikasi-status')?.value;

  let list = SuratDB.getAll();

  if (statusFilter !== undefined && statusFilter !== '') {
    list = list.filter(s => s.status === statusFilter);
  }

  if (keyword) {
    list = list.filter(s => {
      const warga = WargaDB.getById(s.id_warga);
      return (
        s.nomor_surat.toLowerCase().includes(keyword) ||
        (warga && warga.nama.toLowerCase().includes(keyword)) ||
        (warga && warga.nik.includes(keyword))
      );
    });
  }

  tbody.innerHTML = '';

  if (list.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="8" class="empty-state">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
          <h4>Tidak ada surat yang memerlukan verifikasi</h4>
          <p>Semua draf surat permohonan telah selesai ditinjau.</p>
        </td>
      </tr>
    `;
    return;
  }

  list.forEach((s, idx) => {
    const warga = WargaDB.getById(s.id_warga) || { nama: 'Warga Terhapus', nik: '-' };
    const jenis = JenisSuratDB.getById(s.id_jenis) || { nama: 'Surat', singkatan: 'SRT' };

    let badgeClass = 'badge-draft';
    if (s.status === 'disetujui') badgeClass = 'badge-disetujui';
    if (s.status === 'ditolak') badgeClass = 'badge-ditolak';

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td style="text-align: center; color: var(--slate-400);">${idx + 1}</td>
      <td>${formatTanggalIndo(s.tanggal_buat)}</td>
      <td><strong>${s.nomor_surat}</strong></td>
      <td>
        <span class="badge badge-petugas">${jenis.singkatan}</span>
        <div style="font-size: 0.76rem; color: #64748b; margin-top: 2px;">${jenis.nama}</div>
      </td>
      <td>
        <strong>${warga.nama}</strong>
        <div style="font-size: 0.76rem; color: #64748b;">NIK: ${warga.nik}</div>
      </td>
      <td>${s.nama_petugas || 'Petugas Layanan'}</td>
      <td><span class="badge ${badgeClass}">${s.status}</span></td>
      <td style="text-align: center;">
        <div class="action-buttons" style="justify-content: center;">
          <button class="btn btn-secondary btn-sm" onclick="detailSurat('${s.id}')" title="Tinjau Isi Surat">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
            Tinjau
          </button>
          
          ${s.status === 'draft' ? `
            <button class="btn btn-success btn-sm" onclick="verifikasiSetujui('${s.id}')" title="Setujui dan Terbitkan Surat">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
              Setujui
            </button>
            <button class="btn btn-danger btn-sm" onclick="openModalTolakSurat('${s.id}')" title="Tolak Draf Surat">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
              Tolak
            </button>
          ` : `
            <span style="font-size: 0.76rem; color: #64748b;">Sudah diverifikasi (${s.verified_by || '-'})</span>
          `}
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function updateVerifikasiCounterBadge() {
  const badge = document.getElementById('badge-count-verifikasi');
  if (!badge) return;
  const draftSurat = SuratDB.getByStatus('draft');
  const count = draftSurat.length;
  if (count > 0 && Auth.canAccessMenu('menu-verifikasi')) {
    badge.textContent = count;
    badge.style.display = 'inline-block';
  } else {
    badge.style.display = 'none';
  }
}

function verifikasiSetujui(suratId) {
  const surat = SuratDB.getById(suratId);
  if (!surat) return;

  const warga = WargaDB.getById(surat.id_warga) || { nama: 'Warga' };
  const user = Auth.getCurrentUser();

  if (confirm(`SETUJUI PENERBITAN SURAT DINAS?\n\nNomor: ${surat.nomor_surat}\nPemohon: ${warga.nama}\n\nSurat yang disetujui akan resmi berstatus sah dan dapat dicetak.`)) {
    try {
      SuratDB.updateStatus(suratId, 'disetujui', user.nama_lengkap);
      showToast('Surat Disetujui', `Naskah dinas ${surat.nomor_surat} telah disahkan dan siap dicetak.`, 'success');
      renderTableVerifikasi();
      updateVerifikasiCounterBadge();
    } catch (err) {
      showToast('Gagal Verifikasi', err.message, 'error');
    }
  }
}

function openModalTolakSurat(suratId) {
  document.getElementById('form-tolak-surat').reset();
  document.getElementById('tolak-surat-id').value = suratId;
  openModal('modal-tolak-surat');
}

function handleConfirmTolakSurat(e) {
  e.preventDefault();
  const suratId = document.getElementById('tolak-surat-id').value;
  const catatan = document.getElementById('tolak-catatan').value.trim();
  const user = Auth.getCurrentUser();

  try {
    SuratDB.updateStatus(suratId, 'ditolak', user.nama_lengkap, catatan);
    showToast('Surat Ditolak', 'Catatan koreksi telah disimpan untuk ditindaklanjuti petugas.', 'warning');
    closeModal('modal-tolak-surat');
    renderTableVerifikasi();
    updateVerifikasiCounterBadge();
  } catch (err) {
    showToast('Kesalahan', err.message, 'error');
  }
}
