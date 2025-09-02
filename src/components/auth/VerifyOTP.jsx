import React, { useState, useRef, useEffect } from 'react'
import logo from '../../assets/images/main-Logo.svg'
import leftIcon from '../../assets/images/left-icon.svg'
import { useAuth } from '../../hooks/useAuth'
import ErrorDisplay from '../common/ErrorDisplay'

export const VerifyOTP = ({ email, handleBackToEmail, handleOtpSuccess }) => {
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [timeLeft, setTimeLeft] = useState(120) // 2 minutes in seconds
  const inputRefs = useRef([])
  const { verifyOTP, sendOTP, isLoading, error, clearError } = useAuth();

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

  const handleSubmit = async (e) => {
    e.preventDefault()
    clearError()
    const otpString = otp.join('')
    console.log('Verifying OTP:', otpString)
    
    try {
      const result = await verifyOTP(email, otpString);
      if (result.meta.requestStatus === 'fulfilled') {
        handleOtpSuccess(otpString);
      }
    } catch (error) {
      console.error('OTP verification failed:', error);
    }
  }

  const handleResendOTP = async () => {
    setTimeLeft(120)
    clearError()
    console.log('Resending OTP...')
    
    try {
      await sendOTP(email);
    } catch (error) {
      console.error('Failed to resend OTP:', error);
    }
  }

  return (
    <>
      <div className="login-logo mobile-logo">
        <a href="#">
          <img src={logo} alt="Pixlfy Logo" />
        </a>
      </div>
      <div className="login-title title-box form-title">
        <div className="back-link">
          <a href="#" onClick={handleBackToEmail}>
            <img src={leftIcon} alt="Back" />
            Back to Email
          </a>
        </div>
        <h1>Confirm Your Mail</h1>
        <p className="form-subtitle">
          Please enter the OTP sent to your Email ID : {email}
        </p>
      </div>
      <div className="login-form form-container otp-container">
        <form onSubmit={handleSubmit}>
          <div className="input-main-box">
            <div className="otp-inputs">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => (inputRefs.current[index] = el)}
                  type="text"
                  inputMode="numeric"
                  autoFocus={index === 0}
                  pattern="[0-9]*"
                  maxLength="1"
                  value={digit}
                  className="otp-input"
                  onChange={(e) => {
                    // Only allow numbers
                    const val = e.target.value.replace(/[^0-9]/g, '');
                    handleOtpChange(index, val);
                  }}
                  onKeyDown={(e) => {
                    // Prevent non-numeric key presses except for navigation and backspace
                    if (
                      !(
                        (e.key >= '0' && e.key <= '9') ||
                        e.key === 'Backspace' ||
                        e.key === 'ArrowLeft' ||
                        e.key === 'ArrowRight' ||
                        e.key === 'Tab'
                      )
                    ) {
                      e.preventDefault();
                    }
                    handleKeyDown(index, e);
                  }}
                  onFocus={(e) => e.target.select()}
                  placeholder="0"
                  autoComplete="one-time-code"
                />
              ))}
            </div>
            <ErrorDisplay 
              error={error} 
              onClose={clearError}
              type="error"
            />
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
    </>
  )
}

export default VerifyOTP 