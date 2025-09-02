import React from 'react'
import { Link } from 'react-router'

const Banner = () => {
  return (
    <section id="home" className="banner-wrapper">
      <div className="container">
        <div className="banner-content">
          <div className="banner-title">
            <span>
              Welcome to Piexfy
            </span>
            <h1>
              Create Your Photography Portfolio
              and Start Selling in Minutes
            </h1>
            <p>
              A powerful platform for photographers to showcase, sell, and grow—all in one place.
            </p>
          </div>
          <div className="banner-btn common-btn">
            <Link to="/login">
              Get Stated Free
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Banner 