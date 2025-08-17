import React, { useState } from 'react'
import logo from '../../assets/images/main-Logo.svg'
import linkIcon from '../../assets/images/link-minimalistic.svg'
import backArrow from '../../assets/images/back-arrow.svg'
import googleIcon from '../../assets/images/google-icon.svg'
import facebookIcon from '../../assets/images/facebook-icon.svg'
import loginImg from '../../assets/images/login-img.png'

export const SocialHandles = () => {
  const [formData, setFormData] = useState({
    facebook: '',
    pinterest: '',
    youtube: '',
    tiktok: '',
    instagram: '',
    linkedin: ''
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsLoading(true)
    console.log('Social handles form data:', formData)
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      // Navigate to dashboard or completion page
    }, 1000)
  }

  const handleBack = () => {
    // Navigate back to previous step
    console.log('Going back...')
  }

  const handleSocialLogin = (provider) => {
    console.log(`Login with ${provider}`)
    // Handle social login logic
  }

  const socialPlatforms = [
    { key: 'facebook', label: 'Facebook', placeholder: 'facebooklink@janecooperdjfdfdjdj' },
    { key: 'pinterest', label: 'Pinterest', placeholder: 'pinterestlink@janecooperdjfdfdjdj' },
    { key: 'youtube', label: 'Youtube', placeholder: 'youtubelink@janecooperdjfdfdjdj' },
    { key: 'tiktok', label: 'Tiktok', placeholder: 'tiktoklink@janecooperdjfdfdjdj' },
    { key: 'instagram', label: 'Instagram', placeholder: 'instagramlink@janecooperdjfdfdjdj' },
    { key: 'linkedin', label: 'LinkedIn', placeholder: 'linkedinlink@janecooperdjfdfdjdj' }
  ]

  return (
    <div className="page login-page">
      <section className="login-wrapper profession-wrapper">
        <div className="login-content-main">
          <div className="login-content">
            <div className="login-logo mobile-logo">
              <a href="#">
                <img src={logo} alt="Pixlfy Logo" />
              </a>
            </div>
            <div className="login-title title-box">
              <span className="stap">STEP 4 TO 4</span>
              <h1>Social handles</h1>
              <p>
                Share a bit about your journey and where you're based.
              </p>
            </div>
            <div className="login-form">
              <form onSubmit={handleSubmit}>
                <div className="input-main-box">
                  {socialPlatforms.map((platform) => (
                    <div className="input-box" key={platform.key}>
                      <label htmlFor={platform.key}>{platform.label}</label>
                      <input 
                        type="url" 
                        id={platform.key}
                        placeholder={platform.placeholder}
                        value={formData[platform.key]}
                        onChange={(e) => handleInputChange(platform.key, e.target.value)}
                      />
                      <img src={linkIcon} alt={`${platform.label} Icon`} />
                    </div>
                  ))}
                  <div className="input-btn">
                    <button type="button" className="back" onClick={handleBack}>
                      <img src={backArrow} alt="Back" />
                    </button>
                    <button type="submit" disabled={isLoading}>
                      {isLoading ? 'Completing...' : 'Complete Setup'}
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
                  <img src={loginImg} alt="Social Handles" />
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
                  <img src={loginImg} alt="Social Handles" />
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
                  <img src={loginImg} alt="Social Handles" />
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

export default SocialHandles 