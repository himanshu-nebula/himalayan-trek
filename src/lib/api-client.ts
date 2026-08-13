import { useNotifications } from '@/components/ui/notifications';
import { env } from '@/config/env';
import { ErrorResponse } from '@/types/api/base';

type RequestOptions = {
  method?: string;
  headers?: Record<string, string>;
  body?: any;
  params?: Record<string, string | number | boolean | undefined | null>;
  cache?: RequestCache;
  next?: NextFetchRequestConfig;
};

function buildUrlWithParams(
  url: string,
  params?: RequestOptions['params'],
): string {
  if (!params) return url;
  const filteredParams = Object.fromEntries(
    Object.entries(params).filter(
      ([, value]) => value !== undefined && value !== null,
    ),
  );
  if (Object.keys(filteredParams).length === 0) return url;
  const queryString = new URLSearchParams(
    filteredParams as Record<string, string>,
  ).toString();
  return `${url}?${queryString}`;
}

async function fetchApi<T>(
  url: string,
  options: RequestOptions = {},
): Promise<T> {
  const {
    method = 'GET',
    headers = {},
    body,
    params,
    cache = 'no-store',
    next,
  } = options;

  // Dynamically determine API URL at runtime
  let apiBaseUrl: string;
  if (typeof window !== 'undefined') {
    // Client-side: use relative URL to work with any port
    apiBaseUrl = '/api';
  } else {
    // Server-side: use env.API_URL
    apiBaseUrl = env.API_URL;
  }

  const fullUrl = buildUrlWithParams(`${apiBaseUrl}${url}`, params);

  const response = await fetch(fullUrl, {
    method,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
    credentials: 'include',
    mode: 'cors',
    cache,
    next,
  });

  if (!response.ok) {
    let errorResponse: ErrorResponse;
    try {
      errorResponse = await response.json();
    } catch {
      errorResponse = {
        success: false,
        error: response.statusText || 'Request failed',
        timestamp: new Date().toISOString(),
      };
    }

    // Don't show notifications for validation errors
    const isValidationError = errorResponse.errorCode === 'VALIDATION_ERROR' || errorResponse.validationErrors;

    if (typeof window !== 'undefined' && !isValidationError) {
      useNotifications.getState().addNotification({
        type: 'error',
        title: 'Error',
        message: errorResponse.error || 'Request failed',
      });
    }

    const error = new Error(errorResponse.error || 'Request failed');
    (error as any).response = errorResponse;
    (error as any).validationErrors = errorResponse.validationErrors;
    (error as any).errorCode = errorResponse.errorCode;
    throw error;
  }

  return response.json();
}

export const api = {
  get<T>(url: string, options?: RequestOptions): Promise<T> {
    return fetchApi<T>(url, { ...options, method: 'GET' });
  },
  post<T>(url: string, body?: any, options?: RequestOptions): Promise<T> {
    return fetchApi<T>(url, { ...options, method: 'POST', body });
  },
  put<T>(url: string, body?: any, options?: RequestOptions): Promise<T> {
    return fetchApi<T>(url, { ...options, method: 'PUT', body });
  },
  patch<T>(url: string, body?: any, options?: RequestOptions): Promise<T> {
    return fetchApi<T>(url, { ...options, method: 'PATCH', body });
  },
  delete<T>(url: string, options?: RequestOptions): Promise<T> {
    return fetchApi<T>(url, { ...options, method: 'DELETE' });
  },
};
