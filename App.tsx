
import React, { useState, useEffect } from 'react';
import { LecturerRecord } from './types';
import { INITIAL_RECORD } from './constants';
import { DataEntryForm } from './components/DataEntryForm';
import { DataTable } from './components/DataTable';
import { LoginPage } from './components/LoginPage';
import { Plus, Table as TableIcon, FileText, FileSpreadsheet, X as CloseIcon, CheckCircle, AlertTriangle, LogOut, Upload, ClipboardPaste, Cloud, RefreshCw, Loader2 } from 'lucide-react';
import * as XLSX from 'https://esm.sh/xlsx';

// More compatible ID generator
const generateId = () => Math.random().toString(36).substr(2, 9) + Date.now().toString(36);

// API URL Google Apps Script
const API_URL = "https://script.google.com/macros/s/AKfycbwej9PzzB6Yw9YfXSDXso-uJc3rN1rOAhFPHm0HMui6o-pXzKh5DiKcWMBugEhOsVl2/exec";

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [records, setRecords] = useState<LecturerRecord[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [importJson, setImportJson] = useState("");
  const [editingRecord, setEditingRecord] = useState<LecturerRecord | null>(null);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [isLogoutConfirmOpen, setIsLogoutConfirmOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Check login status on mount
  useEffect(() => {
    const authStatus = localStorage.getItem('isLoggedIn');
    if (authStatus === 'true') {
      setIsLoggedIn(true);
    }
  }, []);

  // LOAD DATA FROM CLOUD
  useEffect(() => {
    if (isLoggedIn) {
      fetchDataFromCloud();
    }
  }, [isLoggedIn]);

  const fetchDataFromCloud = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      
      // Ensure data structure
      const validData = Array.isArray(data) ? data.map((r: any) => ({
        ...INITIAL_RECORD(),
        ...r,
        id: r.id && r.id.length > 1 ? r.id : generateId() // Ensure ID exists
      })) : [];

      setRecords(validData);
      if (validData.length > 0) {
        showNotification("Data berhasil disinkronisasi dari Cloud", "success");
      }
    } catch (error) {
      console.error("Fetch Error:", error);
      showNotification("Gagal memuat data dari Spreadsheet Cloud", "error");
    } finally {
      setIsLoading(false);
    }
  };

  const saveDataToCloud = async (newRecords: LecturerRecord[]) => {
    setIsLoading(true);
    try {
      // Optimistic update locally first
      setRecords(newRecords);

      // Send to Cloud
      await fetch(API_URL, {
        method: 'POST',
        body: JSON.stringify(newRecords)
      });
      // Silent success or optional notification
      // showNotification("Perubahan disimpan ke Cloud", "success");
    } catch (error) {
      console.error("Save Error:", error);
      showNotification("Gagal menyimpan ke Cloud! Cek koneksi internet.", "error");
      // Optional: Revert local state if needed, but for now we keep local state
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    localStorage.setItem('isLoggedIn', 'true');
  };

  const executeLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('isLoggedIn');
    setIsLogoutConfirmOpen(false);
    setRecords([]); // Clear data on logout
  };

  const showNotification = (message: string, type: 'success' | 'error' = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleSaveRecord = (record: LecturerRecord) => {
    let updatedRecords: LecturerRecord[];
    if (editingRecord) {
      updatedRecords = records.map(r => r.id === record.id ? record : r);
      showNotification("Data dosen berhasil diperbarui");
    } else {
      updatedRecords = [...records, { ...record, id: generateId() }];
      showNotification("Data dosen baru berhasil ditambahkan");
    }
    
    setIsFormOpen(false);
    setEditingRecord(null);
    saveDataToCloud(updatedRecords);
  };

  const handleImportJson = () => {
    try {
      const parsed = JSON.parse(importJson);
      if (Array.isArray(parsed)) {
        const withIds = parsed.map(item => ({
          ...INITIAL_RECORD(),
          ...item,
          id: generateId()
        }));
        
        const updatedRecords = [...records, ...withIds];
        showNotification(`Berhasil mengimport ${withIds.length} data dosen`);
        setIsImportModalOpen(false);
        setImportJson("");
        saveDataToCloud(updatedRecords);
      } else {
        throw new Error("Format harus berupa array");
      }
    } catch (e) {
      showNotification("Format JSON tidak valid!", "error");
    }
  };

  const confirmDelete = (id: string) => {
    setDeleteConfirmId(id);
  };

  const executeDelete = () => {
    if (deleteConfirmId) {
      const updatedRecords = records.filter(r => r.id !== deleteConfirmId);
      showNotification("Data berhasil dihapus dari sistem", "success");
      setDeleteConfirmId(null);
      setIsFormOpen(false);
      setEditingRecord(null);
      saveDataToCloud(updatedRecords);
    }
  };

  const handleEditRecord = (record: LecturerRecord) => {
    setEditingRecord(record);
    setIsFormOpen(true);
  };

  const exportToExcel = () => {
    if (records.length === 0) {
      showNotification("Tidak ada data untuk diexport", "error");
      return;
    }

    // Prepare Header Rows
    const header1 = [
      'No.', 'MK PDB', '', '', '', 'Jadwal', '', '', 'Dosen / Pengajar', '', '', '', '', '', '', '', '', '', 
      'Pembelajaran', '', '', '', '', 'Beban Mengajar', '', '', '', '', ''
    ];
    
    const header2 = [
      '', 'Kode MK', 'Nama MK', 'Kelas', '', 'Hari', 'Waktu', 'Ruang', 'Nama Lengkap & Gelar', 'NIP/NIDN', 'Klasifikasi', 'Gol.', 'Jabatan', 'Fakultas', 'KTP', 'NPWP', 'Rekening', 'Bank',
      'SKS', 'Total TM', 'UTS', 'UAS', '', 'Perkalian', 'TTM', 'AJAR PDB', 'Lintas', 'Induk', 'Total Beban'
    ];

    // Prepare Data
    const dataRows = records.map((r, i) => [
      i + 1,
      r.kodeMK,
      r.namaMK,
      r.kodeKelas,
      '', // spacer
      r.hari,
      r.waktu,
      r.ruangKelas,
      r.namaLengkapGelar,
      r.nip,
      r.klasifikasi,
      r.golongan,
      r.jabatan,
      r.fakultas,
      r.ktp,
      r.npwp,
      r.rekening,
      r.namaBank,
      r.sks,
      r.totalTM,
      r.kehadiran[7], // UTS
      r.kehadiran[17], // UAS
      '', // spacer
      r.perkalian,
      r.ttm,
      r.sksAjarPDB,
      r.sksLintasFakultas,
      r.sksFakultasInduk,
      r.totalBebanMengajar
    ]);

    // Create Worksheet
    const ws = XLSX.utils.aoa_to_sheet([header1, header2, ...dataRows]);

    // Define Merges
    ws['!merges'] = [
      { s: { r: 0, c: 1 }, e: { r: 0, c: 3 } },
      { s: { r: 0, c: 5 }, e: { r: 0, c: 7 } },
      { s: { r: 0, c: 8 }, e: { r: 0, c: 17 } },
      { s: { r: 0, c: 18 }, e: { r: 0, c: 21 } },
      { s: { r: 0, c: 23 }, e: { r: 0, c: 28 } },
      { s: { r: 0, c: 0 }, e: { r: 1, c: 0 } }
    ];

    const wscols = [{ wch: 5 }, { wch: 15 }, { wch: 30 }, { wch: 10 }, { wch: 2 }, { wch: 10 }, { wch: 15 }, { wch: 10 }, { wch: 35 }, { wch: 20 }, { wch: 15 }, { wch: 8 }, { wch: 20 }, { wch: 20 }, { wch: 20 }, { wch: 20 }, { wch: 20 }, { wch: 20 }, { wch: 8 }, { wch: 10 }, { wch: 8 }, { wch: 8 }, { wch: 2 }, { wch: 10 }, { wch: 8 }, { wch: 12 }, { wch: 12 }, { wch: 12 }, { wch: 15 }];
    ws['!cols'] = wscols;

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Data Dosen PDB");
    XLSX.writeFile(wb, "Data_Dosen_PDB.xlsx");
    showNotification("Data berhasil diexport ke Excel");
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 bg-white/60 backdrop-blur-sm z-[100] flex items-center justify-center flex-col gap-3">
          <Loader2 size={48} className="text-blue-600 animate-spin" />
          <p className="text-blue-800 font-bold animate-pulse">Menghubungkan ke Cloud...</p>
        </div>
      )}

      {/* Header */}
      <header className="bg-blue-800 text-white p-4 shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-white p-2 rounded-lg shadow-inner">
              <FileText className="text-blue-800 w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold flex items-center gap-2">
                DATA DOSEN PDB
                <span className="text-[10px] bg-blue-600 px-2 py-0.5 rounded-full border border-blue-400 flex items-center gap-1">
                  <Cloud size={10} /> Cloud Active
                </span>
              </h1>
              <p className="text-xs text-blue-200">Manajemen Jadwal, Pengajar & Beban Mengajar</p>
            </div>
          </div>
          
          <div className="flex gap-2 flex-wrap justify-center">
            <button 
              onClick={fetchDataFromCloud}
              className="flex items-center gap-2 px-3 py-2 bg-blue-900/50 hover:bg-blue-900 rounded-md transition-colors text-xs font-medium border border-blue-400/30"
              title="Refresh Data dari Cloud"
            >
              <RefreshCw size={16} />
            </button>
            <button 
              onClick={() => setIsImportModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-700 hover:bg-blue-600 rounded-md transition-colors text-sm font-medium border border-blue-400/30"
            >
              <Upload size={18} />
              Import
            </button>
            <button 
              onClick={exportToExcel}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 rounded-md transition-colors text-sm font-medium shadow-sm"
            >
              <FileSpreadsheet size={18} />
              Export
            </button>
            <button 
              onClick={() => {
                setEditingRecord(null);
                setIsFormOpen(true);
              }}
              className="flex items-center gap-2 px-4 py-2 bg-yellow-500 hover:bg-yellow-400 text-blue-900 rounded-md transition-colors text-sm font-bold shadow-md"
            >
              <Plus size={18} />
              Tambah Data
            </button>
            <button 
              onClick={() => setIsLogoutConfirmOpen(true)}
              className="flex items-center gap-2 px-3 py-2 bg-rose-700 hover:bg-rose-600 rounded-md transition-colors text-sm font-medium ml-2"
              title="Logout"
            >
              <LogOut size={18} />
              Keluar
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6">
        {notification && (
          <div className={`fixed top-20 right-4 z-50 flex items-center gap-3 p-4 rounded-lg shadow-2xl animate-in slide-in-from-right-full border ${
            notification.type === 'success' ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-800'
          }`}>
            <CheckCircle size={20} />
            <span className="font-semibold">{notification.message}</span>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-700 font-semibold">
              <TableIcon size={20} className="text-blue-600" />
              Daftar Entry Data
            </div>
            <span className="text-xs font-medium text-slate-500 bg-slate-200 px-2 py-1 rounded-full">
              Total: {records.length} Baris
            </span>
          </div>
          
          <div className="p-0 overflow-x-auto">
            <DataTable 
              records={records} 
              onEdit={handleEditRecord} 
              onDelete={confirmDelete} 
            />
          </div>

          {records.length === 0 && !isLoading && (
            <div className="p-20 text-center flex flex-col items-center gap-4 text-slate-400">
              <div className="bg-slate-50 p-6 rounded-full border border-dashed border-slate-200">
                <Cloud size={48} className="opacity-20" />
              </div>
              <p>Belum ada data di Spreadsheet Cloud. Silakan Import JSON atau klik "Tambah Data".</p>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-100 border-t border-slate-200 p-4 text-center text-slate-500 text-xs">
        &copy; 2025 Pembelajaran Dasar Bersama
      </footer>

      {/* Form Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl my-auto animate-in fade-in zoom-in duration-200 max-h-[90vh] flex flex-col">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-blue-50/50 rounded-t-2xl">
              <div>
                <h2 className="text-xl font-bold text-slate-800">{editingRecord ? 'Edit Data Dosen' : 'Tambah Data Dosen Baru'}</h2>
                <p className="text-xs text-slate-500">Lengkapi seluruh kolom sesuai dengan format tabel akademik.</p>
              </div>
              <button onClick={() => setIsFormOpen(false)} className="p-2 hover:bg-slate-200 rounded-full transition-colors"><CloseIcon size={20} className="text-slate-400" /></button>
            </div>
            <div className="overflow-y-auto p-6 flex-1">
              <DataEntryForm 
                initialData={editingRecord || INITIAL_RECORD()} 
                onSave={handleSaveRecord} 
                onCancel={() => setIsFormOpen(false)} 
                onDelete={editingRecord ? () => confirmDelete(editingRecord.id) : undefined}
                isLoading={isLoading}
              />
            </div>
          </div>
        </div>
      )}

      {/* Import Modal */}
      {isImportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl animate-in zoom-in duration-200 border border-slate-100 p-6">
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 text-blue-600 rounded-lg"><ClipboardPaste size={24} /></div>
                <div>
                  <h2 className="text-xl font-bold text-slate-800">Import Data JSON</h2>
                  <p className="text-xs text-slate-500">Tempelkan kode JSON untuk disave langsung ke Cloud.</p>
                </div>
              </div>
              <button onClick={() => setIsImportModalOpen(false)} className="text-slate-400 hover:text-slate-600"><CloseIcon size={24} /></button>
            </div>
            <textarea
              value={importJson}
              onChange={(e) => setImportJson(e.target.value)}
              placeholder='Paste JSON di sini... Contoh: [{"kodeMK": "UAK25", "namaMK": "Agama", ...}]'
              className="w-full h-64 p-4 text-xs font-mono bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none mb-6 resize-none"
            />
            <div className="flex gap-3">
              <button onClick={() => setIsImportModalOpen(false)} className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl font-semibold transition-all">Batal</button>
              <button onClick={handleImportJson} className="flex-1 py-3 bg-blue-700 hover:bg-blue-800 text-white rounded-xl font-black shadow-lg shadow-blue-200 transition-all">IMPORT KE CLOUD</button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modals (Delete & Logout) */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-md animate-in zoom-in duration-150 text-center">
            <div className="mx-auto w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mb-4 border-2 border-rose-100"><AlertTriangle size={32} className="text-rose-600" /></div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Konfirmasi Hapus</h3>
            <p className="text-slate-500 text-sm mb-6">Apakah Anda yakin ingin menghapus data dosen ini?</p>
            <div className="flex gap-3 justify-center">
              <button onClick={() => setDeleteConfirmId(null)} className="px-6 py-2 bg-slate-100 text-slate-600 rounded-lg text-sm">Batal</button>
              <button onClick={executeDelete} className="px-6 py-2 bg-rose-600 text-white rounded-lg font-bold text-sm">Ya, Hapus Data</button>
            </div>
          </div>
        </div>
      )}

      {isLogoutConfirmOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-md animate-in zoom-in duration-150 text-center border border-slate-100">
            <div className="mx-auto w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mb-4 border-2 border-indigo-100"><LogOut size={32} className="text-indigo-600" /></div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Konfirmasi Keluar</h3>
            <p className="text-slate-500 text-sm mb-6">Apakah Anda yakin ingin mengakhiri sesi ini?</p>
            <div className="flex gap-3 justify-center">
              <button onClick={() => setIsLogoutConfirmOpen(false)} className="px-6 py-2 bg-slate-100 text-slate-600 rounded-lg text-sm">Batal</button>
              <button onClick={executeLogout} className="px-6 py-2 bg-indigo-600 text-white rounded-lg font-bold text-sm flex items-center gap-2">Ya, Keluar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
