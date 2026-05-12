import axios, { AxiosError, AxiosResponse } from 'axios';
import { getEnvString } from '../../utils/env';

const API_URL = getEnvString('REACT_APP_API_URL', 'http://localhost:3000/api');

export const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 5000,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => config);

apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default apiClient;
