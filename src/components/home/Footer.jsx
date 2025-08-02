import React from 'react'
import mailIcon from '../../assets/images/mail-icon.svg'
import whiteLogo from '../../assets/images/White-logo.svg'

const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="container">
        <div className="footer-content">
          <div className="row">
            <div className="col-lg-7">
              <div className="footer-left-box">
                <div className="footer-logo">
                  <a href="#">
                    <img src={whiteLogo} alt="Pixlfy Logo" />
                  </a>
                </div>
                <div className="footer-text">
                  <p>A powerful platform for photographers to showcase, sell, and grow—all in one
                    place.</p>
                </div>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="footer-right-box">
                <div className="newsletter-box">
                  <div className="newsletter-title">
                    <h3>
                      Newsletter
                    </h3>
                  </div>
                  <div className="newsletter-form">
                    <form action="">
                      <div className="input-main">
                        <div className="input-box">
                          <img src={mailIcon} alt="Mail Icon" />
                          <input type="email" placeholder="Janecooper@gmail.com" />
                        </div>
                        <div className="input-btn">
                          <button>Send</button>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-copy-right">
        <p>© 2025 pixlfy. All Right Reserved.</p>
      </div>
    </footer>
  )
}

export default Footer 