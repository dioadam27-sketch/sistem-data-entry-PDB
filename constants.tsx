
export const HARI_OPTIONS = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
export const KLASIFIKASI_OPTIONS = ['Serdos', 'Non Serdos', 'LB', 'Praktisi'];
export const GOLONGAN_OPTIONS = ['I/a', 'I/b', 'I/c', 'I/d', 'II/a', 'II/b', 'II/c', 'II/d', 'III/a', 'III/b', 'III/c', 'III/d', 'IV/a', 'IV/b', 'IV/c', 'IV/d', 'IV/e'];
export const JABATAN_OPTIONS = ['Asisten Ahli', 'Lektor', 'Lektor Kepala', 'Guru Besar', 'Tenaga Pengajar'];

export const FAKULTAS_OPTIONS = [
  'Fakultas Kedokteran',
  'Fakultas Kedokteran Gigi',
  'Fakultas Hukum',
  'Fakultas Ekonomi dan Bisnis',
  'Fakultas Farmasi',
  'Fakultas Kedokteran Hewan',
  'Fakultas Ilmu Sosial dan Ilmu Politik',
  'Fakultas Sains dan Teknologi',
  'Fakultas Kesehatan Masyarakat',
  'Fakultas Psikologi',
  'Fakultas Ilmu Budaya',
  'Fakultas Keperawatan',
  'Fakultas Perikanan dan Kelautan',
  'Fakultas Vokasi',
  'Fakultas Teknologi Maju dan Multidisiplin',
  'Fakultas Ilmu Kesehatan, Kedokteran, dan Ilmu Alam',
  'Sekolah Pascasarjana',
  'Non Unair'
];

export const WAKTU_OPTIONS = [
  '07.00 - 08.40',
  '09.00 - 10.40',
  '11.00 - 12.40',
  '13.00 - 14.40',
  '15.00 - 16.40'
];

export const RUANGAN_OPTIONS = [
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

export const COURSE_DATA = [
  { code: 'UAK25000001', name: 'Agama Islam 1' },
  { code: 'UAK25000002', name: 'Agama Kristen Protestan 1' },
  { code: 'UAK25000003', name: 'Agama Kristen Katolik 1' },
  { code: 'UAK25000004', name: 'Agama Hindu 1' },
  { code: 'UAK25000005', name: 'Agama Buddha 1' },
  { code: 'UAK25000006', name: 'Agama Kong Hu Cu 1' },
  { code: 'UAK25000007', name: 'Pancasila' },
  { code: 'UAK25000008', name: 'Kewarganegaraan' },
  { code: 'UAK25000009', name: 'Bahasa Indonesia' },
  { code: 'UAK25000010', name: 'Data dan Pustaka' },
  { code: 'UAK25000011', name: 'Logika dan Pemikiran Kritis' },
  { code: 'UAK25000012', name: 'Pengembangan Diri Kewirausahaan' },
  { code: 'UAK25000013', name: 'Inovasi dan Kolaborasi Bisnis' },
  { code: 'UAR25000001', name: 'Etika dan Hukum Kesehatan' },
  { code: 'UAR25000002', name: 'Komunikasi Kesehatan dan Layanan Dasar Kesehatan' },
  { code: 'UAR25000003', name: 'Biologi Dasar' },
  { code: 'UAR25000004', name: 'Kimia Dasar' },
];

// Generate PDB01 - PDB125 automatically
const pdbCodes = Array.from({ length: 125 }, (_, i) => `PDB${(i + 1).toString().padStart(2, '0')}`);

export const KODE_KELAS_OPTIONS = [
  ...pdbCodes,
  'PDB Inter 1',
  'PDB Inter 2',
  'BWI-A',
  'BWI-B',
  'BWI-C',
  'BWI-D',
  'BWI-E',
  'BWI-F'
];

export const INITIAL_RECORD = (): any => ({
  id: '',
  kodeMK: '',
  namaMK: '',
  kodeKelas: '',
  hari: '',
  waktu: '',
  ruangKelas: '',
  namaLengkapGelar: '',
  nip: '',
  klasifikasi: '',
  golongan: '',
  jabatan: '',
  fakultas: '',
  ktp: '',
  npwp: '',
  rekening: '',
  namaBank: '',
  npwpBank: '',
  sks: 0,
  kehadiran: Array(18).fill(0), // 16 TM + UTS + UAS
  totalTM: 0,
  perkalian: 1,
  ttm: 0,
  sksAjarPDB: 0,
  sksLintasFakultas: 0,
  sksFakultasInduk: 0,
  totalBebanMengajar: 0,
});
