/**
 * js/modules/warga.js - Modul Manajemen Data Warga (CRUD Penduduk)
 * Sistem Pelayanan Surat Desa Sindangjawa
 */

function renderTableWarga() {
  const tbody = document.getElementById('table-warga-body');
  if (!tbody) return;

  const keyword = (document.getElementById('search-warga-input')?.value || '').toLowerCase().trim();
  const dusunFilter = document.getElementById('filter-warga-dusun')?.value || '';

  let list = WargaDB.getAll();

  if (keyword) {
    list = list.filter(w =>
      w.nik.includes(keyword) ||
      w.nama.toLowerCase().includes(keyword) ||
      (w.no_kk && w.no_kk.includes(keyword))
    );
  }

  if (dusunFilter) {
    list = list.filter(w => w.dusun === dusunFilter);
  }

  tbody.innerHTML = '';

  if (list.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="9" class="empty-state">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
          <h4>Tidak ada data warga ditemukan</h4>
          <p>Coba gunakan kata kunci pencarian lain atau klik tombol "Tambah Warga Baru".</p>
        </td>
      </tr>
    `;
    return;
  }

  list.forEach((w, index) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td style="text-align: center; color: var(--slate-400);">${index + 1}</td>
      <td><strong style="letter-spacing: 0.5px;">${w.nik}</strong></td>
      <td>${w.no_kk || '-'}</td>
      <td><strong>${w.nama}</strong></td>
      <td>${w.jenis_kelamin === 'Laki-laki' ? 'L' : (w.jenis_kelamin === 'Perempuan' ? 'P' : '-')}</td>
      <td>${w.tempat_lahir || '-'}, ${w.tanggal_lahir ? formatTanggalIndo(w.tanggal_lahir) : '-'}</td>
      <td>${w.pekerjaan || '-'}</td>
      <td>${w.dusun || '-'} RT ${w.rt || '-'}/RW ${w.rw || '-'}</td>
      <td style="text-align: center;">
        <div class="action-buttons" style="justify-content: center;">
          <button class="btn btn-secondary btn-sm" onclick="editWarga('${w.id}')" title="Ubah Data">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
            Ubah
          </button>
          <button class="btn btn-danger btn-sm btn-icon-only" onclick="deleteWarga('${w.id}')" title="Hapus Data">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/></svg>
          </button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function openModalTambahWarga() {
  document.getElementById('form-warga').reset();
  document.getElementById('warga-edit-id').value = '';
  document.getElementById('modal-warga-title').innerHTML = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>
    Tambah Data Penduduk Baru
  `;
  document.getElementById('btn-save-warga').textContent = 'Simpan Data Warga';
  openModal('modal-warga');
}

function editWarga(id) {
  const w = WargaDB.getById(id);
  if (!w) return;

  document.getElementById('warga-edit-id').value = w.id;
  document.getElementById('warga-nik').value = w.nik;
  document.getElementById('warga-kk').value = w.no_kk || '';
  document.getElementById('warga-nama').value = w.nama;
  document.getElementById('warga-tempat-lahir').value = w.tempat_lahir;
  document.getElementById('warga-tanggal-lahir').value = w.tanggal_lahir;
  document.getElementById('warga-jk').value = w.jenis_kelamin;
  document.getElementById('warga-agama').value = w.agama;
  document.getElementById('warga-status-kawin').value = w.status_perkawinan || w.status_kawin || '';
  document.getElementById('warga-pendidikan').value = w.pendidikan_terakhir || w.pendidikan || '';
  document.getElementById('warga-pekerjaan').value = w.pekerjaan;
  document.getElementById('warga-dusun').value = w.dusun;
  document.getElementById('warga-rt').value = w.rt;
  document.getElementById('warga-rw').value = w.rw;
  document.getElementById('warga-no-hp').value = w.no_hp || '';
  document.getElementById('warga-alamat').value = w.alamat;

  document.getElementById('modal-warga-title').innerHTML = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
    Perbarui Data Penduduk: ${w.nama}
  `;
  document.getElementById('btn-save-warga').textContent = 'Perbarui Data';
  openModal('modal-warga');
}

function handleSimpanWarga(e) {
  e.preventDefault();
  const id = document.getElementById('warga-edit-id').value;
  const nik = document.getElementById('warga-nik').value.trim();
  const no_kk = document.getElementById('warga-kk').value.trim();

  if (nik.length !== 16 || !/^\d+$/.test(nik)) {
    showToast('Validasi Gagal', 'NIK harus terdiri dari tepat 16 digit angka!', 'warning');
    return;
  }

  if (no_kk.length !== 16 || !/^\d+$/.test(no_kk)) {
    showToast('Validasi Gagal', 'Nomor KK harus terdiri dari tepat 16 digit angka!', 'warning');
    return;
  }

  const payload = {
    nik: nik,
    no_kk: no_kk,
    nama: document.getElementById('warga-nama').value.trim(),
    tempat_lahir: document.getElementById('warga-tempat-lahir').value.trim(),
    tanggal_lahir: document.getElementById('warga-tanggal-lahir').value,
    jenis_kelamin: document.getElementById('warga-jk').value,
    agama: document.getElementById('warga-agama').value,
    status_perkawinan: document.getElementById('warga-status-kawin').value,
    pendidikan_terakhir: document.getElementById('warga-pendidikan').value,
    pekerjaan: document.getElementById('warga-pekerjaan').value.trim(),
    dusun: document.getElementById('warga-dusun').value,
    rt: document.getElementById('warga-rt').value.trim(),
    rw: document.getElementById('warga-rw').value.trim(),
    no_hp: document.getElementById('warga-no-hp').value.trim(),
    alamat: document.getElementById('warga-alamat').value.trim(),
    kewarganegaraan: 'WNI'
  };

  try {
    if (id) {
      WargaDB.update(id, payload);
      showToast('Berhasil Diperbarui', `Data warga ${payload.nama} telah disimpan.`, 'success');
    } else {
      WargaDB.add(payload);
      showToast('Berhasil Ditambahkan', `Warga baru ${payload.nama} berhasil didaftarkan.`, 'success');
    }
    closeModal('modal-warga');
    renderTableWarga();
  } catch (err) {
    showToast('Kesalahan', err.message, 'error');
  }
}

function deleteWarga(id) {
  const w = WargaDB.getById(id);
  if (!w) return;

  if (confirm(`Apakah Anda yakin ingin menghapus data warga:\n"${w.nama}" (NIK: ${w.nik})?`)) {
    try {
      WargaDB.delete(id);
      showToast('Data Dihapus', `Data warga ${w.nama} berhasil dihapus dari sistem.`, 'info');
      renderTableWarga();
    } catch (err) {
      showToast('Gagal Menghapus', err.message, 'error');
    }
  }
}
