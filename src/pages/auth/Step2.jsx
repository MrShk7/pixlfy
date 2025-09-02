import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router'
import logo from '../../assets/images/main-Logo.svg'
import buildingsIcon from '../../assets/images/Buildings 2.svg'
import userIcon from '../../assets/images/user-icon.png'
import phoneIcon from '../../assets/images/Phone-Calling.svg'
import backArrow from '../../assets/images/back-arrow.svg'
import { AuthLayout } from '../../components'
import { useAuth } from '../../hooks/useAuth'

export const Step2 = () => {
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
  const [type, setType] = useState('freelance')
  const navigate = useNavigate()
  const { isNewUser } = useAuth();
  
  // Redirect to dashboard if user is not new
  useEffect(() => {
    if (!isNewUser) {
      navigate('/dashboard');
    }
  }, [isNewUser, navigate]);

  useEffect(() => {
    // Get account type from step1 data
    const step1Data = localStorage.getItem('step1Data')
    if (step1Data) {
      const parsedData = JSON.parse(step1Data)
      setType(parsedData.accountType)
    }

    // Load step2 data from localStorage
    const savedData = localStorage.getItem('step2Data')
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData)
        setFormData(parsedData)
      } catch (error) {
        console.error('Error parsing step2 data:', error)
      }
    }
  }, [])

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
    // Store step data in localStorage
    localStorage.setItem('step2Data', JSON.stringify(formData))
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      navigate('/step3')
    }, 1000)
  }

  const handleBack = () => {
    navigate('/step1')
  }

  return (
    <AuthLayout>
      <div className="login-logo mobile-logo">
        <a href="#">
          <img src={logo} alt="Pixlfy Logo" />
        </a>
      </div>
      <div className="login-title title-box form-title">
        <span className="stap">STEP 3 TO 4</span>
        <h1>{type === 'studio' ? 'About Studio' : 'About Your Self'}</h1>
        <p className="form-subtitle">
          Share a bit about your journey and where you're based.
        </p>
      </div>
      <div className="login-form form-container">
        <form onSubmit={handleSubmit}>
          <div className="input-main-box">
            {type === 'studio' ? (
              <>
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
              </>
            ) : (
              <div className="input-box">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  placeholder="Jane Cooper"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  required
                />
                <img src={userIcon} alt="User Icon" />
              </div>
            )}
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
        </form>
      </div>
    </AuthLayout>
  )
}