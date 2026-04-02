import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../features/auth/model/authSlice'
import userReducer from './slices/userSlice'
import deliveryReducer from './slices/deliverySlice'
import productReducer from './slices/productSlice'
import orderReducer from './slices/orderSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    user: userReducer,
    delivery: deliveryReducer,
    product: productReducer,
    order: orderReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
