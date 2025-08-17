import React, { useState } from 'react'
import '../../assets/css/Login.css'
import logo from '../../assets/images/main-Logo.svg'
import mailIcon from '../../assets/images/mail-icon.svg'
import LoginSlider from '../../components/LoginSlider'
import SocialLogin from '../../components/SocialLogin'

export const Login = () => {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsLoading(true)
    // Handle login logic here
    console.log('Login attempt with email:', email)
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      // Navigate to OTP verification or next step
    }, 1000)
  }

  const handleSocialLogin = (provider) => {
    console.log(`Login with ${provider}`)
    // Handle social login logic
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
              <h1>Hey, Welcome to PixlFY!</h1>
              <p>
                Please enter your Email to continue with us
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
                      {isLoading ? 'Sending...' : 'Send OTP'}
                    </button>
                  </div>
                  <div className="account">
                    <p>Don't Have an Account ? <a href="/auth/create-account">Create Account</a></p>
                  </div>
                </div>
              </form>
            </div>
            <SocialLogin onSocialLogin={handleSocialLogin} />
          </div>
        </div>
        <LoginSlider />
      </section>
    </div>
  )
}

export default Login 