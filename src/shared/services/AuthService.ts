import {ACCESS_TOKEN_KEY, REFRESH_TOKEN_KEY} from "@/context/functions.ts";
import {useNavigate} from "react-router";
import {useNotification} from "@/context/useNotification.ts";
import axios from "axios";
import {api} from "@/shared/api";

export type ApiSuccess<T> = {
  status: true;
  response: T;
};

export type ApiError = {
  status: false;
  message: string;
  error?: string;
};

export type ApiResponse<T> = ApiSuccess<T> | ApiError;

export type AuthToken = {
  accessToken: string;
  refreshToken: string;
}

export const useAuth = () => {
  const navigate = useNavigate();
  const notify = useNotification();

  const login = async (phone: string, password: string): Promise<ApiResponse<AuthToken>> => {
    try {
      const {data} = await api.post<ApiResponse<AuthToken>>(
          `${api.defaults.baseURL}/auth/login`,
          {phone, password}
      );
      if (data.status) setToken(data.response.accessToken, data.response.refreshToken);
      return data;
    } catch (error) {
      const message = axios.isAxiosError<ApiError>(error)
          ? error.response?.data?.message || error.message
          : error instanceof Error
              ? error.message
              : 'Unknown error';
      notify.error(message);
      return {
        status: false,
        message
      };
    }
  };

  const refresh = async (token: string): Promise<ApiResponse<AuthToken>> => {
    try {
      const {data} = await axios.post<ApiResponse<AuthToken>>(
          `${api.defaults.baseURL}/auth/refresh`,
          {token}
      );
      if (data.status) setToken(data.response.accessToken, data.response.refreshToken);
      return data;
    } catch (error) {
      const message = axios.isAxiosError<ApiError>(error)
          ? error.response?.data?.message || error.message
          : error instanceof Error
              ? error.message
              : 'Unknown error';
      notify.error(message);
      return {
        status: false,
        message
      };
    }
  }

  const setToken = (accessToken: string, refreshToken: string) => {
    localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
    localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
  };

  const logout = () => {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    navigate('/', {replace: true});
  };

  return {
    login,
    logout,
    refresh
  }
}