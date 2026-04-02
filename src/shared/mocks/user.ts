export interface UserPreferences {
  priceWeight: number;
  timeWeight: number;
  reliabilityWeight: number;
  coverageWeight: number;
}

export interface UserStatistics {
  totalProducts: number;
  totalOrders: number;
  totalSpent: number;
  averageOrderValue: number;
  favoriteService: string;
  monthlyGrowth: number;
}

export const mockUserPreferences: UserPreferences = {
  priceWeight: 0.9,
  timeWeight: 0.7,
  reliabilityWeight: 0.8,
  coverageWeight: 0.6,
};

export const mockUserStatistics: UserStatistics = {
  totalProducts: 47,
  totalOrders: 23,
  totalSpent: 156780,
  averageOrderValue: 6816,
  favoriteService: 'Яндекс.Доставка',
  monthlyGrowth: 12.5,
};

export const mockUserProfile = {
  id: '1',
  email: 'admin@delivery.ru',
  firstName: 'Администратор',
  lastName: 'Системы',
  companyName: 'Smart Delivery',
  phone: '+7 (999) 123-45-67',
  createdAt: '2024-01-15T10:00:00Z',
  updatedAt: '2024-01-15T10:00:00Z',
};
