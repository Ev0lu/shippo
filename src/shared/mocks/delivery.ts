export interface DeliveryOption {
  id: string;
  service: string;
  serviceLogo: string;
  cost: number;
  deliveryTime: string;
  reliability: number;
  coverage: number;
  score: number;
  features: string[];
}

export interface DeliveryRequest {
  weight: number;
  length: number;
  width: number;
  height: number;
  fromCity: string;
  toCity: string;
  priceWeight: number;
  timeWeight: number;
}

export const mockDeliveryOptions: DeliveryOption[] = [
  {
    id: '1',
    service: 'Яндекс.Доставка',
    serviceLogo: 'https://via.placeholder.com/60x60/ff0000/ffffff?text=Я',
    cost: 450,
    deliveryTime: '1-2 дня',
    reliability: 0.95,
    coverage: 0.98,
    score: 0.92,
    features: ['Быстрая доставка', 'Отслеживание в реальном времени', 'Страхование груза'],
  },
  {
    id: '2',
    service: 'СДЭК',
    serviceLogo: 'https://via.placeholder.com/60x60/1976d2/ffffff?text=С',
    cost: 650,
    deliveryTime: '2-3 дня',
    reliability: 0.88,
    coverage: 0.85,
    score: 0.84,
    features: ['Широкая сеть пунктов выдачи', 'Доставка до двери', 'Электронная подпись'],
  },
  {
    id: '3',
    service: 'Boxberry',
    serviceLogo: 'https://via.placeholder.com/60x60/ff9800/ffffff?text=B',
    cost: 300,
    deliveryTime: '1-3 дня',
    reliability: 0.82,
    coverage: 0.78,
    score: 0.79,
    features: ['Низкие цены', 'Пункты выдачи', 'Быстрая обработка'],
  },
  {
    id: '4',
    service: 'Почта России',
    serviceLogo: 'https://via.placeholder.com/60x60/4caf50/ffffff?text=П',
    cost: 200,
    deliveryTime: '5-7 дней',
    reliability: 0.75,
    coverage: 0.99,
    score: 0.72,
    features: ['Самая широкая сеть', 'Низкая стоимость', 'Доставка в любую точку'],
  },
  {
    id: '5',
    service: 'Pony Express',
    serviceLogo: 'https://via.placeholder.com/60x60/dc004e/ffffff?text=P',
    cost: 400,
    deliveryTime: '2-4 дня',
    reliability: 0.80,
    coverage: 0.70,
    score: 0.76,
    features: ['Экспресс доставка', 'Курьерская служба', 'Гибкие условия'],
  },
];

export const mockCities = [
  'Москва',
  'Санкт-Петербург',
  'Новосибирск',
  'Екатеринбург',
  'Казань',
  'Нижний Новгород',
  'Челябинск',
  'Самара',
  'Ростов-на-Дону',
  'Уфа',
  'Волгоград',
  'Пермь',
  'Воронеж',
  'Краснодар',
  'Саратов',
];

export const mockDeliveryRequest: DeliveryRequest = {
  weight: 0.5,
  length: 20,
  width: 15,
  height: 10,
  fromCity: 'Москва',
  toCity: 'Санкт-Петербург',
  priceWeight: 0.9,
  timeWeight: 0.7,
};
