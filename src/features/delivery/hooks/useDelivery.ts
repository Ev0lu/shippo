import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/app/store';
import { 
  calculateDeliveryStart, 
  calculateDeliverySuccess, 
  calculateDeliveryFailure,
  setDeliveryRequest,
  clearDeliveryOptions 
} from '../model/deliverySlice';
import { deliveryService, DeliveryRequest } from '../api/deliveryService';

export const useDelivery = () => {
  const dispatch = useDispatch();
  const { options, request, isLoading, error } = useSelector(
    (state: RootState) => state.delivery
  );

  const calculateDelivery = useCallback(async (deliveryRequest: DeliveryRequest) => {
    try {
      dispatch(calculateDeliveryStart());
      dispatch(setDeliveryRequest(deliveryRequest));
      
      const result = await deliveryService.calculateDelivery(deliveryRequest);
      dispatch(calculateDeliverySuccess(result));
    } catch (err) {
      dispatch(calculateDeliveryFailure(err instanceof Error ? err.message : 'Ошибка расчета доставки'));
    }
  }, [dispatch]);

  const clearOptions = useCallback(() => {
    dispatch(clearDeliveryOptions());
  }, [dispatch]);

  return {
    options,
    request,
    isLoading,
    error,
    calculateDelivery,
    clearOptions,
  };
};
