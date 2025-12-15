import type { TFunction } from 'i18next';

/**
 * Error code to i18n key mapping
 * Maps API error codes to translation keys
 */
export const ERROR_CODE_MAP: Record<string, string> = {
  // Authentication errors
  'AUTH_001': 'errors.auth.unauthorized',
  'AUTH_002': 'errors.auth.invalidCredentials',
  'AUTH_003': 'errors.auth.tokenExpired',
  'AUTH_004': 'errors.auth.tokenInvalid',
  'AUTH_005': 'errors.auth.forbidden',
  'AUTH_006': 'errors.auth.accountLocked',
  'AUTH_007': 'errors.auth.accountDisabled',

  // Validation errors
  'VAL_001': 'errors.validation.invalidInput',
  'VAL_002': 'errors.validation.missingField',
  'VAL_003': 'errors.validation.invalidFormat',
  'VAL_004': 'errors.validation.duplicateEntry',

  // Resource errors
  'RES_001': 'errors.resource.notFound',
  'RES_002': 'errors.resource.alreadyExists',
  'RES_003': 'errors.resource.conflict',
  'RES_004': 'errors.resource.deleted',

  // User errors
  'USER_001': 'errors.user.notFound',
  'USER_002': 'errors.user.emailExists',
  'USER_003': 'errors.user.createFailed',
  'USER_004': 'errors.user.updateFailed',
  'USER_005': 'errors.user.deleteFailed',

  // Network errors
  'NET_001': 'errors.general.network',
  'NET_002': 'errors.general.timeout',
  'NET_003': 'errors.general.serverError',
};

/**
 * HTTP status code to i18n key mapping
 */
export const HTTP_STATUS_MAP: Record<number, string> = {
  400: 'errors.http.400',
  401: 'errors.http.401',
  403: 'errors.http.403',
  404: 'errors.http.404',
  409: 'errors.http.409',
  422: 'errors.http.422',
  429: 'errors.http.429',
  500: 'errors.http.500',
  502: 'errors.http.502',
  503: 'errors.http.503',
  504: 'errors.http.504',
};

/**
 * Get i18n key for error code
 * @param code - Error code from API
 * @returns i18n translation key
 */
export function getErrorKeyByCode(code: string): string {
  return ERROR_CODE_MAP[code] || 'errors.general.unexpected';
}

/**
 * Get i18n key for HTTP status
 * @param status - HTTP status code
 * @returns i18n translation key
 */
export function getErrorKeyByStatus(status: number): string {
  return HTTP_STATUS_MAP[status] || 'errors.general.unexpected';
}

/**
 * Translate error code to message
 * @param code - Error code from API
 * @param t - i18next translation function
 * @param fallback - Optional fallback message
 * @returns Translated error message
 */
export function translateErrorCode(
  code: string,
  t: TFunction,
  fallback?: string
): string {
  const key = getErrorKeyByCode(code);
  const translated = t(key);
  
  // If translation key is returned as-is, use fallback or default
  if (translated === key) {
    return fallback || t('errors.general.unexpected');
  }
  
  return translated;
}

/**
 * Translate HTTP status to message
 * @param status - HTTP status code
 * @param t - i18next translation function
 * @param fallback - Optional fallback message
 * @returns Translated error message
 */
export function translateHttpStatus(
  status: number,
  t: TFunction,
  fallback?: string
): string {
  const key = getErrorKeyByStatus(status);
  const translated = t(key);
  
  // If translation key is returned as-is, use fallback or default
  if (translated === key) {
    return fallback || t('errors.general.unexpected');
  }
  
  return translated;
}
