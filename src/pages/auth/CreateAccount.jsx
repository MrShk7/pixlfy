import { Link } from 'react-router'
import { useState, useEffect } from 'react'
import logo from '../../assets/images/main-Logo.svg'
import mailIcon from '../../assets/images/mail-icon.svg'
import googleIcon from '../../assets/images/google-icon.svg'
import facebookIcon from '../../assets/images/facebook-icon.svg'
import { AuthLayout, VerifyOTP } from '../../components'
import { useAuth } from '../../hooks/useAuth'
import ErrorDisplay from '../../components/common/ErrorDisplay'

export const CreateAccount = () => {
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

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      window.location.href = '/dashboard';
    }
  }, [isAuthenticated]);

  // Handle OTP sent state
  useEffect(() => {
    if (otpSent && !isOtp) {
      setIsOtp(true);
    }
  }, [otpSent, isOtp]);

  // Handle OTP verification success for registration
  // useEffect(() => {
  //   if (otpVerified && isAuthenticated) {
  //     if (isNewUser) {
  //       // New user should go through onboarding steps
  //       localStorage.setItem('userEmail', email);
  //       window.location.href = '/step1';
  //     } else {
  //       // Existing user goes directly to dashboard
  //       window.location.href = '/dashboard';
  //     }
  //   }
  // }, [otpVerified, isAuthenticated, isNewUser, email]);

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

  const handleSocialSignup = (provider) => {
    console.log(`Signup with ${provider}`)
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
        // User will be redirected to step1 automatically via useEffect
        console.log('OTP verified successfully for registration');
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
            <h1>Create Account</h1>
            <p className="form-subtitle">
              Please enter your Email to Create Account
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
                    {isLoading ? 'Creating...' : 'Continue'}
                  </button>
                </div>
                <div className="account">
                  <p>Already have an Account? <Link to="/login">Log In</Link></p>
                </div>
              </div>
            </form>
          </div>
          <div className="login-mobile">
            <div className="or-box">
              <u></u>
              <p>or</p>
              <u className="right"></u>
            </div>
            <div className="mobile-btn">
              <button onClick={() => handleSocialSignup('halla')}>
                Signup With Halla
              </button>
              <div className="login-icon">
                <a href="#" onClick={() => handleSocialSignup('google')}>
                  <img src={googleIcon} alt="Google Signup" />
                </a>
                <a href="#" onClick={() => handleSocialSignup('facebook')}>
                  <img src={facebookIcon} alt="Facebook Signup" />
                </a>
              </div>
              <div className="account">
                <p>Already have an Account? <Link to="/login">Log In</Link></p>
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <VerifyOTP email={email} handleBackToEmail={handleBackToEmail} handleOtpSuccess={handleOtpSuccess} />
        </>
      )}

    </AuthLayout>
  )
}

export default CreateAccount 