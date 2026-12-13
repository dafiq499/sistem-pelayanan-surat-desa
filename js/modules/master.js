/**
 * js/modules/master.js - Master Klasifikasi Jenis Surat & Manajemen Pengguna
 * Sistem Pelayanan Surat Desa Sindangjawa
 */

/* ========================================================
   MASTER JENIS SURAT
   ======================================================== */
function renderTableJenisSurat() {
  const tbody = document.getElementById('table-jenis-surat-body');
  if (!tbody) return;

  const list = JenisSuratDB.getAll();
  tbody.innerHTML = '';

  list.forEach(j => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${j.kode}</strong></td>
      <td><span class="badge badge-petugas">${j.singkatan}</span></td>
      <td><strong>${j.nama}</strong></td>
      <td>${j.deskripsi || '-'}</td>
      <td><span style="font-size: 0.82rem; color: #64748b;">${j.keperluan_default || '-'}</span></td>
      <td style="text-align: center;">
        <div class="action-buttons" style="justify-content: center;">
          <button class="btn btn-secondary btn-sm" onclick="editJenisSurat('${j.id}')">Ubah</button>
          <button class="btn btn-danger btn-sm btn-icon-only" onclick="deleteJenisSurat('${j.id}')">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/></svg>
          </button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function openModalTambahJenisSurat() {
  document.getElementById('form-jenis-surat').reset();
  document.getElementById('jenis-surat-edit-id').value = '';
  document.getElementById('modal-jenis-surat-title').textContent = 'Tambah Jenis Surat Pelayanan';
  openModal('modal-jenis-surat');
}

function editJenisSurat(id) {
  const j = JenisSuratDB.getById(id);
  if (!j) return;

  document.getElementById('jenis-surat-edit-id').value = j.id;
  document.getElementById('jenis-kode').value = j.kode;
  document.getElementById('jenis-singkatan').value = j.singkatan;
  document.getElementById('jenis-nama').value = j.nama;
  document.getElementById('jenis-deskripsi').value = j.deskripsi || '';
  document.getElementById('jenis-keperluan-default').value = j.keperluan_default || '';

  document.getElementById('modal-jenis-surat-title').textContent = `Ubah Jenis Surat: ${j.singkatan}`;
  openModal('modal-jenis-surat');
}

function handleSimpanJenisSurat(e) {
  e.preventDefault();
  const id = document.getElementById('jenis-surat-edit-id').value;

  const payload = {
    kode: document.getElementById('jenis-kode').value.trim(),
    singkatan: document.getElementById('jenis-singkatan').value.trim().toUpperCase(),
    nama: document.getElementById('jenis-nama').value.trim(),
    deskripsi: document.getElementById('jenis-deskripsi').value.trim(),
    keperluan_default: document.getElementById('jenis-keperluan-default').value.trim()
  };

  try {
    if (id) {
      JenisSuratDB.update(id, payload);
      showToast('Berhasil Diperbarui', `Jenis surat ${payload.singkatan} telah diperbarui.`, 'success');
    } else {
      JenisSuratDB.add(payload);
      showToast('Berhasil Ditambahkan', `Jenis surat ${payload.singkatan} telah ditambahkan.`, 'success');
    }
    closeModal('modal-jenis-surat');
    renderTableJenisSurat();
  } catch (err) {
    showToast('Kesalahan', err.message, 'error');
  }
}

function deleteJenisSurat(id) {
  const j = JenisSuratDB.getById(id);
  if (!j) return;

  if (confirm(`Apakah Anda yakin ingin menghapus jenis surat:\n"${j.nama} (${j.singkatan})"?`)) {
    try {
      JenisSuratDB.delete(id);
      showToast('Jenis Surat Dihapus', `Data jenis surat telah dihapus.`, 'info');
      renderTableJenisSurat();
    } catch (err) {
      showToast('Gagal Menghapus', err.message, 'error');
    }
  }
}

/* ========================================================
   MASTER AKUN PENGGUNA
   ======================================================== */
function renderTablePengguna() {
  const tbody = document.getElementById('table-pengguna-body');
  if (!tbody) return;

  const list = PenggunaDB.getAll();
  tbody.innerHTML = '';

  list.forEach(u => {
    let badgeClass = 'badge-petugas';
    if (u.role === 'kepala_desa') badgeClass = 'badge-kuwu';
    if (u.role === 'sekretaris_desa') badgeClass = 'badge-sekdes';

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>@${u.username}</strong></td>
      <td><strong>${u.nama_lengkap}</strong></td>
      <td>${u.jabatan}</td>
      <td><span class="badge ${badgeClass}">${u.role.replace('_', ' ')}</span></td>
      <td>${u.no_hp || '-'}</td>
      <td style="text-align: center;">
        <div class="action-buttons" style="justify-content: center;">
          <button class="btn btn-secondary btn-sm" onclick="editPengguna('${u.id}')">Ubah</button>
          <button class="btn btn-danger btn-sm btn-icon-only" onclick="deletePengguna('${u.id}')">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/></svg>
          </button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function openModalTambahPengguna() {
  document.getElementById('form-pengguna').reset();
  document.getElementById('pengguna-edit-id').value = '';
  document.getElementById('modal-pengguna-title').textContent = 'Tambah Akun Pengguna Baru';
  openModal('modal-pengguna');
}

function editPengguna(id) {
  const u = PenggunaDB.getById(id);
  if (!u) return;

  document.getElementById('pengguna-edit-id').value = u.id;
  document.getElementById('pengguna-username').value = u.username;
  document.getElementById('pengguna-password').value = u.password;
  document.getElementById('pengguna-nama').value = u.nama_lengkap;
  document.getElementById('pengguna-jabatan').value = u.jabatan;
  document.getElementById('pengguna-role').value = u.role;
  document.getElementById('pengguna-hp').value = u.no_hp || '';

  document.getElementById('modal-pengguna-title').textContent = `Ubah Akun: ${u.nama_lengkap}`;
  openModal('modal-pengguna');
}

function handleSimpanPengguna(e) {
  e.preventDefault();
  const id = document.getElementById('pengguna-edit-id').value;

  const payload = {
    username: document.getElementById('pengguna-username').value.trim(),
    password: document.getElementById('pengguna-password').value.trim(),
    nama_lengkap: document.getElementById('pengguna-nama').value.trim(),
    jabatan: document.getElementById('pengguna-jabatan').value.trim(),
    role: document.getElementById('pengguna-role').value,
    no_hp: document.getElementById('pengguna-hp').value.trim()
  };

  try {
    if (id) {
      PenggunaDB.update(id, payload);
      showToast('Akun Diperbarui', `Data akun ${payload.username} berhasil disimpan.`, 'success');
    } else {
      PenggunaDB.add(payload);
      showToast('Akun Dibuat', `Pengguna baru @${payload.username} berhasil didaftarkan.`, 'success');
    }
    closeModal('modal-pengguna');
    renderTablePengguna();
  } catch (err) {
    showToast('Kesalahan', err.message, 'error');
  }
}

function deletePengguna(id) {
  const u = PenggunaDB.getById(id);
  if (!u) return;

  if (confirm(`Hapus akun pengguna "${u.nama_lengkap}" (@${u.username})?`)) {
    try {
      PenggunaDB.delete(id);
      showToast('Akun Dihapus', 'Pengguna telah dihapus dari sistem.', 'info');
      renderTablePengguna();
    } catch (err) {
      showToast('Gagal Menghapus', err.message, 'error');
    }
  }
}
