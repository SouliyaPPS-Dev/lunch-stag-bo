import type { AxiosError } from 'axios';
import type { ApiError } from '../types';

export function handleApiError(error: unknown): string {
  if (isAxiosError(error)) {
    const apiError = error.response?.data as ApiError | undefined;
    
    if (apiError?.error?.message) {
      return apiError.error.message;
    }
    
    if (error.response?.status) {
      return getErrorMessageByStatus(error.response.status);
    }
    
    if (error.message) {
      return error.message;
    }
  }
  
  if (error instanceof Error) {
    return error.message;
  }
  
  return 'An unexpected error occurred';
}

function isAxiosError(error: unknown): error is AxiosError {
  return (error as AxiosError).isAxiosError === true;
}

function getErrorMessageByStatus(status: number): string {
  switch (status) {
    case 400:
      return 'Bad request. Please check your input.';
    case 401:
      return 'Unauthorized. Please login again.';
    case 403:
      return 'Forbidden. You do not have permission to perform this action.';
    case 404:
      return 'Resource not found.';
    case 409:
      return 'Conflict. The resource already exists.';
    case 422:
      return 'Validation error. Please check your input.';
    case 500:
      return 'Internal server error. Please try again later.';
    case 503:
      return 'Service unavailable. Please try again later.';
    default:
      return `Request failed with status ${status}`;
  }
}

export function getErrorDetail(error: unknown): string | undefined {
  if (isAxiosError(error)) {
    const apiError = error.response?.data as ApiError | undefined;
    return apiError?.error?.detail;
  }
  return undefined;
}
