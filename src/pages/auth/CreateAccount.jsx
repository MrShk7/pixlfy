import React, { useState } from 'react'
import logo from '../../assets/images/main-Logo.svg'
import mailIcon from '../../assets/images/mail-icon.svg'
import googleIcon from '../../assets/images/google-icon.svg'
import facebookIcon from '../../assets/images/facebook-icon.svg'
import loginImg from '../../assets/images/login-img.png'

export const CreateAccount = () => {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsLoading(true)
    // Handle account creation logic here
    console.log('Create account with email:', email)
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      // Navigate to OTP verification or next step
    }, 1000)
  }

  const handleSocialSignup = (provider) => {
    console.log(`Sign up with ${provider}`)
    // Handle social signup logic
  }

  return (
    <div className="page login-page">
      <section className="login-wrapper">
        <div className="login-content-main">
          <div className="login-content">
            <div className="login-logo mobile-logo">
              <a href="#">
                <img src={logo} alt="Pixlfy Logo" />
              </a>
            </div>
            <div className="login-title title-box">
              <h1>Create Account</h1>
              <p>
                Please enter your Email to Create Account
              </p>
            </div>
            <div className="login-form">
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
                  <div className="input-btn">
                    <button type="submit" disabled={isLoading}>
                      {isLoading ? 'Creating...' : 'Continue'}
                    </button>
                  </div>
                  <div className="account">
                    <p>Already have an Account? <a href="/auth/login">Log In</a></p>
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
                  Login With Halla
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
                  <img src={loginImg} alt="Create Account" />
                  <h4>
                    Join a vibrant community of creators turning passion into profession.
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
                  <img src={loginImg} alt="Create Account" />
                  <h4>
                    Join a vibrant community of creators turning passion into profession.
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
                  <img src={loginImg} alt="Create Account" />
                  <h4>
                    Join a vibrant community of creators turning passion into profession.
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

export default CreateAccount 