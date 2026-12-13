/**
 * js/modules/buat-surat.js - Formulir Penerbitan Surat & Autofill NIK
 * Sistem Pelayanan Surat Desa Sindangjawa
 */

let selectedWargaForSurat = null;

function initFormBuatSurat() {
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('input-surat-tanggal').value = today;

  const jenisSelect = document.getElementById('select-surat-jenis');
  jenisSelect.innerHTML = '<option value="">-- Pilih Jenis Surat Keterangan --</option>';
  const jenisList = JenisSuratDB.getAll();
  jenisList.forEach(j => {
    const opt = document.createElement('option');
    opt.value = j.id;
    opt.textContent = `[${j.kode}] ${j.singkatan} - ${j.nama}`;
    jenisSelect.appendChild(opt);
  });

  const quickSelect = document.getElementById('select-surat-warga-quick');
  quickSelect.innerHTML = '<option value="">-- Atau Pilih Nama Warga di Sini --</option>';
  const wargaList = WargaDB.getAll();
  wargaList.forEach(w => {
    const opt = document.createElement('option');
    opt.value = w.id;
    opt.textContent = `${w.nama} (NIK: ${w.nik} - ${w.dusun})`;
    quickSelect.appendChild(opt);
  });

  resetFormBuatSurat();
}

function resetFormBuatSurat() {
  selectedWargaForSurat = null;
  document.getElementById('input-surat-nik').value = '';
  document.getElementById('select-surat-warga-quick').value = '';
  document.getElementById('autofill-warga-card').style.display = 'none';
  document.getElementById('select-surat-jenis').value = '';
  document.getElementById('input-surat-keperluan').value = '';
  document.getElementById('input-surat-keterangan').value = '';
  document.getElementById('display-live-nomor-surat').textContent = '[Pilih Jenis Surat Terlebih Dahulu]';
}

function handleNikSearch(nikVal) {
  const clean = nikVal.replace(/\D/g, '');
  if (clean.length === 16) {
    const warga = WargaDB.getByNik(clean);
    if (warga) {
      populateAutofillWarga(warga);
      showToast('Warga Ditemukan', `Identitas warga terverifikasi: ${warga.nama}`, 'success', 2000);
    } else {
      clearAutofillWarga();
      showToast('NIK Belum Ada', 'NIK tidak ditemukan di master data desa. Silakan tambahkan warga terlebih dahulu.', 'warning');
    }
  } else {
    clearAutofillWarga();
  }
}

function handlePilihWargaDropdown(wargaId) {
  if (!wargaId) {
    clearAutofillWarga();
    return;
  }
  const warga = WargaDB.getById(wargaId);
  if (warga) {
    document.getElementById('input-surat-nik').value = warga.nik;
    populateAutofillWarga(warga);
  }
}

function populateAutofillWarga(warga) {
  selectedWargaForSurat = warga;
  document.getElementById('af-nama').textContent = warga.nama || '-';
  document.getElementById('af-kk').textContent = warga.no_kk || '-';
  document.getElementById('af-ttl').textContent = `${warga.tempat_lahir || '-'}, ${warga.tanggal_lahir ? formatTanggalIndo(warga.tanggal_lahir) : '-'}`;
  document.getElementById('af-jk-agama').textContent = `${warga.jenis_kelamin || '-'} / ${warga.agama || '-'}`;
  document.getElementById('af-pekerjaan').textContent = warga.pekerjaan || '-';
  document.getElementById('af-status-kawin').textContent = warga.status_perkawinan || warga.status_kawin || '-';
  document.getElementById('af-alamat').textContent = `${warga.alamat || '-'}, ${warga.dusun || '-'} RT ${warga.rt || '-'}/RW ${warga.rw || '-'}, Desa Sindangjawa, Kec. Cibingbin`;

  document.getElementById('autofill-warga-card').style.display = 'block';
  document.getElementById('select-surat-warga-quick').value = warga.id;
}

function clearAutofillWarga() {
  selectedWargaForSurat = null;
  document.getElementById('autofill-warga-card').style.display = 'none';
}

function openModalPilihWarga() {
  renderModalPilihWarga();
  openModal('modal-pilih-warga');
}

function renderModalPilihWarga() {
  const tbody = document.getElementById('table-modal-pilih-warga-body');
  const kw = (document.getElementById('search-modal-warga-input')?.value || '').toLowerCase().trim();
  let list = WargaDB.getAll();

  if (kw) {
    list = list.filter(w =>
      w.nik.includes(kw) ||
      w.nama.toLowerCase().includes(kw) ||
      w.dusun.toLowerCase().includes(kw)
    );
  }

  tbody.innerHTML = '';
  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" class="empty-state">Warga tidak ditemukan</td></tr>`;
    return;
  }

  list.forEach(w => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${w.nik}</strong></td>
      <td>${w.nama}</td>
      <td>${w.jenis_kelamin === 'Laki-laki' ? 'L' : 'P'}</td>
      <td>${w.pekerjaan}</td>
      <td>${w.dusun}</td>
      <td style="text-align: center;">
        <button type="button" class="btn btn-primary btn-sm" onclick="pilihWargaFromModal('${w.id}')">Pilih</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function pilihWargaFromModal(wargaId) {
  const w = WargaDB.getById(wargaId);
  if (w) {
    document.getElementById('input-surat-nik').value = w.nik;
    populateAutofillWarga(w);
    closeModal('modal-pilih-warga');
    showToast('Pemohon Dipilih', `${w.nama} terpilih sebagai pemohon surat.`, 'info');
  }
}

function handleJenisSuratChange(jenisId) {
  if (!jenisId) {
    document.getElementById('display-live-nomor-surat').textContent = '[Pilih Jenis Surat Terlebih Dahulu]';
    return;
  }

  const jenis = JenisSuratDB.getById(jenisId);
  if (jenis) {
    const keperluanInput = document.getElementById('input-surat-keperluan');
    if (!keperluanInput.value.trim() && jenis.keperluan_default) {
      keperluanInput.value = jenis.keperluan_default;
    }
  }

  updateLiveNomorSurat();
}

function updateLiveNomorSurat() {
  const jenisId = document.getElementById('select-surat-jenis').value;
  const tglVal = document.getElementById('input-surat-tanggal').value;
  const display = document.getElementById('display-live-nomor-surat');

  if (!jenisId) {
    display.textContent = '[Pilih Jenis Surat Terlebih Dahulu]';
    return;
  }

  const noSurat = SuratDB.generateNomorSurat(jenisId, tglVal);
  display.textContent = noSurat;
}

function handleSimpanSurat(e) {
  e.preventDefault();

  if (!selectedWargaForSurat) {
    showToast('Pemohon Belum Dipilih', 'Harap masukkan NIK warga yang valid atau pilih dari daftar warga!', 'warning');
    return;
  }

  const idJenis = document.getElementById('select-surat-jenis').value;
  if (!idJenis) {
    showToast('Jenis Surat Kosong', 'Harap pilih jenis surat keterangan yang diajukan!', 'warning');
    return;
  }

  const tanggal = document.getElementById('input-surat-tanggal').value;
  const keperluan = document.getElementById('input-surat-keperluan').value.trim();
  const keterangan = document.getElementById('input-surat-keterangan').value.trim();
  const user = Auth.getCurrentUser();

  const nomorSurat = SuratDB.generateNomorSurat(idJenis, tanggal);

  const payload = {
    nomor_surat: nomorSurat,
    id_jenis: idJenis,
    id_warga: selectedWargaForSurat.id,
    id_petugas: user.id,
    nama_petugas: user.nama_lengkap,
    tanggal_buat: tanggal,
    keperluan: keperluan,
    keterangan_tambahan: keterangan
  };

  try {
    const baru = SuratDB.add(payload);
    showToast('Draf Surat Dibuat', `Nomor ${baru.nomor_surat} berhasil disimpan sebagai draf dan menunggu verifikasi Kepala Desa.`, 'success');
    resetFormBuatSurat();
    window.location.hash = '#register-surat';
  } catch (err) {
    showToast('Gagal Menyimpan', err.message, 'error');
  }
}
