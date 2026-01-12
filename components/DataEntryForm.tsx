
import React, { useState, useEffect } from 'react';
import { LecturerRecord } from '../types';
import { Input, Select } from './Input';
import { HARI_OPTIONS, GOLONGAN_OPTIONS, JABATAN_OPTIONS, KLASIFIKASI_OPTIONS, COURSE_DATA, KODE_KELAS_OPTIONS, WAKTU_OPTIONS, INITIAL_RECORD, RUANGAN_OPTIONS, FAKULTAS_OPTIONS } from '../constants';
import { Save, X, BookOpen, Clock, User, Award, Calculator, Search, Trash2, RotateCcw, Loader2 } from 'lucide-react';

interface FormProps {
  initialData: LecturerRecord;
  onSave: (data: LecturerRecord) => void;
  onCancel: () => void;
  onDelete?: () => void;
  isLoading?: boolean;
}

export const DataEntryForm: React.FC<FormProps> = ({ initialData, onSave, onCancel, onDelete, isLoading = false }) => {
  const [formData, setFormData] = useState<LecturerRecord>(initialData);

  // Auto-calculate logic
  useEffect(() => {
    const totalTM = formData.kehadiran.reduce((acc, curr) => acc + (Number(curr) || 0), 0);
    const totalBeban = (Number(formData.sksAjarPDB) || 0) + 
                       (Number(formData.sksLintasFakultas) || 0) + 
                       (Number(formData.sksFakultasInduk) || 0);

    setFormData(prev => ({
      ...prev,
      totalTM,
      totalBebanMengajar: totalBeban
    }));
  }, [
    formData.kehadiran, 
    formData.sksAjarPDB, 
    formData.sksLintasFakultas, 
    formData.sksFakultasInduk
  ]);

  const handleChange = (field: keyof LecturerRecord, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCourseSelect = (courseCode: string) => {
    const selectedCourse = COURSE_DATA.find(c => c.code === courseCode);
    if (selectedCourse) {
      setFormData(prev => ({
        ...prev,
        kodeMK: selectedCourse.code,
        namaMK: selectedCourse.name
      }));
    }
  };

  const handleKehadiranChange = (index: number, value: string) => {
    const newKehadiran = [...formData.kehadiran];
    newKehadiran[index] = Number(value) || 0;
    setFormData(prev => ({ ...prev, kehadiran: newKehadiran }));
  };

  const handleReset = () => {
    if (confirm("Reset seluruh isian form?")) {
      setFormData({ ...INITIAL_RECORD(), id: formData.id });
    }
  };

  return (
    <form className="space-y-10" onSubmit={(e) => { e.preventDefault(); onSave(formData); }}>
      
      {/* SECTION: MK PDB */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-blue-700 pb-2 border-b border-blue-100">
          <BookOpen size={18} />
          <h3 className="font-bold uppercase text-sm tracking-wide">Mata Kuliah (MK PDB)</h3>
        </div>
        
        <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100 mb-4">
          <label className="text-xs font-bold text-blue-800 uppercase tracking-wider mb-2 block flex items-center gap-2">
            <Search size={14} /> Pilih dari Daftar Mata Kuliah
          </label>
          <select 
            className="w-full px-3 py-2 bg-white border border-blue-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            onChange={(e) => handleCourseSelect(e.target.value)}
            value={COURSE_DATA.find(c => c.code === formData.kodeMK)?.code || ""}
          >
            <option value="">-- Pilih Mata Kuliah --</option>
            {COURSE_DATA.map(course => (
              <option key={course.code} value={course.code}>
                [{course.code}] {course.name}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Input 
            label="Kode MK" 
            value={formData.kodeMK} 
            onChange={e => handleChange('kodeMK', e.target.value)} 
            placeholder="Pilih atau ketik manual" 
            required 
          />
          <Input 
            label="Nama Mata Kuliah" 
            className="md:col-span-1" 
            value={formData.namaMK} 
            onChange={e => handleChange('namaMK', e.target.value)} 
            placeholder="Pilih atau ketik manual" 
            required 
          />
          <Select 
            label="Kode Kelas" 
            options={KODE_KELAS_OPTIONS} 
            value={formData.kodeKelas} 
            onChange={v => handleChange('kodeKelas', v)} 
          />
        </div>
      </section>

      {/* SECTION: JADWAL */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-indigo-700 pb-2 border-b border-indigo-100">
          <Clock size={18} />
          <h3 className="font-bold uppercase text-sm tracking-wide">Jadwal Perkuliahan</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Select label="Hari" options={HARI_OPTIONS} value={formData.hari} onChange={v => handleChange('hari', v)} />
          <Select 
            label="Waktu" 
            options={WAKTU_OPTIONS} 
            value={formData.waktu} 
            onChange={v => handleChange('waktu', v)} 
          />
          <Select 
            label="Ruang Kelas" 
            options={RUANGAN_OPTIONS} 
            value={formData.ruangKelas} 
            onChange={v => handleChange('ruangKelas', v)} 
          />
        </div>
      </section>

      {/* SECTION: DOSEN */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-emerald-700 pb-2 border-b border-emerald-100">
          <User size={18} />
          <h3 className="font-bold uppercase text-sm tracking-wide">Data Dosen / Pengajar</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Input label="Nama Lengkap & Gelar" className="md:col-span-2" value={formData.namaLengkapGelar} onChange={e => handleChange('namaLengkapGelar', e.target.value)} placeholder="Nama Dosen, S.Kom., M.T." required />
          <Input label="NIP / NIDN" value={formData.nip} onChange={e => handleChange('nip', e.target.value)} placeholder="19XXXXXXXXXXX" />
          <Select label="Klasifikasi" options={KLASIFIKASI_OPTIONS} value={formData.klasifikasi} onChange={v => handleChange('klasifikasi', v)} />
          <Select label="Golongan" options={GOLONGAN_OPTIONS} value={formData.golongan} onChange={v => handleChange('golongan', v)} />
          <Select label="Jabatan Fungsional" options={JABATAN_OPTIONS} value={formData.jabatan} onChange={v => handleChange('jabatan', v)} />
          <Select label="Fakultas" options={FAKULTAS_OPTIONS} value={formData.fakultas} onChange={v => handleChange('fakultas', v)} />
          <Input label="No. KTP" value={formData.ktp} onChange={e => handleChange('ktp', e.target.value)} />
          <Input label="NPWP" value={formData.npwp} onChange={e => handleChange('npwp', e.target.value)} />
          <Input label="No. Rekening" value={formData.rekening} onChange={e => handleChange('rekening', e.target.value)} />
          <Input label="Nama Bank" value={formData.namaBank} onChange={e => handleChange('namaBank', e.target.value)} />
        </div>
      </section>

      {/* SECTION: PEMBELAJARAN (TM1-TM16) */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-700 pb-2 border-b border-amber-100">
          <Award size={18} />
          <h3 className="font-bold uppercase text-sm tracking-wide">Kehadiran & Pembelajaran</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
          <div className="col-span-full mb-2">
            <Input label="SKS Mata Kuliah" type="number" value={formData.sks} onChange={e => handleChange('sks', Number(e.target.value))} />
          </div>
          {formData.kehadiran.map((val, idx) => {
            let label = `TM ${idx + 1}`;
            if (idx === 7) label = 'UTS';
            if (idx === 15) label = 'TM 15';
            if (idx === 16) label = 'TM 16';
            if (idx === 17) label = 'UAS';
            
            return (
              <div key={idx} className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">{label}</label>
                <input 
                  type="number"
                  min="0"
                  max="1"
                  step="1"
                  className="w-full border border-slate-300 rounded p-1 text-center text-xs focus:ring-1 focus:ring-amber-500 outline-none"
                  value={val}
                  onChange={(e) => handleKehadiranChange(idx, e.target.value)}
                />
              </div>
            )
          })}
          <div className="col-span-full pt-4 flex justify-between items-center border-t border-slate-200 mt-2">
             <span className="text-sm font-bold text-slate-600">TOTAL PERTEMUAN (TM):</span>
             <span className="text-xl font-black text-blue-600 bg-blue-50 px-4 py-1 rounded-lg border border-blue-100">{formData.totalTM}</span>
          </div>
        </div>
      </section>

      {/* SECTION: BEBAN MENGAJAR */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-rose-700 pb-2 border-b border-rose-100">
          <Calculator size={18} />
          <h3 className="font-bold uppercase text-sm tracking-wide">Beban Mengajar</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6">
          <Input label="Perkalian" type="number" step="0.1" value={formData.perkalian} onChange={e => handleChange('perkalian', Number(e.target.value))} />
          <Input label="TTM" type="number" value={formData.ttm} onChange={e => handleChange('ttm', Number(e.target.value))} />
          <Input label="SKS AJAR PDB" type="number" value={formData.sksAjarPDB} onChange={e => handleChange('sksAjarPDB', Number(e.target.value))} />
          <Input label="SKS Lintas Fak." type="number" value={formData.sksLintasFakultas} onChange={e => handleChange('sksLintasFakultas', Number(e.target.value))} />
          <Input label="SKS Fak. Induk" type="number" value={formData.sksFakultasInduk} onChange={e => handleChange('sksFakultasInduk', Number(e.target.value))} />
          <div className="bg-rose-50 p-2 rounded-lg border border-rose-100 flex flex-col items-center justify-center">
            <label className="text-[10px] font-bold text-rose-600 uppercase">Total Beban</label>
            <span className="text-xl font-bold text-rose-700">{formData.totalBebanMengajar}</span>
          </div>
        </div>
      </section>

      {/* FOOTER ACTIONS */}
      <div className="sticky bottom-0 bg-white pt-6 border-t border-slate-100 flex flex-col md:flex-row gap-3 justify-end pb-2">
        <div className="flex-1 flex gap-2">
           <button 
            type="button" 
            onClick={handleReset}
            disabled={isLoading}
            className="flex items-center justify-center gap-2 px-4 py-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all text-xs font-semibold disabled:opacity-50"
          >
            <RotateCcw size={14} />
            Reset Form
          </button>
          
          {onDelete && (
            <button 
              type="button" 
              onClick={onDelete}
              disabled={isLoading}
              className="flex items-center justify-center gap-2 px-4 py-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-all text-xs font-bold disabled:opacity-50"
            >
              <Trash2 size={14} />
              Hapus Record Ini
            </button>
          )}
        </div>

        <div className="flex gap-2">
          <button 
            type="button" 
            onClick={onCancel}
            disabled={isLoading}
            className="flex items-center justify-center gap-2 px-6 py-2.5 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors font-semibold text-sm disabled:opacity-50"
          >
            <X size={18} />
            Batal
          </button>
          <button 
            type="submit" 
            disabled={isLoading}
            className={`flex items-center justify-center gap-2 px-8 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all font-bold shadow-lg shadow-blue-200 text-sm ${isLoading ? 'opacity-70 cursor-wait' : ''}`}
          >
            {isLoading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Menyimpan...
              </>
            ) : (
              <>
                <Save size={18} />
                Simpan Data
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
};
