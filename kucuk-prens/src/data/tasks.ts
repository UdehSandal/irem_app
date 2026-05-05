export interface Task {
  id: string;
  label: string;
  description: string;
}

export const TASKS: Task[] = [
  {
    id: 'memoryCabinVisited',
    label: 'Zaman Çizelgesine gir',
    description: 'Zaman Çizelgesini ziyaret et',
  },
  {
    id: 'analogCabinVisited',
    label: 'Analog Kulübeye gir',
    description: 'Analog Kulübeyi ziyaret et',
  },
  {
    id: 'flowersQuestDone',
    label: 'Çiçek topla',
    description: '4 çiçek topla',
  },
  {
    id: 'heartRecovered',
    label: 'Kalbini geri al',
    description: 'Sandığı aç ve kalbini geri al',
  },
];
