/**
 * js/modules/cetak.js - Generator Lembar Naskah Dinas Cetak Kertas A4 Resmi
 * Sistem Pelayanan Surat Desa Sindangjawa
 */

function cetakSurat(suratId) {
  const surat = SuratDB.getById(suratId);
  if (!surat) {
    showToast('Error', 'Surat tidak ditemukan!', 'error');
    return;
  }

  if (surat.status !== 'disetujui') {
    showToast('Akses Cetak Ditolak', 'Hanya surat berstatus disetujui yang dapat dicetak resmi!', 'warning');
    return;
  }

  const warga = WargaDB.getById(surat.id_warga) || {};
  const jenis = JenisSuratDB.getById(surat.id_jenis) || { nama: 'Surat Keterangan' };
  const config = ConfigDB.get();

  const namaWarga = warga.nama ? warga.nama.toUpperCase() : '-';
  const nikWarga = warga.nik || '-';
  const kkWarga = warga.no_kk || '-';
  const tempatLahir = warga.tempat_lahir || '-';
  const tglLahir = warga.tanggal_lahir ? formatTanggalIndo(warga.tanggal_lahir) : '-';
  const jkWarga = warga.jenis_kelamin || '-';
  const wnWarga = warga.kewarganegaraan || 'Indonesia (WNI)';
  const agamaWarga = warga.agama || '-';
  const statusPerkawinan = warga.status_perkawinan || warga.status_kawin || '-';
  const pekerjaanWarga = warga.pekerjaan || '-';
  const alamatParts = [warga.alamat, warga.dusun].filter(Boolean).join(', ');
  const rtRw = (warga.rt || warga.rw) ? `RT ${warga.rt || '-'} / RW ${warga.rw || '-'}` : '';
  const alamatLengkap = [alamatParts, rtRw, 'Desa Sindangjawa, Kec. Cibingbin, Kab. Kuningan'].filter(Boolean).join(', ') || '-';

  const printArea = document.getElementById('print-area');
  printArea.innerHTML = '';

  const tanggalCetak = surat.tanggal_verifikasi || surat.tanggal_buat;
  const tglIndoCetak = formatTanggalIndo(tanggalCetak);

  const suratHTML = `
    <div class="surat-resmi">
      <!-- KOP SURAT RESMI KANTOR DESA SINDANGJAWA -->
      <div class="kop-surat">
        <img src="logo-kuningan.svg" alt="Lambang Kabupaten Kuningan" class="kop-logo">

        <div class="kop-teks">
          <div class="kop-instansi-1">Pemerintah Kabupaten Kuningan</div>
          <div class="kop-instansi-2">Kecamatan Cibingbin</div>
          <div class="kop-instansi-3">Kantor Kepala Desa Sindangjawa</div>
          <div class="kop-alamat">
            ${config.alamat_kantor} &bull; Kode Pos ${config.kode_pos}
          </div>
          <div class="kop-kontak">
            Laman: ${config.website} &bull; Pos-el: ${config.email} &bull; Telp: ${config.telepon}
          </div>
        </div>
      </div>

      <!-- GARIS GANDA STANDAR TATA NASKAH DINAS -->
      <div class="kop-garis"></div>

      <!-- JUDUL DAN NOMOR SURAT -->
      <div class="surat-judul-blok">
        <h2 class="surat-judul">${jenis.nama}</h2>
        <div class="surat-nomor">Nomor: ${surat.nomor_surat}</div>
      </div>

      <!-- PARAGRAF PEMBUKA -->
      <p class="surat-isi">
        Yang bertanda tangan di bawah ini Kepala Desa Sindangjawa, Kecamatan Cibingbin, Kabupaten Kuningan, Provinsi Jawa Barat, dengan ini menerangkan bahwa:
      </p>

      <!-- TABEL IDENTITAS PENDUDUK / PEMOHON -->
      <table class="tabel-identitas">
        <tr>
          <td class="label">1. Nama Lengkap</td>
          <td class="titik-dua">:</td>
          <td class="nilai"><strong>${namaWarga}</strong></td>
        </tr>
        <tr>
          <td class="label">2. Nomor Induk Kependudukan (NIK)</td>
          <td class="titik-dua">:</td>
          <td class="nilai">${nikWarga}</td>
        </tr>
        <tr>
          <td class="label">3. Nomor Kartu Keluarga (KK)</td>
          <td class="titik-dua">:</td>
          <td class="nilai">${kkWarga}</td>
        </tr>
        <tr>
          <td class="label">4. Tempat, Tanggal Lahir</td>
          <td class="titik-dua">:</td>
          <td class="nilai">${tempatLahir}, ${tglLahir}</td>
        </tr>
        <tr>
          <td class="label">5. Jenis Kelamin</td>
          <td class="titik-dua">:</td>
          <td class="nilai">${jkWarga}</td>
        </tr>
        <tr>
          <td class="label">6. Kewarganegaraan / Agama</td>
          <td class="titik-dua">:</td>
          <td class="nilai">${wnWarga} / ${agamaWarga}</td>
        </tr>
        <tr>
          <td class="label">7. Status Perkawinan</td>
          <td class="titik-dua">:</td>
          <td class="nilai">${statusPerkawinan}</td>
        </tr>
        <tr>
          <td class="label">8. Pekerjaan</td>
          <td class="titik-dua">:</td>
          <td class="nilai">${pekerjaanWarga}</td>
        </tr>
        <tr>
          <td class="label">9. Alamat Tempat Tinggal</td>
          <td class="titik-dua">:</td>
          <td class="nilai">${alamatLengkap}</td>
        </tr>
      </table>

      <!-- PARAGRAF KETERANGAN DINAS -->
      <p class="surat-isi">
        Orang tersebut di atas adalah benar-benar penduduk yang bertempat tinggal di wilayah Desa Sindangjawa, Kecamatan Cibingbin, Kabupaten Kuningan, dan tercatat berkelakuan baik dalam kehidupan bermasyarakat.
      </p>

      ${surat.keterangan_tambahan ? `
        <div class="kotak-keterangan-surat">
          <span class="label-ket">Keterangan Spesifik:</span>
          <div>${surat.keterangan_tambahan}</div>
        </div>
      ` : ''}

      <p class="surat-isi">
        Surat keterangan ini kami berikan kepada yang bersangkutan atas permohonannya guna:
        <strong>"${surat.keperluan}"</strong>.
      </p>

      <!-- PARAGRAF PENUTUP -->
      <p class="surat-isi">
        Demikian surat keterangan ini kami buat dengan sebenarnya agar dapat dipergunakan sebagaimana mestinya oleh pihak yang berkepentingan.
      </p>

      <!-- BLOK TANDA TANGAN SERAGAM (KEPALA DESA SINDANGJAWA) -->
      <div class="surat-ttd-wrapper">
        <div class="surat-ttd-box">
          <div class="surat-ttd-titi-mangsa">Sindangjawa, ${tglIndoCetak}</div>
          <div class="surat-ttd-jabatan">${config.jabatan_kepala_desa || 'Kepala Desa Sindangjawa'},</div>
          
          <div class="surat-ttd-nama">${config.nama_kepala_desa || 'H. TOTO KUSMANTA'}</div>
        </div>
      </div>

      <!-- FOOTER LEGALITAS & QR CODE SIMULASI DOKUMEN ELEKTRONIK -->
      <div class="verifikasi-footer">
        <div>
          <div><em>Dokumen ini diterbitkan sah melalui Sistem Pelayanan Surat Desa Sindangjawa</em></div>
          <div>ID Naskah: ${surat.id} | Verifikator: ${surat.verified_by || config.nama_kepala_desa}</div>
        </div>
        <div style="text-align: right; display: flex; align-items: center; gap: 8px;">
          <svg class="qr-mini" viewBox="0 0 24 24" fill="currentColor">
            <path d="M2 2h8v8H2V2zm2 2v4h4V4H4zm10-2h8v8h-8V2zm2 2v4h4V4h-4zM2 14h8v8H2v-8zm2 2v4h4v-4H4zm14 0h4v4h-4v-4zm-4 4h4v4h-4v-4zm4-4h-4v-4h4v4z"/>
          </svg>
          <span style="font-size: 7.5pt; font-family: monospace;">TERLEGALISASI<br>PEMDES SINDANGJAWA</span>
        </div>
      </div>
    </div>
  `;

  printArea.innerHTML = suratHTML;

  setTimeout(() => {
    window.print();
  }, 250);
}
