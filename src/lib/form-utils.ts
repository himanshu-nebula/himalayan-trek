/**
 * Utility functions for handling form errors with the new API response format
 */

import { ErrorResponse } from '@/types/api/base';

/**
 * Extract validation errors from API error response and convert to react-hook-form format
 */
export function getValidationErrors(error: any): Record<string, { message: string }> {
  const validationErrors: Record<string, { message: string }> = {};

  // Check if error has validation errors from our standardized API response
  if (error?.response?.validationErrors) {
    error.response.validationErrors.forEach((validationError: any) => {
      validationErrors[validationError.field] = {
        message: validationError.message,
      };
    });
  }

  return validationErrors;
}

/**
 * Check if an error has validation errors
 */
export function hasValidationErrors(error: any): boolean {
  return Boolean(error?.response?.validationErrors?.length > 0);
}

/**
 * Get the main error message from API response
 */
export function getErrorMessage(error: any): string {
  return error?.response?.error || error?.message || 'An error occurred';
}

/**
 * Get error code from API response
 */
export function getErrorCode(error: any): string | undefined {
  return error?.response?.errorCode;
}