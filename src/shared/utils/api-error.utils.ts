import type { ApiError } from '../types/api.types';

/**
 * Type guard to check if an error is an ApiError
 * @param error - Unknown error object
 * @returns True if error matches ApiError structure
 */
export function isApiError(error: unknown): error is ApiError {
  return (
    typeof error === 'object' &&
    error !== null &&
    'error' in error &&
    typeof (error as ApiError).error === 'object' &&
    'code' in (error as ApiError).error &&
    'message' in (error as ApiError).error &&
    'status' in (error as ApiError).error
  );
}

/**
 * Extract error message from unknown error
 * @param error - Unknown error object
 * @returns Error message string
 */
export function getErrorMessage(error: unknown): string {
  if (isApiError(error)) {
    return error.error.message;
  }
  
  if (error instanceof Error) {
    return error.message;
  }
  
  if (typeof error === 'string') {
    return error;
  }
  
  return 'An unexpected error occurred';
}

/**
 * Extract error code from unknown error
 * @param error - Unknown error object
 * @returns Error code string or undefined
 */
export function getErrorCode(error: unknown): string | undefined {
  if (isApiError(error)) {
    return error.error.code;
  }
  return undefined;
}

/**
 * Extract error status from unknown error
 * @param error - Unknown error object
 * @returns HTTP status code or undefined
 */
export function getErrorStatus(error: unknown): number | undefined {
  if (isApiError(error)) {
    return error.error.status;
  }
  return undefined;
}

/**
 * Format error for display
 * @param error - Unknown error object
 * @returns Formatted error object
 */
export function formatError(error: unknown): {
  message: string;
  code?: string;
  status?: number;
  detail?: string;
} {
  if (isApiError(error)) {
    return {
      message: error.error.message,
      code: error.error.code,
      status: error.error.status,
      detail: error.error.detail,
    };
  }
  
  return {
    message: getErrorMessage(error),
  };
}
