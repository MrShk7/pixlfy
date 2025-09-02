import { useState, useCallback } from 'react';
import { handleApiError } from '../config/env';

export const useErrorHandler = () => {
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleError = useCallback((error, customMessages = {}) => {
    const errorMessage = handleApiError(error, customMessages);
    setError(errorMessage);
    
    // Auto-clear error after 5 seconds
    setTimeout(() => {
      setError(null);
    }, 5000);
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const executeWithErrorHandling = useCallback(async (asyncFunction, customMessages = {}) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const result = await asyncFunction();
      setIsLoading(false);
      return result;
    } catch (error) {
      handleError(error, customMessages);
      setIsLoading(false);
      throw error;
    }
  }, [handleError]);

  return {
    error,
    isLoading,
    handleError,
    clearError,
    executeWithErrorHandling,
  };
};
