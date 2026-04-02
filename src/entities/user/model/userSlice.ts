import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { mockUserProfile, mockUserPreferences, mockUserStatistics } from '@/shared/mocks/user';

interface UserState {
  profile: typeof mockUserProfile | null;
  preferences: typeof mockUserPreferences | null;
  statistics: typeof mockUserStatistics | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: UserState = {
  profile: null,
  preferences: null,
  statistics: null,
  isLoading: false,
  error: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    fetchUserProfileStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    fetchUserProfileSuccess: (state, action: PayloadAction<typeof mockUserProfile>) => {
      state.isLoading = false;
      state.profile = action.payload;
      state.error = null;
    },
    fetchUserProfileFailure: (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    fetchUserPreferencesStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    fetchUserPreferencesSuccess: (state, action: PayloadAction<typeof mockUserPreferences>) => {
      state.isLoading = false;
      state.preferences = action.payload;
      state.error = null;
    },
    fetchUserPreferencesFailure: (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    fetchUserStatisticsStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    fetchUserStatisticsSuccess: (state, action: PayloadAction<typeof mockUserStatistics>) => {
      state.isLoading = false;
      state.statistics = action.payload;
      state.error = null;
    },
    fetchUserStatisticsFailure: (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    updateUserProfile: (state, action: PayloadAction<Partial<typeof mockUserProfile>>) => {
      if (state.profile) {
        state.profile = { ...state.profile, ...action.payload };
      }
    },
    updateUserPreferences: (state, action: PayloadAction<Partial<typeof mockUserPreferences>>) => {
      if (state.preferences) {
        state.preferences = { ...state.preferences, ...action.payload };
      }
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  fetchUserProfileStart,
  fetchUserProfileSuccess,
  fetchUserProfileFailure,
  fetchUserPreferencesStart,
  fetchUserPreferencesSuccess,
  fetchUserPreferencesFailure,
  fetchUserStatisticsStart,
  fetchUserStatisticsSuccess,
  fetchUserStatisticsFailure,
  updateUserProfile,
  updateUserPreferences,
  clearError,
} = userSlice.actions;

export default userSlice.reducer;
