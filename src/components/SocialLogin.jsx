import React from 'react'
import googleIcon from '../assets/images/google-icon.svg'
import facebookIcon from '../assets/images/facebook-icon.svg'

const SocialLogin = ({ 
  onSocialLogin, 
  showCreateAccount = true, 
  createAccountText = "Don't Have an Account ?",
  createAccountLink = "/auth/create-account"
}) => {
  return (
    <div className="login-mobile">
      <div className="or-box">
        <u></u>
        <p>or</p>
        <u className="right"></u>
      </div>
      <div className="mobile-btn">
        <button onClick={() => onSocialLogin('halla')}>
          Login With Halla
        </button>
        <div className="login-icon">
          <a href="#" onClick={() => onSocialLogin('google')}>
            <img src={googleIcon} alt="Google Login" />
          </a>
          <a href="#" onClick={() => onSocialLogin('facebook')}>
            <img src={facebookIcon} alt="Facebook Login" />
          </a>
        </div>
        {showCreateAccount && (
          <div className="account">
            <p>{createAccountText} <a href={createAccountLink}>Create Account</a></p>
          </div>
        )}
      </div>
    </div>
  )
}

export default SocialLogin 