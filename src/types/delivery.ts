export interface DeliveryOption {
  service: string
  serviceName: string
  cost: number
  deliveryTimeMin: number
  deliveryTimeMax: number
  score: number
  reliability: number
  coverage: number
}

export interface DeliveryRequest {
  weight: number
  length: number
  width: number
  height: number
  fromCity: string
  toCity: string
  priceWeight: number
  timeWeight: number
}

export interface DeliveryFormData {
  weight: number
  length: number
  width: number
  height: number
  fromCity: string
  toCity: string
  priceWeight: number
  timeWeight: number
}
