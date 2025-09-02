import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';
import {
  selectAuth,
  selectUser,
  selectToken,
  selectIsAuthenticated,
  selectIsNewUser,
  selectIsLoading,
  selectError,
  selectOTPSent,
  selectOTPVerified,
  verifyOTP,
  sendOTP,
  updateUserProfile as updateUserProfileDataApi,
  logoutUser,
  clearError,
  setOTPSent,
  setOTPVerified,
  updateUser,
  completeOnboarding,
} from '../store/slices/authSlice';

export const useAuth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Selectors
  const auth = useSelector(selectAuth);
  const user = useSelector(selectUser);
  const token = useSelector(selectToken);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const isNewUser = useSelector(selectIsNewUser);
  const isLoading = useSelector(selectIsLoading);
  const error = useSelector(selectError);
  const otpSent = useSelector(selectOTPSent);
  const otpVerified = useSelector(selectOTPVerified);
  console.log({
    isNewUser
  })
  // Actions
  const sendOTPCode = (email) => {
    return dispatch(sendOTP(email));
  };

  const verifyOTPCode = (email, otp) => {
    return dispatch(verifyOTP({ email, otp }));
  };

  const completeOnboardingProcess = (userData) => {
    return dispatch(completeOnboarding(userData));
  };

  const updateUserProfileData = (userData) => {
    return dispatch(updateUserProfileDataApi(userData));
  };

  const logout = () => {
    dispatch(logoutUser());
    navigate('/login');
  };

  const clearAuthError = () => {
    dispatch(clearError());
  };

  const setOTPSentStatus = (status) => {
    dispatch(setOTPSent(status));
  };

  const setOTPVerifiedStatus = (status) => {
    dispatch(setOTPVerified(status));
  };

  const updateUserProfile = (userData) => {
    dispatch(updateUser(userData));
  };

  return {
    // State
    auth,
    user,
    token,
    isAuthenticated,
    isNewUser,
    isLoading,
    error,
    otpSent,
    otpVerified,

    // Actions
    sendOTP: sendOTPCode,
    verifyOTP: verifyOTPCode,
    completeOnboarding: completeOnboardingProcess,
    updateUserProfile: updateUserProfileData,
    logout,
    clearError: clearAuthError,
    setOTPSent: setOTPSentStatus,
    setOTPVerified: setOTPVerifiedStatus,
    updateUser: updateUserProfile,
  };
};
