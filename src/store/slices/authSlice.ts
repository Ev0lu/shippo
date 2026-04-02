import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import Cookies from 'js-cookie'
import { authAPI } from '../../services/api'

export interface User {
  id: string
  email: string
  firstName?: string
  lastName?: string
  companyName?: string
  phone?: string
  createdAt: string
  updatedAt: string
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  token: string | null
  loading: boolean
  error: string | null
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  token: Cookies.get('token') || null,
  loading: false,
  error: null,
}

export const login = createAsyncThunk(
  'auth/login',
  async (credentials: { email: string; password: string }, { rejectWithValue }) => {
    try {
      const response = await authAPI.login(credentials)
      Cookies.set('token', response.token, { expires: 7 })
      return response
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Ошибка входа')
    }
  }
)

export const register = createAsyncThunk(
  'auth/register',
  async (userData: {
    email: string
    password: string
    firstName?: string
    lastName?: string
    companyName?: string
    phone?: string
  }, { rejectWithValue }) => {
    try {
      const response = await authAPI.register(userData)
      Cookies.set('token', response.token, { expires: 7 })
      return response
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Ошибка регистрации')
    }
  }
)

export const logout = createAsyncThunk(
  'auth/logout',
  async () => {
    Cookies.remove('token')
    return null
  }
)

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
    setToken: (state, action: PayloadAction<string>) => {
      state.token = action.payload
      state.isAuthenticated = true
    },
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(login.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false
        state.isAuthenticated = true
        state.user = action.payload.user
        state.token = action.payload.token
        state.error = null
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      // Register
      .addCase(register.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(register.fulfilled, (state, action) => {
        state.loading = false
        state.isAuthenticated = true
        state.user = action.payload.user
        state.token = action.payload.token
        state.error = null
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      // Logout
      .addCase(logout.fulfilled, (state) => {
        state.user = null
        state.isAuthenticated = false
        state.token = null
        state.error = null
      })
  },
})

export const { clearError, setToken } = authSlice.actions
export default authSlice.reducer
