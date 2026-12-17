import {api} from "./axios";
import {
  ACCESS_TOKEN_KEY,
  REFRESH_TOKEN_KEY,
} from "@/context/functions";
import {type ApiResponse, type AuthToken} from "@/shared/services/AuthService.ts";
import axios from "axios";

let isRefreshing = false;

let failedQueue: {
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
}[] = [];

const processQueue = (
    error: unknown,
    token: string | null = null
) => {
  failedQueue.forEach((promise) => {
    if (error) {
      promise.reject(error);
    } else {
      promise.resolve(token!);
    }
  });

  failedQueue = [];
};

api.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem(ACCESS_TOKEN_KEY);

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
);

api.interceptors.response.use(
    (response) => response,

    async (error) => {
      const originalRequest = error.config;

      if (
          error.response?.status !== 401 ||
          originalRequest._retry
      ) {
        return Promise.reject(error);
      }

      originalRequest._retry = true;

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({resolve, reject});
        }).then((token) => {
          originalRequest.headers.Authorization =
              `Bearer ${token}`;

          return api(originalRequest);
        });
      }

      isRefreshing = true;

      try {
        const refreshToken = localStorage.getItem(
            REFRESH_TOKEN_KEY
        );

        if (!refreshToken) {
          throw new Error("Refresh token not found");
        }

        const {data} = await axios.post<ApiResponse<AuthToken>>(
            `${api.defaults.baseURL}/auth/refresh`,
            {token: refreshToken}
        );
        if (!data.status) {
          throw new Error(data.message);
        }
        localStorage.setItem(ACCESS_TOKEN_KEY, data.response.accessToken);
        localStorage.setItem(REFRESH_TOKEN_KEY, data.response.refreshToken);

        processQueue(null, data.response.accessToken);

        originalRequest.headers.Authorization =
            `Bearer ${data.response.accessToken}`;

        return api(originalRequest);

      } catch (refreshError) {
        processQueue(refreshError, null);

        localStorage.removeItem(ACCESS_TOKEN_KEY);
        localStorage.removeItem(REFRESH_TOKEN_KEY);

        window.location.href = "/login";

        return Promise.reject(refreshError);

      } finally {
        isRefreshing = false;
      }
    }
);