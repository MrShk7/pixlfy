import React, { useState } from 'react'
import logo from '../../assets/images/main-Logo.svg'
import buildingsIcon from '../../assets/images/Buildings 2.svg'
import userIcon from '../../assets/images/user-icon.png'
import phoneIcon from '../../assets/images/Phone-Calling.svg'
import backArrow from '../../assets/images/back-arrow.svg'
import googleIcon from '../../assets/images/google-icon.svg'
import facebookIcon from '../../assets/images/facebook-icon.svg'
import loginImg from '../../assets/images/login-img.png'

export const AboutStudio = () => {
  const [formData, setFormData] = useState({
    studioName: '',
    contactPersonName: '',
    phoneNumber: '',
    countryCode: '+91',
    country: '',
    city: '',
    bio: ''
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
    console.log('About Studio form data:', formData)
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      // Navigate to next step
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

  return (
    <div className="page login login-page">
      <section className="login-wrapper profession-wrapper">
        <div className="login-content-main">
          <div className="login-content">
            <div className="login-logo mobile-logo">
              <a href="#">
                <img src={logo} alt="Pixlfy Logo" />
              </a>
            </div>
            <div className="login-title title-box">
              <span className="stap">STEP 3 TO 4</span>
              <h1>About Studio</h1>
              <p>
                Share a bit about your journey and where you're based.
              </p>
            </div>
            <div className="login-form">
              <form onSubmit={handleSubmit}>
                <div className="input-main-box">
                  <div className="input-box">
                    <label htmlFor="studioName">Studio Name</label>
                    <input 
                      type="text" 
                      id="studioName"
                      placeholder="Jane Cooper"
                      value={formData.studioName}
                      onChange={(e) => handleInputChange('studioName', e.target.value)}
                      required
                    />
                    <img src={buildingsIcon} alt="Studio Icon" />
                  </div>
                  <div className="input-box">
                    <label htmlFor="contactPersonName">Contact Person Name</label>
                    <input 
                      type="text" 
                      id="contactPersonName"
                      placeholder="Jane Cooper"
                      value={formData.contactPersonName}
                      onChange={(e) => handleInputChange('contactPersonName', e.target.value)}
                      required
                    />
                    <img src={userIcon} alt="User Icon" />
                  </div>
                  <div className="phone-input-box">
                    <label htmlFor="phone">Phone No.</label>
                    <div className="phone-input">
                      <span className="phone-icon">
                        <img src={phoneIcon} alt="Phone Icon" />
                      </span>
                      <select 
                        className="country-code"
                        value={formData.countryCode}
                        onChange={(e) => handleInputChange('countryCode', e.target.value)}
                      >
                        <option value="+91">+91</option>
                        <option value="+1">+1</option>
                        <option value="+44">+44</option>
                      </select>
                      <span className="divider">|</span>
                      <input 
                        type="text" 
                        className="phone-number" 
                        placeholder="99999 88888"
                        value={formData.phoneNumber}
                        onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <div className="select-main-box">
                    <div className="input-box select-box">
                      <label htmlFor="country">Country</label>
                      <select 
                        className="form-select"
                        value={formData.country}
                        onChange={(e) => handleInputChange('country', e.target.value)}
                        required
                      >
                        <option value="">Select</option>
                        <option value="india">India</option>
                        <option value="usa">USA</option>
                        <option value="uk">UK</option>
                        <option value="canada">Canada</option>
                      </select>
                    </div>
                    <div className="input-box select-box">
                      <label htmlFor="city">City</label>
                      <select 
                        className="form-select"
                        value={formData.city}
                        onChange={(e) => handleInputChange('city', e.target.value)}
                        required
                      >
                        <option value="">Select</option>
                        <option value="mumbai">Mumbai</option>
                        <option value="delhi">Delhi</option>
                        <option value="bangalore">Bangalore</option>
                        <option value="chennai">Chennai</option>
                      </select>
                    </div>
                  </div>
                  <div className="input-box textarea-box">
                    <label htmlFor="bio">Bio</label>
                    <textarea 
                      id="bio"
                      cols="10" 
                      rows="5"
                      value={formData.bio}
                      onChange={(e) => handleInputChange('bio', e.target.value)}
                      placeholder="Tell us about your studio..."
                    ></textarea>
                  </div>
                  <div className="input-btn">
                    <button type="button" className="back" onClick={handleBack}>
                      <img src={backArrow} alt="Back" />
                    </button>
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
                  <img src={loginImg} alt="About Studio" />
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
                  <img src={loginImg} alt="About Studio" />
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
                  <img src={loginImg} alt="About Studio" />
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

export default AboutStudio 