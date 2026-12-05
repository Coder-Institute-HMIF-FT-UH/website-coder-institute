export interface ArsipPengurusItem {
  nama: string;
  jabatan: string;
}

export interface ArsipDivisiPengurus {
  id: string;
  title: string;
  members: ArsipPengurusItem[];
}

export const arsipPengurus2025: ArsipDivisiPengurus[] = [
  {
    id: 'arsip-2025-inti',
    title: 'Pengurus Inti',
    members: [
      { nama: 'Muh. Fajri Farid', jabatan: 'Ketua' },
      { nama: 'Khaerunnisa Nur M.', jabatan: 'Wakil Ketua' },
      { nama: 'Saida Muthia Khadijah', jabatan: 'Sekretaris' },
      { nama: 'Novi Yuliyanti', jabatan: 'Bendahara' },
      { nama: 'Nur Febriana Bakri', jabatan: 'Wakil Bendahara' },
    ],
  },
  {
    id: 'arsip-2025-uiux',
    title: 'Divisi UI/UX',
    members: [
      { nama: 'Putri Fajar Romadhon', jabatan: 'Koordinator UI/UX' },
      { nama: 'Evita Vinand Pasche .', jabatan: 'Anggota' },
      { nama: 'Marsha Carolince', jabatan: 'Anggota' },
      { nama: 'Angelica Osianto', jabatan: 'Anggota' },
      { nama: 'Devi Permata Sari Lam', jabatan: 'Anggota' },
      { nama: 'Rebel Leony Dy Agustia', jabatan: 'Anggota' },
      { nama: 'Andi Muhammad Abigail', jabatan: 'Anggota' },
    ],
  },
  {
    id: 'arsip-2025-website',
    title: 'Divisi Website',
    members: [
      { nama: 'Ramadhani', jabatan: 'Koordinator Website' },
      { nama: 'Andi Ghaniyatera', jabatan: 'Anggota' },
      { nama: 'Nayla Aprillandita', jabatan: 'Anggota' },
      { nama: 'Nur Febriana Bakri', jabatan: 'Anggota' },
      { nama: 'Saida Muthia Khadijah', jabatan: 'Anggota' },
      { nama: 'Admiral Zuhdi', jabatan: 'Anggota' },
      { nama: 'Muh. Fadhil Alrifa Saputra', jabatan: 'Anggota' },
      { nama: 'Muh. Fajri Farid', jabatan: 'Anggota' },
    ],
  },
  {
    id: 'arsip-2025-mobile',
    title: 'Divisi Mobile',
    members: [
      { nama: 'Irgyansyah Ahmad Fahrezy', jabatan: 'Koordinator Mobile' },
      { nama: 'Amrullah', jabatan: 'Anggota' },
      { nama: 'Achmad Zidan Al-Ashar', jabatan: 'Anggota' },
      { nama: 'Arya Gunavaro Goberto', jabatan: 'Anggota' },
    ],
  },
  {
    id: 'arsip-2025-game',
    title: 'Divisi Game',
    members: [
      { nama: 'Muh. Rahmatullah S.', jabatan: 'Koordinator Game' },
      { nama: 'Muhammad Zarrar A.F.', jabatan: 'Anggota' },
      { nama: 'Nurul Arisah Hidayatullah', jabatan: 'Anggota' },
      { nama: 'Zahrah Adyzah', jabatan: 'Anggota' },
      { nama: 'Syifa Fathiyah Safrudin', jabatan: 'Anggota' },
      { nama: 'Khaerunnisa Nur M.', jabatan: 'Anggota' },
    ],
  },
  {
    id: 'arsip-2025-iot',
    title: 'Divisi IoT',
    members: [
      { nama: 'Adnan Anan', jabatan: 'Koordinator IoT' },
      { nama: 'Fatrisio Juswan Karaya', jabatan: 'Anggota' },
      { nama: 'Muhammad Rizqullah A.', jabatan: 'Anggota' },
      { nama: 'Mutiah Arinil Fayza Nusar', jabatan: 'Anggota' },
    ],
  },
  {
    id: 'arsip-2025-humas',
    title: 'Divisi Humas',
    members: [
      { nama: 'Amanda Tarina Allo Bunga`', jabatan: 'Koordinator Humas' },
      { nama: 'Pyta Nur Chumairah', jabatan: 'Anggota' },
      { nama: 'Kaisya Anindya Callista P.', jabatan: 'Anggota' },
      { nama: 'Meilany Olyvia Rosari', jabatan: 'Anggota' },
      { nama: 'Muh. Gemilang Nugraha I.', jabatan: 'Anggota' },
      { nama: 'Nafis Asalavfaliq Aswad', jabatan: 'Anggota' },
      { nama: 'Muhammad Fadhil Hilmy', jabatan: 'Anggota' },
      { nama: 'Adrian', jabatan: 'Anggota' },
    ],
  },
  {
    id: 'arsip-2025-pubdok',
    title: 'Divisi Publikasi dan Dokumentasi',
    members: [
      { nama: 'Ikrar Gempur Tirani', jabatan: 'Koordinator Pubdok' },
      { nama: 'Muh. Al Haritsa', jabatan: 'Anggota' },
      { nama: 'Muhammad Irgi Abayl M.', jabatan: 'Anggota' },
      { nama: 'Balqanza Aryandi Datu H.', jabatan: 'Anggota' },
      { nama: "Atha'urrahman", jabatan: 'Anggota' },
      { nama: 'Nabila Salsabila Akbar S.', jabatan: 'Anggota' },
    ],
  },
  {
    id: 'arsip-2025-logistik',
    title: 'Divisi Logistik',
    members: [
      { nama: 'Muh. Ilham Yusal', jabatan: 'Koordinator Logis' },
      { nama: 'Eka Apriandi', jabatan: 'Anggota' },
      { nama: 'Muhammad Alif Anshar', jabatan: 'Anggota' },
      { nama: 'Muh. Waliyyu Fadhlan F.', jabatan: 'Anggota' },
      { nama: 'Moh. Bayu R.M.Bonde', jabatan: 'Anggota' },
    ],
  },
  {
    id: 'arsip-2025-kompetisi',
    title: 'Divisi Kompetisi',
    members: [
      { nama: 'Zulfahmi', jabatan: 'Koordinator Kompetisi' },
      { nama: 'Muh. Abil Al Arqam', jabatan: 'Anggota' },
      { nama: 'King Ahmad Ilyas', jabatan: 'Anggota' },
      { nama: 'Ahmad Fiqri Nawwaf', jabatan: 'Anggota' },
      { nama: 'Nurul Arisah Hidayatullah', jabatan: 'Anggota' },
    ],
  },
];
