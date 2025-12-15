import type { AxiosError, InternalAxiosRequestConfig, AxiosResponse } from 'axios';
import { axiosInstance } from './axios.config';

export const setupInterceptors = () => {
  axiosInstance.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      const token = localStorage.getItem('accessToken');
      
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      if (import.meta.env.DEV) {
        console.log('🚀 Request:', config.method?.toUpperCase(), config.url);
      }

      return config;
    },
    (error: AxiosError) => {
      console.error('❌ Request Error:', error);
      return Promise.reject(error);
    }
  );

  axiosInstance.interceptors.response.use(
    (response: AxiosResponse) => {
      if (import.meta.env.DEV) {
        console.log('✅ Response:', response.config.url, response.status);
      }
      return response;
    },
    (error: AxiosError) => {
      if (error.response) {
        const { status, data } = error.response;

        switch (status) {
          case 401:
            console.error('🔒 Unauthorized - Redirecting to login');
            localStorage.removeItem('accessToken');
            window.location.href = '/login';
            break;
          case 403:
            console.error('🚫 Forbidden - Insufficient permissions');
            break;
          case 404:
            console.error('🔍 Not Found');
            break;
          case 500:
            console.error('💥 Server Error');
            break;
          default:
            console.error(`❌ Error ${status}:`, data);
        }
      } else if (error.request) {
        console.error('📡 Network Error - No response received');
      } else {
        console.error('⚠️ Request Setup Error:', error.message);
      }

      return Promise.reject(error);
    }
  );
};
