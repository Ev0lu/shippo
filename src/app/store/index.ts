import { configureStore } from '@reduxjs/toolkit';
import { authSlice } from '@/features/auth';
import { userSlice } from '@/entities/user';
import { deliverySlice } from '@/features/delivery';
import { productSlice } from '@/entities/product';
import { orderSlice } from '@/entities/order';

export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    user: userSlice.reducer,
    delivery: deliverySlice.reducer,
    product: productSlice.reducer,
    order: orderSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
