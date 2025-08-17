import React, { useState, useRef, useEffect } from 'react'
import logo from '../../assets/images/main-Logo.svg'
import leftIcon from '../../assets/images/left-icon.svg'
import googleIcon from '../../assets/images/google-icon.svg'
import facebookIcon from '../../assets/images/facebook-icon.svg'
import loginImg from '../../assets/images/login-img.png'

export const VerifyOTP = () => {
  const [otp, setOtp] = useState(['4', '4', '0', '0', '0', '0'])
  const [isLoading, setIsLoading] = useState(false)
  const [timeLeft, setTimeLeft] = useState(120) // 2 minutes in seconds
  const inputRefs = useRef([])

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const handleOtpChange = (index, value) => {
    if (value.length > 1) return // Prevent multiple characters

    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsLoading(true)
    const otpString = otp.join('')
    console.log('Verifying OTP:', otpString)
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      // Navigate to next step or show error
    }, 1000)
  }

  const handleResendOTP = () => {
    setTimeLeft(120)
    console.log('Resending OTP...')
    // Handle resend OTP logic
  }

  const handleSocialLogin = (provider) => {
    console.log(`Login with ${provider}`)
    // Handle social login logic
  }

  return (
    <div className="page login-page">
      <section className="login-wrapper verify-box">
        <div className="login-content-main">
          <div className="login-content">
            <div className="login-logo mobile-logo">
              <a href="#">
                <img src={logo} alt="Pixlfy Logo" />
              </a>
            </div>
            <div className="login-title title-box">
              <div className="back-link">
                <a href="/auth/login">
                  <img src={leftIcon} alt="Back" />
                  Back to Email
                </a>
              </div>
              <h1>Confirm Your Mail</h1>
              <p>
                Please enter the OTP sent to your Email ID : *************164@gmail.com
              </p>
            </div>
            <div className="login-form">
              <form onSubmit={handleSubmit}>
                <div className="input-main-box">
                  <div className="otp-inputs">
                    {otp.map((digit, index) => (
                      <input
                        key={index}
                        ref={(el) => (inputRefs.current[index] = el)}
                        type="text"
                        maxLength="1"
                        value={digit}
                        onChange={(e) => handleOtpChange(index, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(index, e)}
                        onFocus={(e) => e.target.select()}
                      />
                    ))}
                  </div>
                  <div className="account">
                    <p>
                      Didn't receive the OTP?
                      {timeLeft > 0 ? (
                        <span> Retry in {formatTime(timeLeft)} m</span>
                      ) : (
                        <button
                          type="button"
                          onClick={handleResendOTP}
                          style={{ background: 'none', border: 'none', color: '#007bff', cursor: 'pointer' }}
                        >
                          Resend OTP
                        </button>
                      )}
                    </p>
                  </div>
                  <div className="input-btn">
                    <button type="submit" disabled={isLoading}>
                      {isLoading ? 'Verifying...' : 'Verify'}
                    </button>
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
                <button onClick={() => handleSocialLogin('halla')}>
                  Login With Halla
                </button>
                <div className="login-icon">
                  <a href="#" onClick={() => handleSocialLogin('google')}>
                    <img src={googleIcon} alt="Google Login" />
                  </a>
                  <a href="#" onClick={() => handleSocialLogin('facebook')}>
                    <img src={facebookIcon} alt="Facebook Login" />
                  </a>
                </div>
                <div className="account">
                  <p>Don't Have an Account ? <a href="/auth/create-account">Create Account</a></p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="login-slider-main">
          <div className="owl-carousel owl-theme">
            <div className="item">
              <div className="login-slider-box">
                <div className="login-logo">
                  <a href="#">
                    <img src={logo} alt="Pixlfy Logo" />
                  </a>
                </div>
                <div className="login-slider">
                  <img src={loginImg} alt="Verify OTP" />
                  <h4>
                    Set up your online studio, showcase your talent, and start booking clients — all in one place.
                  </h4>
                </div>
              </div>
            </div>
            <div className="item">
              <div className="login-slider-box">
                <div className="login-logo">
                  <a href="#">
                    <img src={logo} alt="Pixlfy Logo" />
                  </a>
                </div>
                <div className="login-slider">
                  <img src={loginImg} alt="Verify OTP" />
                  <h4>
                    Set up your online studio, showcase your talent, and start booking clients — all in one place.
                  </h4>
                </div>
              </div>
            </div>
            <div className="item">
              <div className="login-slider-box">
                <div className="login-logo">
                  <a href="#">
                    <img src={logo} alt="Pixlfy Logo" />
                  </a>
                </div>
                <div className="login-slider">
                  <img src={loginImg} alt="Verify OTP" />
                  <h4>
                    Set up your online studio, showcase your talent, and start booking clients — all in one place.
                  </h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default VerifyOTP 