/**
 * js/modules/laporan.js - Laporan Rekapitulasi Pelayanan & Cetak Rekap
 * Sistem Pelayanan Surat Desa Sindangjawa
 */

function initLaporanView() {
  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];
  const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
  const firstDayStr = firstDay.toISOString().split('T')[0];

  const inputAwal = document.getElementById('laporan-tgl-awal');
  const inputAkhir = document.getElementById('laporan-tgl-akhir');

  if (!inputAwal.value) inputAwal.value = firstDayStr;
  if (!inputAkhir.value) inputAkhir.value = todayStr;

  const select = document.getElementById('laporan-filter-jenis');
  select.innerHTML = '<option value="">Semua Jenis Surat</option>';
  const jenisList = JenisSuratDB.getAll();
  jenisList.forEach(j => {
    const opt = document.createElement('option');
    opt.value = j.id;
    opt.textContent = `${j.singkatan} - ${j.nama}`;
    select.appendChild(opt);
  });

  renderLaporanRekap();
}

function resetFilterLaporan() {
  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];
  const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);

  document.getElementById('laporan-tgl-awal').value = firstDay.toISOString().split('T')[0];
  document.getElementById('laporan-tgl-akhir').value = todayStr;
  document.getElementById('laporan-filter-jenis').value = '';
  document.getElementById('laporan-filter-status').value = '';

  renderLaporanRekap();
}

function getFilteredLaporanData() {
  const tglAwal = document.getElementById('laporan-tgl-awal')?.value || '';
  const tglAkhir = document.getElementById('laporan-tgl-akhir')?.value || '';
  const jenisFilter = document.getElementById('laporan-filter-jenis')?.value || '';
  const statusFilter = document.getElementById('laporan-filter-status')?.value || '';

  let list = SuratDB.getAll();

  if (tglAwal) {
    list = list.filter(s => s.tanggal_buat >= tglAwal);
  }

  if (tglAkhir) {
    list = list.filter(s => s.tanggal_buat <= tglAkhir);
  }

  if (jenisFilter) {
    list = list.filter(s => s.id_jenis === jenisFilter);
  }

  if (statusFilter) {
    list = list.filter(s => s.status === statusFilter);
  }

  return list;
}

function renderLaporanRekap() {
  const list = getFilteredLaporanData();
  const tbody = document.getElementById('table-laporan-body');
  if (!tbody) return;

  const total = list.length;
  const disetujui = list.filter(s => s.status === 'disetujui').length;
  const draft = list.filter(s => s.status === 'draft').length;
  const ditolak = list.filter(s => s.status === 'ditolak').length;

  document.getElementById('laporan-stat-total').textContent = total;
  document.getElementById('laporan-stat-disetujui').textContent = disetujui;
  document.getElementById('laporan-stat-draft').textContent = draft;
  document.getElementById('laporan-stat-ditolak').textContent = ditolak;
  document.getElementById('laporan-count-info').textContent = `${total} Catatan Pelayanan`;

  tbody.innerHTML = '';

  if (list.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="9" class="empty-state">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
          <h4>Tidak ada surat dalam rentang tanggal tersebut</h4>
          <p>Ubah filter tanggal atau klik "Reset Parameter".</p>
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
      <td><span class="badge badge-petugas">${jenis.singkatan}</span></td>
      <td><strong>${warga.nama}</strong></td>
      <td>${warga.nik}</td>
      <td><span style="font-size: 0.82rem; color: #475569;">${s.keperluan}</span></td>
      <td><span class="badge ${badgeClass}">${s.status}</span></td>
      <td>${s.nama_petugas || 'Petugas'}</td>
    `;
    tbody.appendChild(tr);
  });
}

function handleCetakLaporan() {
  const list = getFilteredLaporanData();
  const tglAwal = document.getElementById('laporan-tgl-awal').value;
  const tglAkhir = document.getElementById('laporan-tgl-akhir').value;
  const config = ConfigDB.get();

  const total = list.length;
  const disetujui = list.filter(s => s.status === 'disetujui').length;
  const draft = list.filter(s => s.status === 'draft').length;
  const ditolak = list.filter(s => s.status === 'ditolak').length;

  const printArea = document.getElementById('print-area');
  printArea.innerHTML = '';

  let rowsHTML = '';
  list.forEach((s, idx) => {
    const warga = WargaDB.getById(s.id_warga) || { nama: 'Warga Terhapus', nik: '-' };
    const jenis = JenisSuratDB.getById(s.id_jenis) || { singkatan: 'SRT' };
    rowsHTML += `
      <tr>
        <td style="text-align: center;">${idx + 1}</td>
        <td>${formatTanggalIndo(s.tanggal_buat)}</td>
        <td><strong>${s.nomor_surat}</strong></td>
        <td style="text-align: center;">${jenis.singkatan}</td>
        <td>${warga.nama}</td>
        <td style="font-family: monospace;">${warga.nik}</td>
        <td>${s.keperluan}</td>
        <td style="text-align: center; text-transform: uppercase;">${s.status}</td>
        <td>${s.verified_by || '-'}</td>
      </tr>
    `;
  });

  const todayIndo = formatTanggalIndo(new Date().toISOString().split('T')[0]);

  const laporanHTML = `
    <div class="laporan-cetak">
      <div class="laporan-kop">
        <div style="font-size: 11pt; font-weight: bold; text-transform: uppercase;">PEMERINTAH KABUPATEN KUNINGAN &bull; KECAMATAN CIBINGBIN</div>
        <div class="laporan-judul">KANTOR KEPALA DESA SINDANGJAWA</div>
        <div class="laporan-subjudul">Jln. Raya Sindangjawa - Sukaharja, Kec. Cibingbin, Kab. Kuningan, Jawa Barat 45587</div>
      </div>

      <div style="text-align: center; margin-bottom: 14px;">
        <h3 style="font-size: 12pt; text-decoration: underline; margin: 0; text-transform: uppercase;">LAPORAN REKAPITULASI PELAYANAN SURAT DESA</h3>
        <p style="font-size: 9.5pt; margin: 3px 0 0 0;">
          Periode: <strong>${formatTanggalIndo(tglAwal)}</strong> s.d. <strong>${formatTanggalIndo(tglAkhir)}</strong>
        </p>
      </div>

      <div class="laporan-ringkasan-box">
        <div>Total Permohonan: <strong>${total}</strong></div>
        <div>Disetujui: <strong>${disetujui}</strong></div>
        <div>Draf Menunggu: <strong>${draft}</strong></div>
        <div>Ditolak: <strong>${ditolak}</strong></div>
      </div>

      <table class="laporan-tabel">
        <thead>
          <tr>
            <th style="width: 25px;">No</th>
            <th style="width: 80px;">Tanggal</th>
            <th style="width: 140px;">Nomor Surat</th>
            <th style="width: 45px;">Jenis</th>
            <th>Nama Pemohon</th>
            <th>NIK</th>
            <th>Keperluan</th>
            <th style="width: 65px;">Status</th>
            <th>Verifikator</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHTML || '<tr><td colspan="9" style="text-align: center;">Tidak ada data pelayanan surat pada periode ini.</td></tr>'}
        </tbody>
      </table>

      <!-- BLOK TANDA TANGAN SERAGAM LAPORAN RESMI (KEPALA DESA SINDANGJAWA) -->
      <div class="laporan-ttd-wrapper" style="justify-content: flex-end;">
        <div class="laporan-ttd-col">
          <div style="font-size: 10pt;">Sindangjawa, ${todayIndo}</div>
          <div style="font-size: 10pt; font-weight: bold; margin-bottom: 55px;">${config.jabatan_kepala_desa || 'Kepala Desa Sindangjawa'}</div>
          <div style="font-size: 10.5pt; font-weight: bold; text-decoration: underline; text-transform: uppercase;">${config.nama_kepala_desa || 'H. TOTO KUSMANTA'}</div>
          <div style="font-size: 9pt;">NIP/NRPDes. -</div>
        </div>
      </div>
    </div>
  `;

  printArea.innerHTML = laporanHTML;

  setTimeout(() => {
    window.print();
  }, 250);
}
