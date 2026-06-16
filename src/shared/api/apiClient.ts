import axios, { type AxiosInstance, type AxiosRequestConfig } from 'axios';

import { getStoredToken } from '../auth/tokenStorage';

import type { AxiosError } from 'axios';

type ApiErrorShape = {
  message?: string;
};

export class ApiError extends Error {
  status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

const baseURL =
  import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:4000/api';

export const isMockApi = import.meta.env.VITE_USE_MOCK_API === 'true';

const axiosClient: AxiosInstance = axios.create({
  baseURL,
  timeout: 12000,
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosClient.interceptors.request.use(async (config) => {
  const token = await getStoredToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

axiosClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiErrorShape>) => {
    const message =
      error.response?.data?.message ?? error.message ?? 'Something went wrong';
    throw new ApiError(message, error.response?.status);
  },
);

export async function apiRequest<TResponse, TBody = unknown>(
  config: AxiosRequestConfig<TBody>,
): Promise<TResponse> {
  const response = await axiosClient.request<TResponse>(config);

  return response.data;
}

export async function mockDelay<T>(payload: T, ms = 180): Promise<T> {
  await new Promise((resolve) => window.setTimeout(resolve, ms));

  return payload;
}

export async function refreshTokenPlaceholder(): Promise<string | null> {
  return null;
}
