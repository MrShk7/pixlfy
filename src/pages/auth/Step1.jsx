import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router'
import logo from '../../assets/images/main-Logo.svg'
import userIcon from '../../assets/images/user-icon.png'
import cameraIcon from '../../assets/images/Camera.svg'
import userRoundedIcon from '../../assets/images/User-Rounded.svg'
import { AuthLayout } from '../../components'
import { useAuth } from '../../hooks/useAuth'

export const Step1 = () => {
  const [formData, setFormData] = useState({
    username: '',
    accountType: 'freelance', // 'freelance' or 'studio'
    profession: '',
    experience: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()
  const { isNewUser } = useAuth();
  
  // Redirect to dashboard if user is not new
  useEffect(() => {
    if (!isNewUser) {
      navigate('/dashboard');
    }
  }, [isNewUser, navigate]);

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedData = localStorage.getItem('step1Data')
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData)
        setFormData(parsedData)
      } catch (error) {
        console.error('Error parsing step1 data:', error)
      }
    }
  }, [])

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
    // Store step data in localStorage
    localStorage.setItem('step1Data', JSON.stringify(formData))
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      navigate('/step2')
    }, 1000)
  }

  return (
    <AuthLayout>
      <div className="login-logo mobile-logo">
        <a href="#">
          <img src={logo} alt="Pixlfy Logo" />
        </a>
      </div>
      <div className="login-title title-box form-title">
        <span className="stap">STEP 2 TO 4</span>
        <h1>About Your Profession</h1>
        <p className="form-subtitle">
          Tell us who you are and the type of photography you do.
        </p>
      </div>
      <div className="login-form form-container">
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
                  className={`account-option ${formData.accountType === 'freelancer' ? 'active' : ''}`}
                  onClick={() => handleAccountTypeChange('freelancer')}
                >
                  <span className="icon">
                    <img src={cameraIcon} alt="freelancer" />
                  </span>
                  <span>Freelancer</span>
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
    </AuthLayout>
  )
}
