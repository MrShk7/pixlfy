# PixlFY Setup Guide

## Dependencies Installation

First, install the required dependencies:

```bash
npm install @reduxjs/toolkit react-redux axios dotenv
```

Or using yarn:

```bash
yarn add @reduxjs/toolkit react-redux axios dotenv
```

## Environment Configuration

Create a `.env` file in the root directory with the following variables:

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:3000/api
VITE_API_TIMEOUT=10000

# Authentication
VITE_AUTH_TOKEN_KEY=authToken
VITE_USER_DETAILS_KEY=userDetails

# Development
VITE_NODE_ENV=development
```

## Redux Store Structure

The application now uses Redux Toolkit for state management with the following structure:

### Store Configuration
- **File**: `src/store/index.js`
- **Features**: Auth slice

### Auth Slice
- **File**: `src/store/slices/authSlice.js`
- **Features**:
  - User authentication state
  - Login/Register functionality
  - OTP verification
  - Token management
  - User profile management

### API Service
- **File**: `src/services/api.js`
- **Features**:
  - Axios configuration with interceptors
  - Authentication endpoints
  - User management endpoints
  - Services, bookings, customers, and portfolio APIs

### Custom Hooks
- **File**: `src/hooks/useAuth.js`
- **Features**:
  - Easy access to auth state and actions
  - Simplified authentication operations

## Usage Examples

### Using the Auth Hook in Components

```jsx
import { useAuth } from '../hooks/useAuth';

const MyComponent = () => {
  const { 
    user, 
    isAuthenticated, 
    isLoading, 
    error, 
    login, 
    logout 
  } = useAuth();

  const handleLogin = async () => {
    const result = await login({ email: 'user@example.com' });
    if (result.meta.requestStatus === 'fulfilled') {
      // Login successful
    }
  };

  return (
    <div>
      {isAuthenticated ? (
        <div>
          <p>Welcome, {user?.name}!</p>
          <button onClick={logout}>Logout</button>
        </div>
      ) : (
        <button onClick={handleLogin}>Login</button>
      )}
    </div>
  );
};
```

### API Service Usage

```jsx
import { authAPI, userAPI } from '../services/api';

// Login
const loginResponse = await authAPI.login({ email: 'user@example.com' });

// Send OTP
const otpResponse = await authAPI.sendOTP('user@example.com');

// Verify OTP
const verifyResponse = await authAPI.verifyOTP('user@example.com', '123456');

// Get user profile
const profileResponse = await userAPI.getUserDetails(userId);
```

## Features Implemented

1. **Redux Toolkit Integration**: Complete state management setup
2. **Authentication Slice**: Handles login, register, OTP verification
3. **API Service Layer**: Centralized API calls with axios
4. **Environment Configuration**: Configurable API endpoints
5. **Custom Auth Hook**: Simplified authentication operations
6. **Automatic Token Management**: Request/response interceptors
7. **Error Handling**: Centralized error management
8. **LocalStorage Integration**: Persistent authentication state

## Next Steps

1. Install the dependencies using npm or yarn
2. Create the `.env` file with your API configuration
3. Update your components to use the `useAuth` hook
4. Replace direct localStorage calls with Redux actions
5. Configure your backend API endpoints

## API Endpoints Expected

The application expects the following API endpoints:

### Authentication
- `POST /auth/login` - Login with email
- `POST /auth/register` - Register new user
- `POST /auth/send-otp` - Send OTP to email
- `POST /auth/verify-otp` - Verify OTP
- `POST /auth/logout` - Logout user
- `GET /auth/profile` - Get user profile
- `PUT /auth/profile` - Update user profile

### User Management
- `GET /users/:id` - Get user details
- `PUT /users/:id` - Update user details
- `POST /users/:id/profile-image` - Upload profile image

### Other Endpoints
- Services: `/services`
- Bookings: `/bookings`
- Customers: `/customers`
- Portfolio: `/portfolio`
