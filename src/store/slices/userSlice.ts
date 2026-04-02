import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import { userAPI } from '../../services/api'

export interface UserPreferences {
  priceWeight: number
  timeWeight: number
  reliabilityWeight: number
  coverageWeight: number
}

export interface UserStatistics {
  totalOrders: number
  totalSpent: number
  totalProducts: number
  favoriteService: string
  lastOrderDate?: string
}

interface UserState {
  preferences: UserPreferences | null
  statistics: UserStatistics | null
  loading: boolean
  error: string | null
}

const initialState: UserState = {
  preferences: null,
  statistics: null,
  loading: false,
  error: null,
}

export const fetchUserProfile = createAsyncThunk(
  'user/fetchProfile',
  async (_, { rejectWithValue }) => {
    try {
      const response = await userAPI.getProfile()
      return response
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Ошибка загрузки профиля')
    }
  }
)

export const updateUserProfile = createAsyncThunk(
  'user/updateProfile',
  async (userData: Partial<{
    firstName: string
    lastName: string
    companyName: string
    phone: string
  }>, { rejectWithValue }) => {
    try {
      const response = await userAPI.updateProfile(userData)
      return response
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Ошибка обновления профиля')
    }
  }
)

export const updateUserPreferences = createAsyncThunk(
  'user/updatePreferences',
  async (preferences: UserPreferences, { rejectWithValue }) => {
    try {
      const response = await userAPI.updatePreferences(preferences)
      return response
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Ошибка обновления настроек')
    }
  }
)

export const fetchUserStatistics = createAsyncThunk(
  'user/fetchStatistics',
  async (_, { rejectWithValue }) => {
    try {
      const response = await userAPI.getStatistics()
      return response
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Ошибка загрузки статистики')
    }
  }
)

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    clearUser: (state) => {
      state.preferences = null
      state.statistics = null
      state.error = null
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Profile
      .addCase(fetchUserProfile.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.loading = false
        state.preferences = action.payload.preferences
        state.error = null
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      // Update Profile
      .addCase(updateUserProfile.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        state.loading = false
        state.preferences = action.payload.preferences
        state.error = null
      })
      .addCase(updateUserProfile.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      // Update Preferences
      .addCase(updateUserPreferences.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updateUserPreferences.fulfilled, (state, action) => {
        state.loading = false
        state.preferences = action.payload
        state.error = null
      })
      .addCase(updateUserPreferences.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      // Fetch Statistics
      .addCase(fetchUserStatistics.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchUserStatistics.fulfilled, (state, action) => {
        state.loading = false
        state.statistics = action.payload
        state.error = null
      })
      .addCase(fetchUserStatistics.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
  },
})

export const { clearUser, clearError } = userSlice.actions
export default userSlice.reducer
