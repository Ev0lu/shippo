import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import { deliveryAPI } from '../../services/api'
import { DeliveryOption, DeliveryRequest } from '../../types/delivery'

interface DeliveryState {
  options: DeliveryOption[]
  loading: boolean
  error: string | null
  lastCalculation: DeliveryRequest | null
}

const initialState: DeliveryState = {
  options: [],
  loading: false,
  error: null,
  lastCalculation: null,
}

export const calculateDelivery = createAsyncThunk(
  'delivery/calculate',
  async (request: DeliveryRequest, { rejectWithValue }) => {
    try {
      const response = await deliveryAPI.calculate(request)
      return response
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Ошибка расчета доставки')
    }
  }
)

const deliverySlice = createSlice({
  name: 'delivery',
  initialState,
  reducers: {
    clearDeliveryOptions: (state) => {
      state.options = []
      state.error = null
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(calculateDelivery.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(calculateDelivery.fulfilled, (state, action) => {
        state.loading = false
        state.options = action.payload
        state.error = null
      })
      .addCase(calculateDelivery.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
  },
})

export const { clearDeliveryOptions, clearError } = deliverySlice.actions
export default deliverySlice.reducer
