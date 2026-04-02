import { mockDeliveryOptions, DeliveryOption, DeliveryRequest } from '@/shared/mocks/delivery';

export const deliveryService = {
  async calculateDelivery(request: DeliveryRequest): Promise<DeliveryOption[]> {
    // Имитируем задержку API
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Копируем моковые данные
    const options = [...mockDeliveryOptions];

    const parseDeliveryTime = (timeStr: string): number => {
        // Парсим строку времени в числовое значение (0-1)
        const match = timeStr.match(/(\d+)/);
        if (match) {
          const days = parseInt(match[1]);
          return Math.min(days / 10, 1); // Нормализуем к 0-1
        }
        return 0.5;
      }
    
    // Применяем веса для расчета score
    options.forEach(option => {
      const priceScore = (1 - option.cost / 1000) * request.priceWeight;
      const timeScore = (1 - parseDeliveryTime(option.deliveryTime)) * request.timeWeight;
      const reliabilityScore = option.reliability * 0.8;
      const coverageScore = option.coverage * 0.6;
      
      option.score = (priceScore + timeScore + reliabilityScore + coverageScore) / 4;
    });
    
    // Сортируем по score
    options.sort((a, b) => b.score - a.score);
    
    return options;
  },

};
