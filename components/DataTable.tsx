
import React from 'react';
import { LecturerRecord } from '../types';
import { Edit2, Trash2 } from 'lucide-react';

interface TableProps {
  records: LecturerRecord[];
  onEdit: (record: LecturerRecord) => void;
  onDelete: (id: string) => void;
}

export const DataTable: React.FC<TableProps> = ({ records, onEdit, onDelete }) => {
  return (
    <div className="w-full">
      <table className="w-full border-collapse text-left min-w-[2000px]">
        <thead className="sticky top-0 z-10">
          {/* Main Category Header */}
          <tr className="text-white text-[10px] font-bold uppercase tracking-widest text-center">
            <th className="bg-slate-800 border-r border-slate-700 p-2" colSpan={4}>MK PDB</th>
            <th className="bg-slate-700 border-r border-slate-600 p-2" colSpan={3}>Jadwal</th>
            <th className="bg-indigo-700 border-r border-indigo-600 p-2" colSpan={10}>Dosen / Pengajar</th>
            <th className="bg-amber-700 border-r border-amber-600 p-2" colSpan={5}>Pembelajaran</th>
            <th className="bg-rose-700 p-2" colSpan={6}>Beban Mengajar</th>
            <th className="bg-slate-900 p-2 sticky right-0" rowSpan={2}></th>
          </tr>
          {/* Specific Columns Header */}
          <tr className="bg-slate-100 text-slate-500 text-[10px] font-bold uppercase border-b border-slate-300">
            <th className="p-3 whitespace-nowrap border-r border-slate-200 min-w-[50px]">No.</th>
            <th className="p-3 whitespace-nowrap border-r border-slate-200 min-w-[100px]">Kode MK</th>
            <th className="p-3 whitespace-nowrap border-r border-slate-200 min-w-[200px]">Nama MK</th>
            <th className="p-3 whitespace-nowrap border-r border-slate-200 min-w-[80px]">Kelas</th>
            
            <th className="p-3 whitespace-nowrap border-r border-slate-200 min-w-[100px]">Hari</th>
            <th className="p-3 whitespace-nowrap border-r border-slate-200 min-w-[100px]">Waktu</th>
            <th className="p-3 whitespace-nowrap border-r border-slate-200 min-w-[100px]">Ruang</th>

            <th className="p-3 whitespace-nowrap border-r border-slate-200 min-w-[250px]">Nama Lengkap & Gelar</th>
            <th className="p-3 whitespace-nowrap border-r border-slate-200 min-w-[120px]">NIP/NIDN</th>
            <th className="p-3 whitespace-nowrap border-r border-slate-200">Klasifikasi</th>
            <th className="p-3 whitespace-nowrap border-r border-slate-200">Gol.</th>
            <th className="p-3 whitespace-nowrap border-r border-slate-200 min-w-[130px]">Jabatan Fungsional</th>
            <th className="p-3 whitespace-nowrap border-r border-slate-200">Fakultas</th>
            <th className="p-3 whitespace-nowrap border-r border-slate-200">KTP</th>
            <th className="p-3 whitespace-nowrap border-r border-slate-200">NPWP</th>
            <th className="p-3 whitespace-nowrap border-r border-slate-200">Rekening</th>
            <th className="p-3 whitespace-nowrap border-r border-slate-200 min-w-[150px]">Bank</th>

            <th className="p-3 whitespace-nowrap border-r border-slate-200 text-center">SKS</th>
            <th className="p-3 whitespace-nowrap border-r border-slate-200 text-center">TM 1-16</th>
            <th className="p-3 whitespace-nowrap border-r border-slate-200 text-center">UTS</th>
            <th className="p-3 whitespace-nowrap border-r border-slate-200 text-center">UAS</th>
            <th className="p-3 whitespace-nowrap border-r border-slate-200 text-center bg-amber-50 text-amber-700">Total TM</th>

            <th className="p-3 whitespace-nowrap border-r border-slate-200 text-center">Perkalian</th>
            <th className="p-3 whitespace-nowrap border-r border-slate-200 text-center">TTM</th>
            <th className="p-3 whitespace-nowrap border-r border-slate-200 text-center">AJAR PDB</th>
            <th className="p-3 whitespace-nowrap border-r border-slate-200 text-center">Lintas</th>
            <th className="p-3 whitespace-nowrap border-r border-slate-200 text-center">Induk</th>
            <th className="p-3 whitespace-nowrap text-center bg-rose-50 text-rose-700 font-black">Total Beban</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 bg-white">
          {records.map((record, index) => (
            <tr key={record.id} className="hover:bg-blue-50/30 transition-colors group">
              <td className="p-3 text-xs text-slate-400 border-r border-slate-100 text-center">{index + 1}.</td>
              <td className="p-3 text-xs font-mono border-r border-slate-100">{record.kodeMK}</td>
              <td className="p-3 text-xs font-semibold text-slate-700 border-r border-slate-100">{record.namaMK}</td>
              <td className="p-3 text-xs text-center border-r border-slate-100">{record.kodeKelas}</td>

              <td className="p-3 text-xs border-r border-slate-100">{record.hari}</td>
              <td className="p-3 text-xs border-r border-slate-100">{record.waktu}</td>
              <td className="p-3 text-xs border-r border-slate-100">{record.ruangKelas}</td>

              <td className="p-3 text-xs font-bold text-blue-800 border-r border-slate-100 bg-blue-50/20">{record.namaLengkapGelar}</td>
              <td className="p-3 text-xs font-mono border-r border-slate-100">{record.nip}</td>
              <td className="p-3 text-xs border-r border-slate-100">{record.klasifikasi}</td>
              <td className="p-3 text-xs border-r border-slate-100 text-center">{record.golongan}</td>
              <td className="p-3 text-xs border-r border-slate-100">{record.jabatan}</td>
              <td className="p-3 text-xs border-r border-slate-100 uppercase">{record.fakultas}</td>
              <td className="p-3 text-xs border-r border-slate-100 font-mono">{record.ktp}</td>
              <td className="p-3 text-xs border-r border-slate-100 font-mono">{record.npwp}</td>
              <td className="p-3 text-xs border-r border-slate-100 font-mono">{record.rekening}</td>
              <td className="p-3 text-xs border-r border-slate-100">{record.namaBank}</td>

              <td className="p-3 text-xs text-center font-bold border-r border-slate-100">{record.sks}</td>
              <td className="p-3 text-[10px] text-center border-r border-slate-100">
                <span className="flex gap-0.5 justify-center">
                  {record.kehadiran.slice(0, 16).map((k, i) => (
                    <span key={i} className={`w-2 h-4 rounded-[1px] ${k > 0 ? 'bg-green-400' : 'bg-slate-200'}`}></span>
                  ))}
                </span>
              </td>
              <td className="p-3 text-xs text-center border-r border-slate-100">{record.kehadiran[7]}</td>
              <td className="p-3 text-xs text-center border-r border-slate-100">{record.kehadiran[17]}</td>
              <td className="p-3 text-xs text-center font-bold border-r border-slate-100 bg-amber-50">{record.totalTM}</td>

              <td className="p-3 text-xs text-center border-r border-slate-100">{record.perkalian}</td>
              <td className="p-3 text-xs text-center border-r border-slate-100">{record.ttm}</td>
              <td className="p-3 text-xs text-center border-r border-slate-100">{record.sksAjarPDB}</td>
              <td className="p-3 text-xs text-center border-r border-slate-100">{record.sksLintasFakultas}</td>
              <td className="p-3 text-xs text-center border-r border-slate-100">{record.sksFakultasInduk}</td>
              <td className="p-3 text-xs text-center font-black bg-rose-50 border-r border-slate-100 text-rose-600">{record.totalBebanMengajar}</td>

              <td className="p-3 sticky right-0 bg-white group-hover:bg-blue-50 transition-colors shadow-[-4px_0_10px_rgba(0,0,0,0.05)] text-center">
                <div className="flex items-center justify-center gap-2">
                  <button 
                    onClick={() => onEdit(record)}
                    className="p-1.5 hover:bg-blue-100 rounded text-blue-600 transition-colors"
                    title="Edit Data"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button 
                    onClick={() => onDelete(record.id)}
                    className="p-2 bg-rose-100 hover:bg-rose-200 rounded-lg text-rose-600 transition-all shadow-sm"
                    title="Hapus Data"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
