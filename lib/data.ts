export interface Product {
  id: string;
  name: string;
  sku: string;
  oem: string;
  price: number;
  category: string;
  image: string;
  description: string;
  compatibility: string[];
  delivery: string;
  payment: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'ТОРМОЗНОЙ ДИСК BREMBO SERIE ORO',
    sku: 'BREMBO 68B407D7',
    oem: '59221-33E10',
    price: 9000,
    category: 'Тормозная система',
    image: 'https://picsum.photos/seed/motobrake/600/600',
    description: 'Высокопроизводительный тормозной диск Brembo для спортивных мотоциклов. Улучшенное тормозное усилие и снижение перегрева.',
    compatibility: ['Suzuki GSX-R 1000', 'Suzuki GSX-R 750', 'Suzuki GSX-R 600'],
    delivery: '1-3 дня',
    payment: 'Карта, Наличными при получении'
  },
  {
    id: '2',
    name: 'ДВИГАТЕЛЬ HONDA CBR600RR (2007) Б/У',
    sku: 'ENG-PC40-USED',
    oem: 'PC40E',
    price: 84800,
    category: 'Детали двигателя',
    image: 'https://picsum.photos/seed/motoengine/600/600',
    description: 'Оригинальный контрактный двигатель Honda CBR600RR. Протестирован и в отличном рабочем состоянии. Гарантия 30 дней.',
    compatibility: ['Honda CBR600RR (2007–2012)'],
    delivery: '1-3 дня по всей РФ',
    payment: 'Карта, Наличными, Банковский перевод'
  },
  {
    id: '3',
    name: 'ВЫХЛОПНАЯ СИСТЕМА AKRAPOVIC SLIP-ON',
    sku: 'AKR-1136050',
    oem: 'S-Y10SO18-HAPLT',
    price: 37400,
    category: 'Выхлопная система',
    image: 'https://picsum.photos/seed/motoexhaust/600/600',
    description: 'Премиальная выхлопная система Slip-On Line (Titanium) для Yamaha. Значительное снижение веса и глубокий гоночный звук.',
    compatibility: ['Yamaha YZF-R1 (2015-2023)'],
    delivery: '2-4 дня',
    payment: 'Только картой'
  },
  {
    id: '4',
    name: 'КОЛЕНВАЛ YAMAHA YZ450F HOT RODS',
    sku: 'ORIGINAL 4001STD',
    oem: '5D3-11400-00',
    price: 24510,
    category: 'Детали двигателя',
    image: 'https://picsum.photos/seed/motocrank/600/600',
    description: 'Коленвал в сборе Hot Rods серии усиленных для кроссовых мотоциклов. Максимальная прочность и надежность.',
    compatibility: ['Yamaha YZ450F (2006-2009)'],
    delivery: '1-3 дня',
    payment: 'Карта, Банковский перевод'
  },
  {
    id: '5',
    name: 'ЗАДНИЙ АМОРТИЗАТОР OHLINS TTX GP',
    sku: 'OHL-YA468',
    oem: 'YA468',
    price: 85240,
    category: 'Подвеска',
    image: 'https://picsum.photos/seed/motoshock/600/600',
    description: 'Топовый гоночный амортизатор Öhlins TTX GP. Максимальный контроль на треке, широкий диапазон настроек сжатия и отбоя.',
    compatibility: ['Yamaha R1', 'Yamaha R1M'],
    delivery: '1-2 дня',
    payment: 'Карта, Наличными при получении'
  },
  {
    id: '6',
    name: 'ГЕНЕРАТОР (СТАТОР) ELECTROSPORT',
    sku: 'ESO-ESG140',
    oem: '31120-MFJ-D01',
    price: 14265,
    category: 'Электрика и зажигание',
    image: 'https://picsum.photos/seed/motostator/600/600',
    description: 'Высококачественный аналоговый статор γενεραтора ElectroSport. Прямая замена оригинальной детали, увеличенная надежность обмотки.',
    compatibility: ['Honda CBR600RR (2007-2012)'],
    delivery: '1-3 дня',
    payment: 'Карта, Наличными при получении'
  }
];
