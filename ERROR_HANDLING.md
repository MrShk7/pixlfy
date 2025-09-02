# Error Handling Guide

## Overview

This document outlines the comprehensive error handling system implemented in the PixlFY application to handle API errors, network issues, and user-facing error messages.

## Error Handling Architecture

### 1. API Service Layer (`src/services/api.js`)

#### Response Interceptor
- **Automatic Error Logging**: All API errors are logged with detailed information
- **Status Code Handling**: Specific handling for different HTTP status codes
- **401 Unauthorized**: Automatic logout and redirect to login
- **404 Not Found**: Graceful handling with warning logs
- **5xx Server Errors**: Detailed error logging

#### Retry Mechanism
- **Automatic Retries**: Failed requests are retried up to 2 times
- **Exponential Backoff**: Increasing delay between retries
- **Smart Retry Logic**: Only retries on network errors or 5xx server errors
- **Configurable**: Retry count and delays can be adjusted

### 2. Redux Auth Slice (`src/store/slices/authSlice.js`)

#### Error Message Extraction
- **Centralized Error Handling**: All auth operations use `handleApiError` utility
- **User-Friendly Messages**: Converts technical errors to user-readable messages
- **Status Code Mapping**: Specific messages for different HTTP status codes
- **Network Error Handling**: Clear messages for connectivity issues

#### Error States
- **Loading States**: Proper loading indicators during API calls
- **Error States**: Error messages stored in Redux state
- **Auto-Clear**: Errors are cleared when starting new operations

### 3. Error Handling Utilities (`src/config/env.js`)

#### `handleApiError` Function
```javascript
const errorMessage = handleApiError(error, customMessages);
```

**Supported Error Types:**
- **400 Bad Request**: "Invalid request. Please check your input."
- **401 Unauthorized**: "Unauthorized. Please log in again."
- **403 Forbidden**: "Access forbidden. You don't have permission for this action."
- **404 Not Found**: "Service not found. Please try again later."
- **409 Conflict**: "Conflict. This resource already exists."
- **422 Validation Error**: "Validation error. Please check your input."
- **429 Too Many Requests**: "Too many requests. Please wait a moment and try again."
- **500 Server Error**: "Server error. Please try again later."
- **502 Bad Gateway**: "Bad gateway. Please try again later."
- **503 Service Unavailable**: "Service unavailable. Please try again later."
- **504 Gateway Timeout**: "Gateway timeout. Please try again later."
- **Network Errors**: "Network error. Please check your internet connection."

#### Custom Error Messages
```javascript
const customMessages = {
  404: 'Custom 404 message',
  500: 'Custom server error message'
};
```

### 4. Error Display Component (`src/components/common/ErrorDisplay.jsx`)

#### Features
- **Consistent Styling**: Uniform error display across the application
- **Multiple Types**: Support for error, warning, info, and success messages
- **Auto-Dismiss**: Optional close button for user control
- **Visual Icons**: Emoji icons for different message types
- **Responsive Design**: Works on all screen sizes

#### Usage
```jsx
<ErrorDisplay 
  error={errorMessage} 
  onClose={handleClose}
  type="error" // or "warning", "info", "success"
/>
```

### 5. Custom Error Hook (`src/hooks/useErrorHandler.js`)

#### Features
- **Centralized Error State**: Local error and loading state management
- **Auto-Clear**: Errors automatically clear after 5 seconds
- **Custom Messages**: Support for endpoint-specific error messages
- **Async Wrapper**: `executeWithErrorHandling` for wrapping async operations

#### Usage
```jsx
const { error, isLoading, handleError, clearError, executeWithErrorHandling } = useErrorHandler();

// Manual error handling
try {
  await someApiCall();
} catch (error) {
  handleError(error, { 404: 'Custom 404 message' });
}

// Automatic error handling
const result = await executeWithErrorHandling(
  () => someApiCall(),
  { 404: 'Custom 404 message' }
);
```

## Error Handling Flow

### 1. API Request Flow
```
User Action → API Call → Response Interceptor → Error Handler → Redux State → UI Display
```

### 2. Error Recovery Flow
```
Error Occurs → Retry Mechanism → Fallback Handling → User Notification → Recovery Action
```

## Best Practices

### 1. Error Message Guidelines
- **User-Friendly**: Avoid technical jargon
- **Actionable**: Provide clear next steps when possible
- **Consistent**: Use consistent terminology across the app
- **Brief**: Keep messages concise but informative

### 2. Error Handling Patterns
- **Graceful Degradation**: App continues to work even with API failures
- **Progressive Enhancement**: Features work better with better connectivity
- **User Feedback**: Always inform users about what's happening
- **Recovery Options**: Provide ways for users to retry or work around issues

### 3. Logging Guidelines
- **Development**: Detailed error logs for debugging
- **Production**: Sanitized logs without sensitive information
- **Structured**: Consistent log format for easy parsing
- **Contextual**: Include relevant request/response data

## Common Error Scenarios

### 1. Network Connectivity Issues
- **Detection**: `error.request` is present but `error.response` is not
- **User Message**: "Network error. Please check your internet connection."
- **Recovery**: Automatic retry with exponential backoff

### 2. Server Errors (5xx)
- **Detection**: `error.response.status >= 500`
- **User Message**: "Server error. Please try again later."
- **Recovery**: Automatic retry, fallback to cached data if available

### 3. Authentication Errors (401)
- **Detection**: `error.response.status === 401`
- **User Message**: "Unauthorized. Please log in again."
- **Recovery**: Automatic logout and redirect to login

### 4. Validation Errors (400/422)
- **Detection**: `error.response.status === 400 || 422`
- **User Message**: Server-provided validation message or generic message
- **Recovery**: Highlight specific form fields with errors

### 5. Rate Limiting (429)
- **Detection**: `error.response.status === 429`
- **User Message**: "Too many requests. Please wait a moment and try again."
- **Recovery**: Automatic retry after delay, user can manually retry

## Testing Error Handling

### 1. Manual Testing
- **Network Disconnection**: Test app behavior without internet
- **Server Errors**: Use tools to simulate 5xx responses
- **Slow Network**: Test with throttled network speeds
- **Invalid Responses**: Test with malformed API responses

### 2. Automated Testing
- **Unit Tests**: Test error handling functions
- **Integration Tests**: Test API error scenarios
- **E2E Tests**: Test complete error flows
- **Error Boundary Tests**: Test React error boundaries

## Monitoring and Analytics

### 1. Error Tracking
- **Error Frequency**: Track how often different errors occur
- **User Impact**: Measure how errors affect user experience
- **Recovery Rates**: Track how often users recover from errors
- **Performance Impact**: Monitor how errors affect app performance

### 2. Alerting
- **Critical Errors**: Alert on 5xx server errors
- **High Frequency**: Alert when error rates spike
- **User Impact**: Alert when many users are affected
- **Recovery**: Alert when error rates return to normal

## Future Enhancements

### 1. Planned Improvements
- **Offline Support**: Better handling of offline scenarios
- **Error Boundaries**: React error boundaries for component-level errors
- **Error Reporting**: Integration with error reporting services
- **A/B Testing**: Test different error messages for effectiveness

### 2. Advanced Features
- **Predictive Error Handling**: Anticipate and prevent common errors
- **Smart Retry**: Adaptive retry strategies based on error patterns
- **Error Recovery**: Automatic recovery from certain error types
- **User Feedback**: Collect user feedback on error messages
