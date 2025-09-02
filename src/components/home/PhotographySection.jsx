import React from 'react'
import { Link } from 'react-router'

const PhotographySection = () => {
  return (
    <section id="portfolio" className="photography-wrapper">
      <div className="container">
        <div className="photography-content">
          <div className="photography-title">
            <h2>
              Build Your Photography Brand with Pixlfy
            </h2>
            <p>
              Are you ready to start?"
            </p>
          </div>
          <div className="join-btn common-btn">
            <Link to="/login">
              Join Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PhotographySection 