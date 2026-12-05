export interface PrestasiItem {
  id: number;
  title: string;
  participants: string;
  image: string;
}

export const prestasiTerbaruData: PrestasiItem[] = [
  {
    id: 1,
    title:
      'Lolos Seleksi Kewirausahaan Mahasiswa Indonesia (KMI) Expo XVII 2026 — Tim SeCar',
    participants:
      'Tri Darul Nurul Pratiwi, Muh. Riqbal, Amirah Dinah Awlyani, dan Andi Rosiqah Salsabila',
    image: '/beranda/prestasi/kmi-expo-xvii-2026.webp',
  },
  {
    id: 2,
    title:
      'Lolos Seleksi Pekan Ilmiah Mahasiswa Nasional (PIMNAS) 39 Tahun 2026 — Tim Oscar PKM-KC',
    participants: 'Rifaldi',
    image: '/beranda/prestasi/pimnas-39-2026.webp',
  },
  {
    id: 3,
    title: 'Finalist & Best Case Study Team Compfest 18 Academy',
    participants: 'Azizah Syahruniatul Mubaraq',
    image: '/beranda/prestasi/compfest18-academy-2026.webp',
  },
  {
    id: 4,
    title: 'Finalist MAPID WebGis Competition 2026 — Tim Cerobong Asap',
    participants: 'Gracia Aurelya dan M. Wildan Humaidi S. Budi',
    image: '/beranda/prestasi/mapid-webgis-2026.webp',
  },
];
