import {api} from "@/shared/api";
import axios from "axios";
import type {ApiError, ApiResponse, AuthToken} from "@/shared/services/AuthService.ts";
import {useNotification} from "@/context/useNotification.ts";

export const useService = () => {
  const notify = useNotification();

  const userList = async () => {
    try {
      const {data} = await api.post<ApiResponse<AuthToken>>(
          `${api.defaults.baseURL}/user/list`
      );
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

  return {userList};
}