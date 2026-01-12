
/**
 * CODE.GS - SERVER SIDE SCRIPT
 * Salin seluruh kode ini ke dalam editor Google Apps Script.
 */

// --- API HANDLERS (Untuk Web App) ---

function doGet(e) {
  return handleRequest(e);
}

function doPost(e) {
  return handleRequest(e);
}

function handleRequest(e) {
  // LockService mencegah konflik jika banyak orang menyimpan data bersamaan
  var lock = LockService.getScriptLock();
  lock.tryLock(30000); // Tunggu antrian maksimal 30 detik
  
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // 1. JIKA REQUEST ADALAH GET (READ DATA)
    if (!e.postData) {
      var rows = sheet.getDataRange().getValues();
      var data = [];
      
      // Loop dari baris ke-3 (karena baris 1 & 2 adalah Header)
      for (var i = 2; i < rows.length; i++) {
        var r = rows[i];
        if (!r[1]) continue; // Skip jika kolom Kode MK kosong
        
        // Ambil data kehadiran (array checkbox) dari kolom tersembunyi (AD / Index 29)
        // Jika tidak ada, fallback ke nilai visual UTS/UAS
        var kehadiran = [];
        try {
           if(r[29]) kehadiran = JSON.parse(r[29]);
        } catch(err) {}
        
        if (!kehadiran || kehadiran.length === 0) {
           kehadiran = new Array(18).fill(0);
           kehadiran[7] = Number(r[20]) || 0; // UTS
           kehadiran[17] = Number(r[21]) || 0; // UAS
        }

        // Mapping baris Excel ke Object JSON
        data.push({
          id: String(r[0]), 
          kodeMK: String(r[1]),
          namaMK: String(r[2]),
          kodeKelas: String(r[3]),
          // Col 4 Spacer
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
          sks: Number(r[18]),
          totalTM: Number(r[19]),
          kehadiran: kehadiran, 
          // Col 21, 22 handled in kehadiran
          perkalian: Number(r[23]),
          ttm: Number(r[24]),
          sksAjarPDB: Number(r[25]),
          sksLintasFakultas: Number(r[26]),
          sksFakultasInduk: Number(r[27]),
          totalBebanMengajar: Number(r[28])
        });
      }
      
      return ContentService.createTextOutput(JSON.stringify(data))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    // 2. JIKA REQUEST ADALAH POST (SAVE DATA)
    var newData = JSON.parse(e.postData.contents);
    if (!Array.isArray(newData)) {
       return ContentService.createTextOutput(JSON.stringify({status: "error", message: "Format data salah. Harus berupa Array."}))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    // Hapus data lama (Clear konten dari baris 3 ke bawah, sampai kolom AD)
    var lastRow = sheet.getLastRow();
    if (lastRow > 2) {
      sheet.getRange(3, 1, lastRow - 2, 30).clearContent();
    }
    
    // Tulis data baru
    if (newData.length > 0) {
      var outputRows = newData.map(function(d) {
        var k = d.kehadiran || new Array(18).fill(0);
        return [
          d.id, // Col A: ID (penting untuk referensi update/delete)
          d.kodeMK,
          d.namaMK,
          d.kodeKelas,
          "", // Spacer
          d.hari,
          d.waktu,
          d.ruangKelas,
          d.namaLengkapGelar,
          d.nip,
          d.klasifikasi,
          d.golongan,
          d.jabatan,
          d.fakultas,
          d.ktp,
          d.npwp,
          d.rekening,
          d.namaBank,
          d.sks,
          d.totalTM,
          k[7] || 0, // UTS (Visual Excel)
          k[17] || 0, // UAS (Visual Excel)
          "", // Spacer
          d.perkalian,
          d.ttm,
          d.sksAjarPDB,
          d.sksLintasFakultas,
          d.sksFakultasInduk,
          d.totalBebanMengajar,
          JSON.stringify(k) // Col AD (Hidden): Menyimpan data checkbox lengkap
        ];
      });
      
      sheet.getRange(3, 1, outputRows.length, 30).setValues(outputRows);
    }
    
    return ContentService.createTextOutput(JSON.stringify({status: "success", count: newData.length}))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (e) {
    return ContentService.createTextOutput(JSON.stringify({status: "error", message: e.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

// --- SETUP MENU SPREADSHEET ---

function onOpen() {
  var ui = SpreadsheetApp.getUi();
  ui.createMenu('🚀 Sistem PDB')
      .addItem('Setup Template (Reset Sheet)', 'setupTemplate')
      .addToUi();
}

function setupTemplate() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  sheet.clear();
  
  // Header 1 (Kategori)
  var h1 = [
    'ID Record', 'MK PDB', '', '', '', 'Jadwal', '', '', 'Dosen / Pengajar', '', '', '', '', '', '', '', '', '', 
    'Pembelajaran', '', '', '', '', 'Beban Mengajar', '', '', '', '', '', 'RAW_DATA'
  ];
  
  // Header 2 (Spesifik)
  var h2 = [
    '', 'Kode MK', 'Nama MK', 'Kelas', '', 'Hari', 'Waktu', 'Ruang', 'Nama Lengkap & Gelar', 'NIP/NIDN', 'Klasifikasi', 'Gol.', 'Jabatan', 'Fakultas', 'KTP', 'NPWP', 'Rekening', 'Bank',
    'SKS', 'Total TM', 'UTS', 'UAS', '', 'Perkalian', 'TTM', 'AJAR PDB', 'Lintas', 'Induk', 'Total Beban', 'Do Not Edit'
  ];
  
  sheet.appendRow(h1);
  sheet.appendRow(h2);
  
  // Styling Header
  sheet.getRange("A1:AD1").setBackground("#1e293b").setFontColor("white").setFontWeight("bold").setHorizontalAlignment("center");
  sheet.getRange("A2:AD2").setBackground("#f1f5f9").setFontWeight("bold").setHorizontalAlignment("center").setBorder(true, true, true, true, true, true);
  
  // Merging
  sheet.getRange("B1:D1").merge().setValue("MK PDB");
  sheet.getRange("F1:H1").merge().setValue("JADWAL");
  sheet.getRange("I1:R1").merge().setValue("DATA DOSEN");
  sheet.getRange("S1:W1").merge().setValue("PEMBELAJARAN");
  sheet.getRange("X1:AC1").merge().setValue("BEBAN MENGAJAR");
  
  // Validasi Dropdown
  var rowLimit = 500;
  
  // Hari (Kolom F / Indeks 6)
  var hariRule = SpreadsheetApp.newDataValidation().requireValueInList(['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'], true).build();
  sheet.getRange(3, 6, rowLimit).setDataValidation(hariRule);
  
  // Ruangan (Kolom H / Indeks 8) - List disederhanakan, sesuaikan dengan constants.tsx jika perlu sinkronisasi penuh
  var ruangRule = SpreadsheetApp.newDataValidation().requireValueInList(['G 101', 'G 102', 'G 201', 'G 202', 'GC-2.01', 'GC-3.01', 'S 202', 'S 203'], false).build(); // Allow invalid agar list panjang tidak error di script ini
  sheet.getRange(3, 8, rowLimit).setDataValidation(ruangRule);

  // Freeze Header
  sheet.setFrozenRows(2);
  
  SpreadsheetApp.getUi().alert('Template Siap! Kolom AD (30) digunakan untuk menyimpan data teknis aplikasi, jangan dihapus.');
}
