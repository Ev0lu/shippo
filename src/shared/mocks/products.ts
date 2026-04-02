export interface Product {
  id: string;
  name: string;
  description: string;
  weight: number;
  length: number;
  width: number;
  height: number;
  price: number;
  category: string;
  imageUrl: string;
  createdAt: string;
  updatedAt: string;
}

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Смартфон iPhone 15 Pro',
    description: 'Новейший смартфон Apple с титановым корпусом',
    weight: 0.187,
    length: 15.5,
    width: 7.6,
    height: 0.8,
    price: 89990,
    category: 'Электроника',
    imageUrl: 'https://via.placeholder.com/300x300/1976d2/ffffff?text=iPhone',
    createdAt: '2024-01-10T10:00:00Z',
    updatedAt: '2024-01-10T10:00:00Z',
  },
  {
    id: '2',
    name: 'Ноутбук MacBook Air M2',
    description: 'Легкий и мощный ноутбук для работы и учебы',
    weight: 1.24,
    length: 30.4,
    width: 21.5,
    height: 1.1,
    price: 129990,
    category: 'Электроника',
    imageUrl: 'https://via.placeholder.com/300x300/42a5f5/ffffff?text=MacBook',
    createdAt: '2024-01-08T10:00:00Z',
    updatedAt: '2024-01-08T10:00:00Z',
  },
  {
    id: '3',
    name: 'Наушники AirPods Pro',
    description: 'Беспроводные наушники с активным шумоподавлением',
    weight: 0.045,
    length: 3.0,
    width: 2.0,
    height: 1.5,
    price: 24990,
    category: 'Аксессуары',
    imageUrl: 'https://via.placeholder.com/300x300/dc004e/ffffff?text=AirPods',
    createdAt: '2024-01-05T10:00:00Z',
    updatedAt: '2024-01-05T10:00:00Z',
  },
  {
    id: '4',
    name: 'Планшет iPad Air',
    description: 'Универсальный планшет для работы и развлечений',
    weight: 0.458,
    length: 24.8,
    width: 17.8,
    height: 0.6,
    price: 59990,
    category: 'Электроника',
    imageUrl: 'https://via.placeholder.com/300x300/ff9800/ffffff?text=iPad',
    createdAt: '2024-01-03T10:00:00Z',
    updatedAt: '2024-01-03T10:00:00Z',
  },
  {
    id: '5',
    name: 'Умные часы Apple Watch',
    description: 'Современные часы с множеством функций',
    weight: 0.038,
    length: 4.1,
    width: 3.4,
    height: 1.0,
    price: 39990,
    category: 'Аксессуары',
    imageUrl: 'https://via.placeholder.com/300x300/4caf50/ffffff?text=Watch',
    createdAt: '2024-01-01T10:00:00Z',
    updatedAt: '2024-01-01T10:00:00Z',
  },
];

export const mockProductCategories = [
  'Электроника',
  'Аксессуары',
  'Одежда',
  'Обувь',
  'Книги',
  'Спорт',
  'Дом и сад',
  'Красота',
  'Авто',
  'Другое',
];
