import axios from 'axios'
import Cookies from 'js-cookie'

// Создаем экземпляр axios с базовым URL
const api = axios.create({
  baseURL: '/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
})

// Интерцептор для добавления токена к каждому запросу
api.interceptors.request.use(
  (config) => {
    const token = Cookies.get('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Интерцептор для обработки ошибок
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      Cookies.remove('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// API для аутентификации
export const authAPI = {
  login: async (credentials: { email: string; password: string }) => {
    const response = await api.post('/auth/login', credentials)
    return response.data
  },
  
  register: async (userData: {
    email: string
    password: string
    firstName?: string
    lastName?: string
    companyName?: string
    phone?: string
  }) => {
    const response = await api.post('/auth/register', userData)
    return response.data
  },
}

// API для доставки
export const deliveryAPI = {
  calculate: async (data: {
    weight: number
    length: number
    width: number
    height: number
    fromCity: string
    toCity: string
    priceWeight: number
    timeWeight: number
  }) => {
    const response = await api.post('/delivery/calculate', data)
    return response.data
  },
}

// API для пользователей
export const userAPI = {
  getProfile: async () => {
    const response = await api.get('/user/profile')
    return response.data
  },
  
  updateProfile: async (userData: Partial<{
    firstName: string
    lastName: string
    companyName: string
    phone: string
  }>) => {
    const response = await api.put('/user/profile', userData)
    return response.data
  },
  
  updatePreferences: async (preferences: {
    priceWeight: number
    timeWeight: number
    reliabilityWeight: number
    coverageWeight: number
  }) => {
    const response = await api.put('/user/preferences', preferences)
    return response.data
  },
  
  getStatistics: async () => {
    const response = await api.get('/statistics')
    return response.data
  },
}

// API для товаров
export const productAPI = {
  getAll: async () => {
    const response = await api.get('/products')
    return response.data
  },
  
  getById: async (id: string) => {
    const response = await api.get(`/products/${id}`)
    return response.data
  },
  
  create: async (productData: {
    name: string
    description?: string
    weight: number
    length: number
    width: number
    height: number
    price: number
    category?: string
  }) => {
    const response = await api.post('/products', productData)
    return response.data
  },
  
  update: async (id: string, productData: Partial<{
    name: string
    description: string
    weight: number
    length: number
    width: number
    height: number
    price: number
    category: string
  }>) => {
    const response = await api.put(`/products/${id}`, productData)
    return response.data
  },
  
  delete: async (id: string) => {
    const response = await api.delete(`/products/${id}`)
    return response.data
  },
}

// API для адресов
export const addressAPI = {
  getAll: async () => {
    const response = await api.get('/addresses')
    return response.data
  },
  
  create: async (addressData: {
    type: 'from' | 'to'
    city: string
    region?: string
    postalCode?: string
    addressLine?: string
    latitude?: number
    longitude?: number
  }) => {
    const response = await api.post('/addresses', addressData)
    return response.data
  },
  
  update: async (id: string, addressData: Partial<{
    type: 'from' | 'to'
    city: string
    region: string
    postalCode: string
    addressLine: string
    latitude: number
    longitude: number
  }>) => {
    const response = await api.put(`/addresses/${id}`, addressData)
    return response.data
  },
  
  delete: async (id: string) => {
    const response = await api.delete(`/addresses/${id}`)
    return response.data
  },
}

// API для заказов
export const orderAPI = {
  getAll: async () => {
    const response = await api.get('/orders')
    return response.data
  },
  
  getById: async (id: string) => {
    const response = await api.get(`/orders/${id}`)
    return response.data
  },
  
  create: async (orderData: {
    deliveryCalculationId: string
    totalCost: number
  }) => {
    const response = await api.post('/orders', orderData)
    return response.data
  },
  
  updateStatus: async (id: string, status: string) => {
    const response = await api.put(`/orders/${id}/status`, { status })
    return response.data
  },
}

export default api
