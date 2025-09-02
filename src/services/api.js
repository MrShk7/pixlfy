import axios from 'axios';

// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';
const API_TIMEOUT = import.meta.env.VITE_API_TIMEOUT || 10000;

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Log error for debugging
    console.error('API Error:', {
      url: error.config?.url,
      method: error.config?.method,
      status: error.response?.status,
      data: error.response?.data,
      message: error.message
    });

    if (error.response?.status === 401) {
      // Unauthorized - clear auth data and redirect to login
      localStorage.removeItem('authToken');
      localStorage.removeItem('userDetails');
      window.location.href = '/login';
    } else if (error.response?.status === 404) {
      // Handle 404 errors gracefully
      console.warn('API endpoint not found:', error.config?.url);
    } else if (error.response?.status >= 500) {
      // Server errors
      console.error('Server error:', error.response?.status);
    } else if (!error.response) {
      // Network errors
      console.error('Network error:', error.message);
    }

    return Promise.reject(error);
  }
);

// Retry mechanism for failed requests
const retryRequest = async (requestFn, maxRetries = 2) => {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await requestFn();
    } catch (error) {
      if (attempt === maxRetries) {
        throw error;
      }
      
      // Only retry on network errors or 5xx server errors
      if (!error.response || error.response.status >= 500) {
        console.warn(`API request failed, retrying... (${attempt}/${maxRetries})`);
        await new Promise(resolve => setTimeout(resolve, 1000 * attempt)); // Exponential backoff
        continue;
      }
      
      throw error;
    }
  }
};

// Auth API endpoints
export const authAPI = {
  // Send OTP (used for both login and registration)
  sendOTP: (email) => {
    return retryRequest(() => api.post('/Users/send-otp', { email }));
  },

  // Verify OTP (returns user info and indicates if new user)
  verifyOTP: (email, otp) => {
    return retryRequest(() => api.post('/Users/verify-otp', { email, otp }));
  },

  // Logout
  logout: () => {
    return retryRequest(() => api.post('/auth/logout'));
  },

  // Get current user profile
  getProfile: () => {
    return retryRequest(() => api.get('/auth/profile'));
  },

  // Update user profile
  updateProfile: (profileData) => {
    return retryRequest(() => api.put('/auth/profile', profileData));
  },

  // Update user (PUT method)
  updateUser: (userData) => {
    return retryRequest(() => api.put('/Users?id='+userData.id, userData));
  },

  // Refresh token
  refreshToken: () => {
    return retryRequest(() => api.post('/auth/refresh-token'));
  },
};

// User API endpoints
export const userAPI = {
  // Get user details
  getUserDetails: (userId) => {
    return api.get(`/users/${userId}`);
  },

  // Update user details
  updateUserDetails: (userId, userData) => {
    return api.put(`/users/${userId}`, userData);
  },

  // Upload profile image
  uploadProfileImage: (userId, imageFile) => {
    const formData = new FormData();
    formData.append('profileImage', imageFile);
    return api.post(`/users/${userId}/profile-image`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
};

// Services API endpoints
export const servicesAPI = {
  // Get all services
  getServices: () => {
    return api.get('/services');
  },

  // Get service by ID
  getService: (serviceId) => {
    return api.get(`/services/${serviceId}`);
  },

  // Create new service
  createService: (serviceData) => {
    return api.post('/services', serviceData);
  },

  // Update service
  updateService: (serviceId, serviceData) => {
    return api.put(`/services/${serviceId}`, serviceData);
  },

  // Delete service
  deleteService: (serviceId) => {
    return api.delete(`/services/${serviceId}`);
  },
};

// Bookings API endpoints
export const bookingsAPI = {
  // Get all bookings
  getBookings: () => {
    return api.get('/bookings');
  },

  // Get booking by ID
  getBooking: (bookingId) => {
    return api.get(`/bookings/${bookingId}`);
  },

  // Create new booking
  createBooking: (bookingData) => {
    return api.post('/bookings', bookingData);
  },

  // Update booking
  updateBooking: (bookingId, bookingData) => {
    return api.put(`/bookings/${bookingId}`, bookingData);
  },

  // Delete booking
  deleteBooking: (bookingId) => {
    return api.delete(`/bookings/${bookingId}`);
  },
};

// Customers API endpoints
export const customersAPI = {
  // Get all customers
  getCustomers: () => {
    return api.get('/customers');
  },

  // Get customer by ID
  getCustomer: (customerId) => {
    return api.get(`/customers/${customerId}`);
  },

  // Create new customer
  createCustomer: (customerData) => {
    return api.post('/customers', customerData);
  },

  // Update customer
  updateCustomer: (customerId, customerData) => {
    return api.put(`/customers/${customerId}`, customerData);
  },

  // Delete customer
  deleteCustomer: (customerId) => {
    return api.delete(`/customers/${customerId}`);
  },
};

// Portfolio API endpoints
export const portfolioAPI = {
  // Get portfolio images
  getPortfolio: () => {
    return api.get('/portfolio');
  },

  // Upload portfolio image
  uploadImage: (imageFile) => {
    const formData = new FormData();
    formData.append('image', imageFile);
    return api.post('/portfolio/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  // Delete portfolio image
  deleteImage: (imageId) => {
    return api.delete(`/portfolio/${imageId}`);
  },
};

// Assets API endpoints
export const assetsAPI = {
  // Upload multiple assets (images, files, etc.)
  uploadMultiple: (files) => {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append('files', file);
    });
    return retryRequest(() => api.post('/Assets/multiple', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }));
  },

  // Upload single asset
  uploadSingle: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return retryRequest(() => api.post('/Assets/', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }));
  },
};

export default api;
