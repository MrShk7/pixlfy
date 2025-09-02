import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router'
import logo from '../../assets/images/main-Logo.svg'
import linkIcon from '../../assets/images/link-minimalistic.svg'
import backArrow from '../../assets/images/back-arrow.svg'
import { AuthLayout } from '../../components'
import { useAuth } from '../../hooks/useAuth'

export const Step3 = () => {
  const [formData, setFormData] = useState({
    facebook: '',
    pinterest: '',
    youtube: '',
    tiktok: '',
    instagram: '',
    linkedin: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()
  const { isNewUser } = useAuth();
  
  // Redirect to dashboard if user is not new
  useEffect(() => {
    console.log({
      isNewUser
    })
    if (!isNewUser) {
      navigate('/dashboard');
    }
  }, [isNewUser, navigate]);

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedData = localStorage.getItem('step3Data')
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData)
        setFormData(parsedData)
      } catch (error) {
        console.error('Error parsing step3 data:', error)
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
    console.log('Social handles form data:', formData)
    // Store step data in localStorage
    localStorage.setItem('step3Data', JSON.stringify(formData))
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      navigate('/step4')
    }, 1000)
  }

  const handleBack = () => {
    navigate('/step2')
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
    <AuthLayout>
      <div className="login-logo mobile-logo">
        <a href="#">
          <img src={logo} alt="Pixlfy Logo" />
        </a>
      </div>
      <div className="login-title title-box form-title">
        <span className="stap">STEP 4 TO 4</span>
        <h1>Social handles</h1>
        <p className="form-subtitle">
          Share a bit about your journey and where you're based.
        </p>
      </div>
      <div className="login-form form-container">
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
    </AuthLayout>
  )
}