import React, { useState } from 'react'
import logo from '../../assets/images/main-Logo.svg'
import userIcon from '../../assets/images/user-icon.png'
import cameraIcon from '../../assets/images/Camera.svg'
import userRoundedIcon from '../../assets/images/User-Rounded.svg'
import googleIcon from '../../assets/images/google-icon.svg'
import facebookIcon from '../../assets/images/facebook-icon.svg'
import loginImg from '../../assets/images/login-img.png'

const Profession = () => {
  const [formData, setFormData] = useState({
    username: '',
    accountType: 'freelance', // 'freelance' or 'studio'
    profession: '',
    experience: ''
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleAccountTypeChange = (type) => {
    setFormData(prev => ({
      ...prev,
      accountType: type
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsLoading(true)
    console.log('Profession form data:', formData)
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      // Navigate to next step
    }, 1000)
  }

  const handleSocialLogin = (provider) => {
    console.log(`Login with ${provider}`)
    // Handle social login logic
  }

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
              <span className="stap">STEP 2 TO 4</span>
              <h1>About Your Profession</h1>
              <p>
                Tell us who you are and the type of photography you do.
              </p>
            </div>
            <div className="login-form">
              <form onSubmit={handleSubmit}>
                <div className="input-main-box">
                  <div className="input-box">
                    <label htmlFor="username">User Name</label>
                    <input 
                      type="text" 
                      id="username"
                      placeholder="Jane Cooper"
                      value={formData.username}
                      onChange={(e) => handleInputChange('username', e.target.value)}
                      required
                    />
                    <img src={userIcon} alt="User Icon" />
                  </div>
                  <div className="input-box profession-input">
                    <label>Account Type</label>
                    <div className="account-type">
                      <div 
                        className={`account-option ${formData.accountType === 'freelance' ? 'active' : ''}`}
                        onClick={() => handleAccountTypeChange('freelance')}
                      >
                        <span className="icon">
                          <img src={cameraIcon} alt="Freelance" />
                        </span>
                        <span>Freelance</span>
                      </div>
                      <div 
                        className={`account-option ${formData.accountType === 'studio' ? 'active' : ''}`}
                        onClick={() => handleAccountTypeChange('studio')}
                      >
                        <span className="icon">
                          <img src={userRoundedIcon} alt="Studio" />
                        </span>
                        <span>Studio</span>
                      </div>
                    </div>
                  </div>
                  <div className="input-box select-box">
                    <label htmlFor="profession">Profession</label>
                    <select 
                      className="form-select"
                      value={formData.profession}
                      onChange={(e) => handleInputChange('profession', e.target.value)}
                      required
                    >
                      <option value="">Select Profession</option>
                      <option value="wedding">Wedding Photography</option>
                      <option value="portrait">Portrait Photography</option>
                      <option value="event">Event Photography</option>
                      <option value="commercial">Commercial Photography</option>
                      <option value="landscape">Landscape Photography</option>
                      <option value="street">Street Photography</option>
                    </select>
                  </div>
                  <div className="input-box years-box">
                    <label htmlFor="experience">Years of Experience</label>
                    <input 
                      type="number" 
                      id="experience"
                      placeholder="Ex: 4"
                      value={formData.experience}
                      onChange={(e) => handleInputChange('experience', e.target.value)}
                      min="0"
                      max="50"
                      required
                    />
                  </div>
                  <div className="input-btn">
                    <button type="submit" disabled={isLoading}>
                      {isLoading ? 'Saving...' : 'Next'}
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
                  <img src={loginImg} alt="Profession" />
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
                  <img src={loginImg} alt="Profession" />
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
                  <img src={loginImg} alt="Profession" />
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

export default Profession 