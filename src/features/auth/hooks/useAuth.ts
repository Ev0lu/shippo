import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { RootState } from '@/store/store';
import { loginStart, loginSuccess, loginFailure, logout } from '../model/authSlice';
import { authService, LoginCredentials } from '../api/authService';

export const useAuth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isAuthenticated, loading, error } = useSelector(
    (state: RootState) => state.auth
  );

  const login = useCallback(async (credentials: LoginCredentials) => {
    try {
      dispatch(loginStart());
      const response = await authService.login(credentials);
      
      // Сохраняем токен в localStorage
      localStorage.setItem('auth_token', response.token);
      
      dispatch(loginSuccess(response.user));
      navigate('/dashboard');
    } catch (err) {
      dispatch(loginFailure(err instanceof Error ? err.message : 'Ошибка входа'));
    }
  }, [dispatch, navigate]);

  const logoutUser = useCallback(async () => {
    try {
      await authService.logout();
      localStorage.removeItem('auth_token');
      dispatch(logout());
      navigate('/');
    } catch (err) {
      console.error('Ошибка при выходе:', err);
      // Даже если API вызов не удался, очищаем локальное состояние
      localStorage.removeItem('auth_token');
      dispatch(logout());
      navigate('/');
    }
  }, [dispatch, navigate]);

  const checkAuth = useCallback(async () => {
    try {
      const user = await authService.checkAuth();
      if (user) {
        dispatch(loginSuccess(user));
      }
    } catch (err) {
      console.error('Ошибка проверки авторизации:', err);
      localStorage.removeItem('auth_token');
    }
  }, [dispatch]);

  return {
    user,
    isAuthenticated,
    loading,
    error,
    login,
    logout: logoutUser,
    checkAuth,
  };
};
