import { useEffect } from 'react';
import { UseFormSetError, FieldValues, Path } from 'react-hook-form';
import { getValidationErrors, hasValidationErrors } from './form-utils';

/**
 * Custom hook to handle API validation errors in forms
 * This follows React hooks rules and can be used at component level
 */
export function useFormErrors<T extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<T>
) {
  useEffect(() => {
    if (error && hasValidationErrors(error)) {
      const validationErrors = getValidationErrors(error);
      Object.entries(validationErrors).forEach(([field, errorInfo]) => {
        setError(field as Path<T>, errorInfo);
      });
    }
  }, [error, setError]);
}