
export interface LecturerRecord {
  id: string;
  // MK PDB
  kodeMK: string;
  namaMK: string;
  kodeKelas: string;
  
  // Jadwal
  hari: string;
  waktu: string;
  ruangKelas: string;
  
  // Dosen / Pengajar
  namaLengkapGelar: string;
  nip: string;
  klasifikasi: string; // Serdos, Non Serdos, LB, Praktisi
  golongan: string;
  jabatan: string;
  fakultas: string;
  ktp: string;
  npwp: string;
  rekening: string;
  namaBank: string;
  npwpBank?: string; // Secondary NPWP mention in table
  
  // Pembelajaran
  sks: number;
  kehadiran: number[]; // TM1 to TM16 (and UTS/UAS)
  totalTM: number;
  
  // Beban Mengajar
  perkalian: number;
  ttm: number;
  sksAjarPDB: number;
  sksLintasFakultas: number;
  sksFakultasInduk: number;
  totalBebanMengajar: number;
}

export type SectionKey = 'mk' | 'jadwal' | 'dosen' | 'pembelajaran' | 'beban';
