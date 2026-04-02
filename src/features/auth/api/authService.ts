import { mockAuthUser, mockLoginCredentials } from '@/shared/mocks/auth';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: typeof mockAuthUser;
  token: string;
}

export const authService = {
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    // Имитируем задержку API
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Проверяем моковые данные
    if (credentials.email === mockLoginCredentials.email && 
        credentials.password === mockLoginCredentials.password) {
      return {
        user: mockAuthUser,
        token: mockAuthUser.token,
      };
    }
    
    throw new Error('Неверный email или пароль');
  },

  async logout(): Promise<void> {
    // Имитируем задержку API
    await new Promise(resolve => setTimeout(resolve, 500));
    // В реальном приложении здесь был бы вызов API для инвалидации токена
  },

  async checkAuth(): Promise<typeof mockAuthUser | null> {
    // Имитируем задержку API
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // Проверяем токен в localStorage
    const token = localStorage.getItem('auth_token');
    if (token === mockAuthUser.token) {
      return mockAuthUser;
    }
    
    return null;
  },
};
