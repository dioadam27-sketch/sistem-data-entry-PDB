
/**
 * SISTEM DATA DOSEN PDB - GOOGLE SHEETS EXTENSION
 * 
 * Cara Penggunaan:
 * 1. Buka Google Sheets Anda.
 * 2. Klik menu 'Extensions' -> 'Apps Script'.
 * 3. Hapus semua kode yang ada, lalu paste kode ini.
 * 4. Klik ikon Save (Disket) dan beri nama 'PDB_System'.
 * 5. Refresh halaman Google Sheets Anda.
 * 6. Akan muncul menu baru 'Sistem PDB' di bagian atas.
 */

function onOpen() {
  var ui = SpreadsheetApp.getUi();
  ui.createMenu('🚀 Sistem PDB')
      .addItem('1. Setup Template Resmi', 'setupTemplate')
      .addSeparator()
      .addItem('2. Generate JSON (Untuk Web App)', 'exportAsJSON')
      .addToUi();
}

/**
 * Mengatur header, warna, dan validasi data otomatis
 */
function setupTemplate() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  sheet.clear();
  
  // Header 1 (Kategori)
  var h1 = [
    'No.', 'MK PDB', '', '', '', 'Jadwal', '', '', 'Dosen / Pengajar', '', '', '', '', '', '', '', '', '', 
    'Pembelajaran', '', '', '', '', 'Beban Mengajar', '', '', '', '', ''
  ];
  
  // Header 2 (Spesifik)
  var h2 = [
    '', 'Kode MK', 'Nama MK', 'Kelas', '', 'Hari', 'Waktu', 'Ruang', 'Nama Lengkap & Gelar', 'NIP/NIDN', 'Klasifikasi', 'Gol.', 'Jabatan', 'Fakultas', 'KTP', 'NPWP', 'Rekening', 'Bank',
    'SKS', 'Total TM', 'UTS', 'UAS', '', 'Perkalian', 'TTM', 'AJAR PDB', 'Lintas', 'Induk', 'Total Beban'
  ];
  
  sheet.appendRow(h1);
  sheet.appendRow(h2);
  
  // -- Formatting Header --
  var rangeH1 = sheet.getRange("A1:AC1");
  var rangeH2 = sheet.getRange("A2:AC2");
  
  rangeH1.setFontWeight("bold").setFontSize(10).setHorizontalAlignment("center").setFontColor("white");
  rangeH2.setFontWeight("bold").setFontSize(9).setHorizontalAlignment("center").setBackground("#f8fafc");
  
  // Warna Kategori
  sheet.getRange("B1:D1").setBackground("#1e293b"); // MK PDB (Slate 800)
  sheet.getRange("F1:H1").setBackground("#334155"); // Jadwal (Slate 700)
  sheet.getRange("I1:R1").setBackground("#4338ca"); // Dosen (Indigo 700)
  sheet.getRange("S1:W1").setBackground("#b45309"); // Pembelajaran (Amber 700)
  sheet.getRange("X1:AC1").setBackground("#be123c"); // Beban (Rose 700)
  
  // Merging Headers
  sheet.getRange("B1:D1").merge(); // MK
  sheet.getRange("F1:H1").merge(); // Jadwal
  sheet.getRange("I1:R1").merge(); // Dosen
  sheet.getRange("S1:W1").merge(); // Pembelajaran
  sheet.getRange("X1:AC1").merge(); // Beban
  sheet.getRange("A1:A2").merge().setVerticalAlignment("middle"); // No
  
  // Column Widths
  var widths = [40, 100, 200, 80, 20, 80, 120, 80, 250, 150, 100, 60, 150, 150, 150, 150, 150, 150, 60, 60, 60, 60, 20, 80, 60, 80, 80, 80, 100];
  widths.forEach((w, i) => sheet.setColumnWidth(i + 1, w));
  
  // -- Data Validation (Dropdowns) --
  var rowLimit = 100;
  
  // Hari
  var hariRule = SpreadsheetApp.newDataValidation().requireValueInList(['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'], true).build();
  sheet.getRange(3, 6, rowLimit).setDataValidation(hariRule);
  
  // Ruangan
  var ruangList = [
    'G 101', 'G 102', 'G 201', 'G 202', 'G 203', 'G 204',
    'GC-2.01', 'GC-2.02', 'GC-2.03', 'GC-2.04', 'GC-2.05', 'GC-2.06', 'GC-2.07', 'GC-2.08', 'GC-2.09', 'GC-2.10',
    'GC-3.01', 'GC-3.02', 'GC-3.03', 'GC-3.04', 'GC-3.05', 'GC-3.06', 'GC-3.07', 'GC-3.08', 'GC-3.09', 'GC-3.10', 'GC-3.11', 'GC-3.12',
    'GC-4.01', 'GC-4.02', 'GC-4.03', 'GC-4.04', 'GC-4.05', 'GC-4.06', 'GC-4.07', 'GC-4.08', 'GC-4.09', 'GC-4.10', 'GC-4.11', 'GC-4.12', 'GC-4.13',
    'GC-5.01', 'GC-5.02', 'GC-5.03', 'GC-5.04', 'GC-5.05', 'GC-5.06', 'GC-5.07', 'GC-5.08', 'GC-5.09', 'GC-5.10', 'GC-5.11', 'GC-5.12',
    'GC-6.12', 'PN-1.01', 'PN-1.02', 'PN-1.03', 'PN-1.04',
    'PN-2.01', 'PN-2.02', 'PN-2.03', 'PN-2.04', 'PN-2.05', 'PN-2.06', 'PN-2.07', 'PN-2.08',
    'PN-3.01', 'PN-3.02', 'PN-3.03', 'PN-3.04',
    'Ruang Kelas AP - LG01', 'Ruang Kelas AP - LG02', 'Ruang Kelas AP - LG03', 'Ruang Kelas AP - LG04',
    'S 104', 'S 202', 'S 203', 'S 204'
  ];
  var ruangRule = SpreadsheetApp.newDataValidation().requireValueInList(ruangList, true).build();
  sheet.getRange(3, 8, rowLimit).setDataValidation(ruangRule);

  // Klasifikasi
  var klasRule = SpreadsheetApp.newDataValidation().requireValueInList(['Serdos', 'Non Serdos', 'LB', 'Praktisi'], true).build();
  sheet.getRange(3, 11, rowLimit).setDataValidation(klasRule);
  
  // Jabatan
  var jabRule = SpreadsheetApp.newDataValidation().requireValueInList(['Asisten Ahli', 'Lektor', 'Lektor Kepala', 'Guru Besar', 'Tenaga Pengajar'], true).build();
  sheet.getRange(3, 13, rowLimit).setDataValidation(jabRule);

  // Fakultas
  var fakultasList = [
    'Fakultas Kedokteran', 'Fakultas Kedokteran Gigi', 'Fakultas Hukum', 'Fakultas Ekonomi dan Bisnis',
    'Fakultas Farmasi', 'Fakultas Kedokteran Hewan', 'Fakultas Ilmu Sosial dan Ilmu Politik',
    'Fakultas Sains dan Teknologi', 'Fakultas Kesehatan Masyarakat', 'Fakultas Psikologi',
    'Fakultas Ilmu Budaya', 'Fakultas Keperawatan', 'Fakultas Perikanan dan Kelautan',
    'Fakultas Vokasi', 'Fakultas Teknologi Maju dan Multidisiplin',
    'Fakultas Ilmu Kesehatan, Kedokteran, dan Ilmu Alam', 'Sekolah Pascasarjana', 'Non Unair'
  ];
  var fakultasRule = SpreadsheetApp.newDataValidation().requireValueInList(fakultasList, true).build();
  sheet.getRange(3, 14, rowLimit).setDataValidation(fakultasRule);

  sheet.setFrozenRows(2);
  SpreadsheetApp.getUi().alert('Template Berhasil Dibuat! Silakan isi data di bawah baris header.');
}

/**
 * Mengubah data spreadsheet menjadi JSON untuk di-copy ke Web App
 */
function exportAsJSON() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var rows = sheet.getDataRange().getValues();
  var data = [];
  
  // Skip 2 baris header
  for (var i = 2; i < rows.length; i++) {
    var r = rows[i];
    if (!r[1]) continue; // Skip jika Kode MK kosong
    
    data.push({
      kodeMK: String(r[1]),
      namaMK: String(r[2]),
      kodeKelas: String(r[3]),
      hari: String(r[5]),
      waktu: String(r[6]),
      ruangKelas: String(r[7]),
      namaLengkapGelar: String(r[8]),
      nip: String(r[9]),
      klasifikasi: String(r[10]),
      golongan: String(r[11]),
      jabatan: String(r[12]),
      fakultas: String(r[13]),
      ktp: String(r[14]),
      npwp: String(r[15]),
      rekening: String(r[16]),
      namaBank: String(r[17]),
      sks: Number(r[18]) || 0,
      kehadiran: [0, 0, 0, 0, 0, 0, 0, Number(r[20]) || 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, Number(r[21]) || 0],
      totalTM: Number(r[19]) || 0,
      perkalian: Number(r[23]) || 1,
      ttm: Number(r[24]) || 0,
      sksAjarPDB: Number(r[25]) || 0,
      sksLintasFakultas: Number(r[26]) || 0,
      sksFakultasInduk: Number(r[27]) || 0,
      totalBebanMengajar: Number(r[28]) || 0
    });
  }
  
  var json = JSON.stringify(data, null, 2);
  
  // Tampilkan Modal untuk Copy
  var html = HtmlService.createHtmlOutput(
    '<h3>Berhasil Generate JSON!</h3>' +
    '<p>Silakan copy kode di bawah ini lalu paste ke menu <b>Import JSON</b> di aplikasi Web:</p>' +
    '<textarea style="width:100%; height:300px; font-family:monospace; font-size:10px;">' + json + '</textarea>'
  ).setWidth(500).setHeight(450);
  
  SpreadsheetApp.getUi().showModalDialog(html, 'Export Data PDB');
}
