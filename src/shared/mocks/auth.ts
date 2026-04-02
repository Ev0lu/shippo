export interface AuthUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  companyName: string;
  phone: string;
  token: string;
}

export const mockAuthUser: AuthUser = {
  id: '1',
  email: 'admin@delivery.ru',
  firstName: 'Администратор',
  lastName: 'Системы',
  companyName: 'Smart Delivery',
  phone: '+7 (999) 123-45-67',
  token: 'mock-jwt-token-admin-12345',
};

export const mockLoginCredentials = {
  email: 'admin',
  password: 'password',
};

export const mockRegisterData = {
  email: 'test@example.com',
  password: 'password123',
  firstName: 'Тест',
  lastName: 'Пользователь',
  companyName: 'Тестовая компания',
  phone: '+7 (999) 999-99-99',
};
