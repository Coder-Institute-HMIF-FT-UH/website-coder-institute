import {
  profilPengurusEventKompetisi,
  profilPengurusGame,
  profilPengurusHumas,
  profilPengurusInti,
  profilPengurusIoT,
  profilPengurusMobile,
  profilPengurusPubdok,
  profilPengurusUIUX,
  profilPengurusWebsite,
} from '@/data/profil/profilPengurus';

interface PengurusDataItem {
  title: string;
  data: typeof profilPengurusInti;
  id: string;
  filterKey: string;
}

const PENGURUS_DATA: PengurusDataItem[] = [
  {
    title: 'Pengurus Inti',
    data: profilPengurusInti,
    id: 'inti',
    filterKey: 'Inti',
  },
  {
    title: 'Divisi UI/UX',
    data: profilPengurusUIUX,
    id: 'uiux',
    filterKey: 'UI/UX',
  },
  {
    title: 'Divisi Website',
    data: profilPengurusWebsite,
    id: 'website',
    filterKey: 'Website',
  },
  {
    title: 'Divisi Mobile',
    data: profilPengurusMobile,
    id: 'mobile',
    filterKey: 'Mobile',
  },
  {
    title: 'Divisi Game',
    data: profilPengurusGame,
    id: 'game',
    filterKey: 'Game',
  },
  {
    title: 'Divisi Internet of Things',
    data: profilPengurusIoT,
    id: 'iot',
    filterKey: 'IoT',
  },
  {
    title: 'Divisi Hubungan Masyarakat',
    data: profilPengurusHumas,
    id: 'humas',
    filterKey: 'Humas',
  },
  {
    title: 'Divisi Publikasi dan Dokumentasi',
    data: profilPengurusPubdok,
    id: 'pubdok',
    filterKey: 'Pubdok',
  },
  {
    title: 'Divisi Event dan Kompetisi',
    data: profilPengurusEventKompetisi,
    id: 'event-kompetisi',
    filterKey: 'Event & Kompetisi',
  },
];

const FILTER_ALL = 'Semua';

const getValidFilters = () => {
  return [FILTER_ALL, ...PENGURUS_DATA.map(d => d.filterKey)];
};

const filterList = [
  'Semua',
  'Inti',
  'UI/UX',
  'Website',
  'Mobile',
  'Game',
  'IoT',
  'Humas',
  'Pubdok',
  'Event & Kompetisi',
];

export {
  FILTER_ALL,
  filterList,
  getValidFilters,
  PENGURUS_DATA,
  type PengurusDataItem,
};
