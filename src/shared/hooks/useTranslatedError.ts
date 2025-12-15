import { useTranslation } from 'react-i18next';
import { isApiError } from '../utils/api-error.utils';
import { translateErrorCode, translateHttpStatus } from '../utils/error-mapping.utils';
import type { ApiError } from '../types/api.types';

/**
 * Hook to get translated error messages
 * @returns Object with error translation utilities
 * 
 * @example
 * const { translateError, getTranslatedMessage } = useTranslatedError();
 * const message = translateError(error);
 */
export function useTranslatedError() {
  const { t } = useTranslation();

  /**
   * Translate an unknown error to a user-friendly message
   * @param error - Unknown error object
   * @returns Translated error message
   */
  const translateError = (error: unknown): string => {
    // Handle ApiError with code
    if (isApiError(error)) {
      const apiError = error as ApiError;
      
      // Try to translate by error code first
      if (apiError.error.code) {
        const translated = translateErrorCode(
          apiError.error.code,
          t,
          apiError.error.message
        );
        return translated;
      }
      
      // Fall back to HTTP status translation
      if (apiError.error.status) {
        return translateHttpStatus(
          apiError.error.status,
          t,
          apiError.error.message
        );
      }
      
      // Use the message from API as last resort
      return apiError.error.message || t('errors.general.unexpected');
    }
    
    // Handle standard Error objects
    if (error instanceof Error) {
      // Check for network errors
      if (error.message.toLowerCase().includes('network')) {
        return t('errors.general.network');
      }
      if (error.message.toLowerCase().includes('timeout')) {
        return t('errors.general.timeout');
      }
      return error.message;
    }
    
    // Handle string errors
    if (typeof error === 'string') {
      return error;
    }
    
    // Default fallback
    return t('errors.general.unexpected');
  };

  /**
   * Get translated message from ApiError
   * @param error - ApiError object
   * @returns Translated error message
   */
  const getTranslatedMessage = (error: ApiError): string => {
    if (error.error.code) {
      return translateErrorCode(error.error.code, t, error.error.message);
    }
    
    if (error.error.status) {
      return translateHttpStatus(error.error.status, t, error.error.message);
    }
    
    return error.error.message || t('errors.general.unexpected');
  };

  /**
   * Get translated message with detail
   * @param error - Unknown error object
   * @returns Object with message and optional detail
   */
  const getTranslatedErrorWithDetail = (error: unknown): {
    message: string;
    detail?: string;
  } => {
    const message = translateError(error);
    
    if (isApiError(error)) {
      return {
        message,
        detail: error.error.detail,
      };
    }
    
    return { message };
  };

  return {
    translateError,
    getTranslatedMessage,
    getTranslatedErrorWithDetail,
    t,
  };
}
