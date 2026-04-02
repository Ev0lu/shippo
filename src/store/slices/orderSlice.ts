import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import { orderAPI } from '../../services/api'

export interface Order {
  id: string
  status: string
  trackingNumber?: string
  totalCost: number
  createdAt: string
  updatedAt: string
}

interface OrderState {
  orders: Order[]
  currentOrder: Order | null
  loading: boolean
  error: string | null
}

const initialState: OrderState = {
  orders: [],
  currentOrder: null,
  loading: false,
  error: null,
}

export const fetchOrders = createAsyncThunk(
  'order/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const response = await orderAPI.getAll()
      return response
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Ошибка загрузки заказов')
    }
  }
)

export const createOrder = createAsyncThunk(
  'order/create',
  async (orderData: {
    deliveryCalculationId: string
    totalCost: number
  }, { rejectWithValue }) => {
    try {
      const response = await orderAPI.create(orderData)
      return response
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Ошибка создания заказа')
    }
  }
)

export const updateOrderStatus = createAsyncThunk(
  'order/updateStatus',
  async ({ id, status }: { id: string; status: string }, { rejectWithValue }) => {
    try {
      const response = await orderAPI.updateStatus(id, status)
      return response
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Ошибка обновления статуса')
    }
  }
)

const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    clearOrders: (state) => {
      state.orders = []
      state.currentOrder = null
      state.error = null
    },
    setCurrentOrder: (state, action: PayloadAction<Order | null>) => {
      state.currentOrder = action.payload
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Orders
      .addCase(fetchOrders.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false
        state.orders = action.payload
        state.error = null
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      // Create Order
      .addCase(createOrder.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.loading = false
        state.orders.push(action.payload)
        state.error = null
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      // Update Order Status
      .addCase(updateOrderStatus.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        state.loading = false
        const index = state.orders.findIndex(o => o.id === action.payload.id)
        if (index !== -1) {
          state.orders[index] = action.payload
        }
        state.error = null
      })
      .addCase(updateOrderStatus.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
  },
})

export const { clearOrders, setCurrentOrder, clearError } = orderSlice.actions
export default orderSlice.reducer
