import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router'
import '../../assets/css/Login.css'
import logo from '../../assets/images/main-Logo.svg'
import mailIcon from '../../assets/images/mail-icon.svg'
import SocialLogin from '../../components/SocialLogin'
import { AuthLayout, VerifyOTP } from '../../components'
import { useAuth } from '../../hooks/useAuth'
import ErrorDisplay from '../../components/common/ErrorDisplay'

export const Login = () => {
  const [email, setEmail] = useState('');
  const [isOtp, setIsOtp] = useState(false);
  
  const { 
    sendOTP, 
    verifyOTP, 
    isLoading, 
    error, 
    otpSent, 
    otpVerified, 
    isAuthenticated,
     isNewUser,
    clearError 
  } = useAuth();
  const navigate = useNavigate();
  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated]);

  // Handle OTP sent state
  useEffect(() => {
    if (otpSent && !isOtp) {
      setIsOtp(true);
    }
  }, [otpSent, isOtp]);

  // Handle OTP verification success
  // useEffect(() => {
  //   if (otpVerified && isAuthenticated) {
  //     console.log({
  //       isNewUser
  //     })
  //     if (isNewUser) {
  //       navigate('/step1');
  //     } else {
  //       navigate('/dashboard');
  //     }
  //   }
  // }, [otpVerified, isAuthenticated, isNewUser]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearError();
    
    try {
      const result = await sendOTP(email);
      if (result.meta.requestStatus === 'fulfilled') {
        // OTP will be sent automatically, state will be updated
        console.log('OTP sent successfully');
      }
    } catch (error) {
      console.error('Failed to send OTP:', error);
    }
  }

  const handleSocialLogin = (provider) => {
    console.log(`Login with ${provider}`)
    // Handle social login logic
  }

  const handleBackToEmail = () => {
    setIsOtp(false);
    clearError();
  }

  const handleOtpSuccess = async (otp) => {
    try {
      const result = await verifyOTP(email, otp);
      if (result.meta.requestStatus === 'fulfilled') {
        // User will be redirected automatically via useEffect
        console.log('OTP verified successfully');
      }
    } catch (error) {
      console.error('OTP verification failed:', error);
    }
  }

  return (
    <AuthLayout>
      {!isOtp ? (
        <>

          <div className="login-logo mobile-logo">
            <a href="#">
              <img src={logo} alt="Pixlfy Logo" />
            </a>
          </div>
          <div className="login-title title-box form-title">
            <h1>Hey, Welcome to PixlFY!</h1>
            <p className="form-subtitle">
              Please enter your Email to continue with us
            </p>
          </div>
          <div className="login-form form-container">
            <form onSubmit={handleSubmit}>
              <div className="input-main-box">
                <div className="input-box">
                  <label htmlFor="email">Email ID</label>
                  <input
                    type="email"
                    id="email"
                    placeholder="Janecooper@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <img src={mailIcon} alt="Email Icon" />
                </div>
                <ErrorDisplay 
                  error={error} 
                  onClose={clearError}
                  type="error"
                />
                <div className="input-btn">
                  <button type="submit" disabled={isLoading}>
                    {isLoading ? 'Sending...' : 'Send OTP'}
                  </button>
                </div>
                <div className="account">
                  <p>Don't Have an Account ? <Link to="/create-account">Create Account</Link></p>
                </div>
              </div>
            </form>
          </div>
          <SocialLogin onSocialLogin={handleSocialLogin} />
        </>
      ) : (
        <>
          <VerifyOTP email={email} handleBackToEmail={handleBackToEmail} handleOtpSuccess={handleOtpSuccess} type="login" />
        </>
      )}
    </AuthLayout>
  )
}

export default Login 