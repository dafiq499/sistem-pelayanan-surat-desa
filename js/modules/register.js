/**
 * js/modules/register.js - Buku Register & Riwayat Arsip Pelayanan
 * Sistem Pelayanan Surat Desa Sindangjawa
 */

function initRegisterSuratView() {
  const select = document.getElementById('filter-register-jenis');
  select.innerHTML = '<option value="">Semua Jenis Surat</option>';
  const jenisList = JenisSuratDB.getAll();
  jenisList.forEach(j => {
    const opt = document.createElement('option');
    opt.value = j.id;
    opt.textContent = `${j.singkatan} - ${j.nama}`;
    select.appendChild(opt);
  });

  renderTableRegister();
}

function renderTableRegister() {
  const tbody = document.getElementById('table-register-body');
  if (!tbody) return;

  const keyword = (document.getElementById('search-register-input')?.value || '').toLowerCase().trim();
  const jenisFilter = document.getElementById('filter-register-jenis')?.value || '';
  const statusFilter = document.getElementById('filter-register-status')?.value || '';

  let list = SuratDB.getAll();

  if (jenisFilter) {
    list = list.filter(s => s.id_jenis === jenisFilter);
  }

  if (statusFilter) {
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
        <td colspan="9" class="empty-state">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/></svg>
          <h4>Tidak ada riwayat surat ditemukan</h4>
          <p>Belum ada permohonan yang sesuai kriteria pencarian.</p>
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

    const isApproved = s.status === 'disetujui';

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td style="text-align: center; color: var(--slate-400);">${idx + 1}</td>
      <td>${formatTanggalIndo(s.tanggal_buat)}</td>
      <td><strong>${s.nomor_surat}</strong></td>
      <td><span class="badge badge-petugas">${jenis.singkatan}</span></td>
      <td>
        <strong>${warga.nama}</strong>
        <div style="font-size: 0.76rem; color: #64748b;">NIK: ${warga.nik}</div>
      </td>
      <td><span style="font-size: 0.82rem; color: #475569;">${s.keperluan}</span></td>
      <td><span class="badge ${badgeClass}">${s.status}</span></td>
      <td><span style="font-size: 0.82rem;">${s.verified_by || '-'}</span></td>
      <td style="text-align: center;">
        <div class="action-buttons" style="justify-content: center;">
          <button class="btn btn-secondary btn-sm" onclick="detailSurat('${s.id}')" title="Lihat Detail Naskah">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
            Detail
          </button>
          
          ${isApproved ? `
            <button class="btn btn-success btn-sm" onclick="cetakSurat('${s.id}')" title="Cetak Naskah Resmi Desa">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
              Cetak
            </button>
          ` : `
            <button class="btn btn-secondary btn-sm" onclick="cetakSurat('${s.id}')" style="opacity: 0.65;" title="Surat tidak dapat dicetak karena status saat ini masih '${s.status}'">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
              Cetak (Kunci)
            </button>
          `}

          ${Auth.hasRole('sekretaris_desa', 'petugas') ? `
            <button class="btn btn-danger btn-sm btn-icon-only" onclick="deleteSurat('${s.id}')" title="Hapus Naskah">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/></svg>
            </button>
          ` : ''}
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function deleteSurat(id) {
  const surat = SuratDB.getById(id);
  if (!surat) return;

  if (confirm(`Apakah Anda yakin ingin menghapus arsip surat nomor:\n"${surat.nomor_surat}"?`)) {
    SuratDB.delete(id);
    showToast('Surat Dihapus', 'Arsip surat berhasil dihapus dari register.', 'info');
    renderTableRegister();
    if (window.location.hash === '#dashboard') renderDashboard();
  }
}

function detailSurat(suratId) {
  const surat = SuratDB.getById(suratId);
  if (!surat) return;

  const warga = WargaDB.getById(surat.id_warga) || { nama: 'Warga Terhapus', nik: '-' };
  const jenis = JenisSuratDB.getById(surat.id_jenis) || { nama: 'Surat Keterangan', kode: '400' };

  let badgeClass = 'badge-draft';
  if (surat.status === 'disetujui') badgeClass = 'badge-disetujui';
  if (surat.status === 'ditolak') badgeClass = 'badge-ditolak';

  const modalBody = document.getElementById('modal-detail-surat-body');
  modalBody.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 16px; border-bottom: 1px solid var(--slate-200); padding-bottom: 12px;">
      <div>
        <h3 style="font-size: 1.15rem; color: var(--slate-900);">${jenis.nama}</h3>
        <p style="font-family: monospace; font-size: 1rem; color: #0284c7; font-weight: bold; margin-top: 2px;">
          Nomor: ${surat.nomor_surat}
        </p>
      </div>
      <div>
        <span class="badge ${badgeClass}" style="font-size: 0.85rem; padding: 5px 12px;">Status: ${surat.status.toUpperCase()}</span>
      </div>
    </div>

    ${surat.status === 'ditolak' ? `
      <div style="background: #fee2e2; border: 1px solid #fecaca; border-radius: var(--radius-md); padding: 12px 16px; margin-bottom: 16px;">
        <strong style="color: #991b1b; display: block; font-size: 0.85rem; margin-bottom: 2px;">Catatan Penolakan oleh ${surat.verified_by || 'Kepala Desa'}:</strong>
        <p style="color: #7f1d1d; font-size: 0.85rem;">${surat.catatan_penolakan || 'Tidak ada catatan terlampir.'}</p>
      </div>
    ` : ''}

    <div class="autofill-preview-card" style="margin-bottom: 16px;">
      <h4 style="font-size: 0.9rem; font-weight: bold; color: var(--primary-dark); margin-bottom: 10px;">
        Identitas Pemohon
      </h4>
      <div class="autofill-grid">
        <div class="autofill-item">
          <span class="autofill-label">Nama Pemohon</span>
          <span class="autofill-val">${warga.nama || '-'}</span>
        </div>
        <div class="autofill-item">
          <span class="autofill-label">NIK</span>
          <span class="autofill-val">${warga.nik || '-'}</span>
        </div>
        <div class="autofill-item">
          <span class="autofill-label">No. KK</span>
          <span class="autofill-val">${warga.no_kk || '-'}</span>
        </div>
        <div class="autofill-item">
          <span class="autofill-label">Tempat, Tgl Lahir</span>
          <span class="autofill-val">${warga.tempat_lahir || '-'}, ${warga.tanggal_lahir ? formatTanggalIndo(warga.tanggal_lahir) : '-'}</span>
        </div>
        <div class="autofill-item">
          <span class="autofill-label">Jenis Kelamin / Agama</span>
          <span class="autofill-val">${warga.jenis_kelamin || '-'} / ${warga.agama || '-'}</span>
        </div>
        <div class="autofill-item">
          <span class="autofill-label">Pekerjaan</span>
          <span class="autofill-val">${warga.pekerjaan || '-'}</span>
        </div>
        <div class="autofill-item" style="grid-column: 1 / -1;">
          <span class="autofill-label">Alamat / Dusun</span>
          <span class="autofill-val">${warga.alamat || '-'}, ${warga.dusun || '-'} RT ${warga.rt || '-'}/RW ${warga.rw || '-'}</span>
        </div>
      </div>
    </div>

    <div style="background: var(--slate-50); border: 1px solid var(--slate-200); border-radius: var(--radius-md); padding: 14px 16px; margin-bottom: 16px;">
      <div style="margin-bottom: 8px;">
        <span style="font-size: 0.75rem; color: var(--slate-500); text-transform: uppercase; font-weight: bold;">Keperluan:</span>
        <p style="font-size: 0.9rem; color: var(--slate-900); font-weight: 600;">${surat.keperluan}</p>
      </div>

      ${surat.keterangan_tambahan ? `
        <div>
          <span style="font-size: 0.75rem; color: var(--slate-500); text-transform: uppercase; font-weight: bold;">Keterangan Pendukung / Spesifik:</span>
          <p style="font-size: 0.88rem; color: var(--slate-700);">${surat.keterangan_tambahan}</p>
        </div>
      ` : ''}
    </div>

    <div style="display: flex; justify-content: space-between; font-size: 0.8rem; color: var(--slate-500);">
      <div>Dibuat oleh: <strong>${surat.nama_petugas || 'Petugas'}</strong> (${formatTanggalIndo(surat.tanggal_buat)})</div>
      <div>Verifikator: <strong>${surat.verified_by || '-'}</strong> ${surat.tanggal_verifikasi ? `(${formatTanggalIndo(surat.tanggal_verifikasi)})` : ''}</div>
    </div>
  `;

  const modalFooter = document.getElementById('modal-detail-surat-footer');
  modalFooter.innerHTML = '';

  const btnClose = document.createElement('button');
  btnClose.type = 'button';
  btnClose.className = 'btn btn-secondary';
  btnClose.textContent = 'Tutup Pratinjau';
  btnClose.onclick = () => closeModal('modal-detail-surat');
  modalFooter.appendChild(btnClose);

  if (surat.status === 'disetujui') {
    const btnPrint = document.createElement('button');
    btnPrint.type = 'button';
    btnPrint.className = 'btn btn-success';
    btnPrint.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
      Cetak Naskah Resmi Sekarang
    `;
    btnPrint.onclick = () => {
      closeModal('modal-detail-surat');
      cetakSurat(surat.id);
    };
    modalFooter.appendChild(btnPrint);
  } else if (surat.status === 'draft' && Auth.canAccessMenu('menu-verifikasi')) {
    const btnApprove = document.createElement('button');
    btnApprove.type = 'button';
    btnApprove.className = 'btn btn-success';
    btnApprove.textContent = 'Setujui Surat Ini';
    btnApprove.onclick = () => {
      closeModal('modal-detail-surat');
      verifikasiSetujui(surat.id);
    };
    modalFooter.appendChild(btnApprove);
  }

  openModal('modal-detail-surat');
}
