import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { mockDeliveryOptions, DeliveryOption, DeliveryRequest } from '@/shared/mocks/delivery';

interface DeliveryState {
  options: DeliveryOption[];
  request: DeliveryRequest | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: DeliveryState = {
  options: [],
  request: null,
  isLoading: false,
  error: null,
};

const deliverySlice = createSlice({
  name: 'delivery',
  initialState,
  reducers: {
    calculateDeliveryStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    calculateDeliverySuccess: (state, action: PayloadAction<DeliveryOption[]>) => {
      state.isLoading = false;
      state.options = action.payload;
      state.error = null;
    },
    calculateDeliveryFailure: (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    setDeliveryRequest: (state, action: PayloadAction<DeliveryRequest>) => {
      state.request = action.payload;
    },
    clearDeliveryOptions: (state) => {
      state.options = [];
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  calculateDeliveryStart,
  calculateDeliverySuccess,
  calculateDeliveryFailure,
  setDeliveryRequest,
  clearDeliveryOptions,
  clearError,
} = deliverySlice.actions;

export default deliverySlice.reducer;
