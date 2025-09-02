// Environment Configuration
export const config = {
  // API Configuration
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
  API_TIMEOUT: parseInt(import.meta.env.VITE_API_TIMEOUT) || 10000,
  
  // Authentication
  AUTH_TOKEN_KEY: import.meta.env.VITE_AUTH_TOKEN_KEY || 'authToken',
  USER_DETAILS_KEY: import.meta.env.VITE_USER_DETAILS_KEY || 'userDetails',
  
  // Environment
  NODE_ENV: import.meta.env.VITE_NODE_ENV || 'development',
  IS_DEVELOPMENT: import.meta.env.VITE_NODE_ENV === 'development',
  IS_PRODUCTION: import.meta.env.VITE_NODE_ENV === 'production',
  
  // App Configuration
  APP_NAME: 'PixlFY',
  APP_VERSION: '1.0.0',
  
  // File Upload
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'],
  MAX_PORTFOLIO_IMAGES: 10,
  
  // Pagination
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 100,
};

// Helper functions
export const getAuthToken = () => {
  return localStorage.getItem(config.AUTH_TOKEN_KEY);
};

export const setAuthToken = (token) => {
  localStorage.setItem(config.AUTH_TOKEN_KEY, token);
};

export const removeAuthToken = () => {
  localStorage.removeItem(config.AUTH_TOKEN_KEY);
};

export const getUserDetails = () => {
  const details = localStorage.getItem(config.USER_DETAILS_KEY);
  return details ? JSON.parse(details) : null;
};

export const setUserDetails = (userDetails) => {
  localStorage.setItem(config.USER_DETAILS_KEY, JSON.stringify(userDetails));
};

export const removeUserDetails = () => {
  localStorage.removeItem(config.USER_DETAILS_KEY);
};

export const clearAuthData = () => {
  removeAuthToken();
  removeUserDetails();
};

// Error handling utilities
export const handleApiError = (error, customMessages = {}) => {
  if (error.response) {
    const { status, data } = error.response;
    
    // Custom error messages for specific endpoints
    if (customMessages[status]) {
      return customMessages[status];
    }
    
    // Default error messages based on status codes
    switch (status) {
      case 400:
        return data?.message || 'Invalid request. Please check your input.';
      case 401:
        return 'Unauthorized. Please log in again.';
      case 403:
        return 'Access forbidden. You don\'t have permission for this action.';
      case 404:
        return 'Service not found. Please try again later.';
      case 409:
        return data?.message || 'Conflict. This resource already exists.';
      case 422:
        return data?.message || 'Validation error. Please check your input.';
      case 429:
        return 'Too many requests. Please wait a moment and try again.';
      case 500:
        return 'Server error. Please try again later.';
      case 502:
        return 'Bad gateway. Please try again later.';
      case 503:
        return 'Service unavailable. Please try again later.';
      case 504:
        return 'Gateway timeout. Please try again later.';
      default:
        return data?.message || `Request failed with status ${status}`;
    }
  } else if (error.request) {
    // Network error
    return 'Network error. Please check your internet connection.';
  } else {
    // Other error
    return error.message || 'An unexpected error occurred.';
  }
};

// Retry configuration
export const retryConfig = {
  maxRetries: 3,
  baseDelay: 1000, // 1 second
  maxDelay: 10000, // 10 seconds
};

export default config;
