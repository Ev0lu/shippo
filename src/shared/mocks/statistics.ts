export interface ChartData {
  name: string;
  value: number;
  [key: string]: string | number;
}

export interface TimeSeriesData {
  date: string;
  orders: number;
  revenue: number;
  products: number;
}

export interface ServiceData {
  service: string;
  orders: number;
  revenue: number;
  percentage: number;
}

export const mockMonthlyData: TimeSeriesData[] = [
  { date: '2024-01', orders: 8, revenue: 45000, products: 12 },
  { date: '2024-02', orders: 12, revenue: 68000, products: 18 },
  { date: '2024-03', orders: 15, revenue: 89000, products: 22 },
  { date: '2024-04', orders: 18, revenue: 105000, products: 25 },
  { date: '2024-05', orders: 22, revenue: 125000, products: 30 },
  { date: '2024-06', orders: 25, revenue: 145000, products: 35 },
  { date: '2024-07', orders: 28, revenue: 165000, products: 38 },
  { date: '2024-08', orders: 30, revenue: 180000, products: 42 },
  { date: '2024-09', orders: 32, revenue: 195000, products: 45 },
  { date: '2024-10', orders: 35, revenue: 210000, products: 48 },
  { date: '2024-11', orders: 38, revenue: 225000, products: 50 },
  { date: '2024-12', orders: 40, revenue: 240000, products: 52 },
];

export const mockServiceData: ServiceData[] = [
  { service: 'Яндекс.Доставка', orders: 12, revenue: 85000, percentage: 35 },
  { service: 'СДЭК', orders: 8, revenue: 65000, percentage: 25 },
  { service: 'Boxberry', orders: 6, revenue: 45000, percentage: 18 },
  { service: 'Почта России', orders: 4, revenue: 30000, percentage: 12 },
  { service: 'Pony Express', orders: 3, revenue: 25000, percentage: 10 },
];

export const mockCategoryData: ChartData[] = [
  { name: 'Электроника', value: 45, color: '#1976d2' },
  { name: 'Аксессуары', value: 25, color: '#dc004e' },
  { name: 'Одежда', value: 15, color: '#ff9800' },
  { name: 'Обувь', value: 10, color: '#4caf50' },
  { name: 'Другое', value: 5, color: '#9c27b0' },
];

export const mockRevenueData: ChartData[] = [
  { name: 'Янв', revenue: 45000, orders: 8 },
  { name: 'Фев', revenue: 68000, orders: 12 },
  { name: 'Мар', revenue: 89000, orders: 15 },
  { name: 'Апр', revenue: 105000, orders: 18 },
  { name: 'Май', revenue: 125000, orders: 22 },
  { name: 'Июн', revenue: 145000, orders: 25 },
];

export const mockOrderStatusData: ChartData[] = [
  { name: 'Доставлено', value: 15, color: '#4caf50' },
  { name: 'В пути', value: 5, color: '#1976d2' },
  { name: 'Обрабатывается', value: 2, color: '#ff9800' },
  { name: 'Ожидает', value: 1, color: '#f44336' },
];

export const mockTopProducts: ChartData[] = [
  { name: 'iPhone 15 Pro', sales: 8, revenue: 719920 },
  { name: 'MacBook Air M2', sales: 6, revenue: 779940 },
  { name: 'AirPods Pro', sales: 12, revenue: 299880 },
  { name: 'iPad Air', sales: 4, revenue: 239960 },
  { name: 'Apple Watch', sales: 3, revenue: 119970 },
];
