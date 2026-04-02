export interface Order {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  quantity: number;
  totalPrice: number;
  deliveryService: string;
  deliveryCost: number;
  deliveryTime: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  trackingNumber: string;
  createdAt: string;
  updatedAt: string;
}

export const mockOrders: Order[] = [
  {
    id: '1',
    productId: '1',
    productName: 'Смартфон iPhone 15 Pro',
    productImage: 'https://via.placeholder.com/100x100/1976d2/ffffff?text=iPhone',
    quantity: 1,
    totalPrice: 89990,
    deliveryService: 'Яндекс.Доставка',
    deliveryCost: 450,
    deliveryTime: '1-2 дня',
    status: 'delivered',
    trackingNumber: 'YD123456789',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-17T14:30:00Z',
  },
  {
    id: '2',
    productId: '2',
    productName: 'Ноутбук MacBook Air M2',
    productImage: 'https://via.placeholder.com/100x100/42a5f5/ffffff?text=MacBook',
    quantity: 1,
    totalPrice: 129990,
    deliveryService: 'СДЭК',
    deliveryCost: 650,
    deliveryTime: '2-3 дня',
    status: 'shipped',
    trackingNumber: 'CDEK987654321',
    createdAt: '2024-01-14T09:00:00Z',
    updatedAt: '2024-01-16T11:20:00Z',
  },
  {
    id: '3',
    productId: '3',
    productName: 'Наушники AirPods Pro',
    productImage: 'https://via.placeholder.com/100x100/dc004e/ffffff?text=AirPods',
    quantity: 2,
    totalPrice: 49980,
    deliveryService: 'Boxberry',
    deliveryCost: 300,
    deliveryTime: '1-3 дня',
    status: 'processing',
    trackingNumber: 'BB456789123',
    createdAt: '2024-01-13T15:30:00Z',
    updatedAt: '2024-01-15T10:15:00Z',
  },
  {
    id: '4',
    productId: '4',
    productName: 'Планшет iPad Air',
    productImage: 'https://via.placeholder.com/100x100/ff9800/ffffff?text=iPad',
    quantity: 1,
    totalPrice: 59990,
    deliveryService: 'Почта России',
    deliveryCost: 200,
    deliveryTime: '5-7 дней',
    status: 'pending',
    trackingNumber: 'PR789123456',
    createdAt: '2024-01-12T12:00:00Z',
    updatedAt: '2024-01-12T12:00:00Z',
  },
  {
    id: '5',
    productId: '5',
    productName: 'Умные часы Apple Watch',
    productImage: 'https://via.placeholder.com/100x100/4caf50/ffffff?text=Watch',
    quantity: 1,
    totalPrice: 39990,
    deliveryService: 'Pony Express',
    deliveryCost: 400,
    deliveryTime: '2-4 дня',
    status: 'cancelled',
    trackingNumber: 'PE321654987',
    createdAt: '2024-01-11T08:45:00Z',
    updatedAt: '2024-01-13T16:20:00Z',
  },
];

export const orderStatuses = [
  { value: 'pending', label: 'Ожидает обработки', color: 'warning' },
  { value: 'processing', label: 'В обработке', color: 'info' },
  { value: 'shipped', label: 'Отправлен', color: 'primary' },
  { value: 'delivered', label: 'Доставлен', color: 'success' },
  { value: 'cancelled', label: 'Отменен', color: 'error' },
];
