import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import { productAPI } from '../../services/api'

export interface Product {
  id: string
  name: string
  description?: string
  weight: number
  length: number
  width: number
  height: number
  price: number
  category?: string
  createdAt: string
  updatedAt: string
}

interface ProductState {
  products: Product[]
  currentProduct: Product | null
  loading: boolean
  error: string | null
}

const initialState: ProductState = {
  products: [],
  currentProduct: null,
  loading: false,
  error: null,
}

export const fetchProducts = createAsyncThunk(
  'product/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const response = await productAPI.getAll()
      return response
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Ошибка загрузки товаров')
    }
  }
)

export const createProduct = createAsyncThunk(
  'product/create',
  async (productData: {
    name: string
    description?: string
    weight: number
    length: number
    width: number
    height: number
    price: number
    category?: string
  }, { rejectWithValue }) => {
    try {
      const response = await productAPI.create(productData)
      return response
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Ошибка создания товара')
    }
  }
)

export const updateProduct = createAsyncThunk(
  'product/update',
  async ({ id, productData }: {
    id: string
    productData: Partial<Product>
  }, { rejectWithValue }) => {
    try {
      const response = await productAPI.update(id, productData)
      return response
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Ошибка обновления товара')
    }
  }
)

export const deleteProduct = createAsyncThunk(
  'product/delete',
  async (id: string, { rejectWithValue }) => {
    try {
      await productAPI.delete(id)
      return id
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Ошибка удаления товара')
    }
  }
)

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    clearProducts: (state) => {
      state.products = []
      state.currentProduct = null
      state.error = null
    },
    setCurrentProduct: (state, action: PayloadAction<Product | null>) => {
      state.currentProduct = action.payload
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Products
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false
        state.products = action.payload
        state.error = null
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      // Create Product
      .addCase(createProduct.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.loading = false
        state.products.push(action.payload)
        state.error = null
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      // Update Product
      .addCase(updateProduct.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.loading = false
        const index = state.products.findIndex(p => p.id === action.payload.id)
        if (index !== -1) {
          state.products[index] = action.payload
        }
        state.error = null
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      // Delete Product
      .addCase(deleteProduct.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.loading = false
        state.products = state.products.filter(p => p.id !== action.payload)
        state.error = null
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
  },
})

export const { clearProducts, setCurrentProduct, clearError } = productSlice.actions
export default productSlice.reducer
