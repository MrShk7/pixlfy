import React, { useState } from 'react'
import tabsImg from '../../assets/images/tabs-img.png'

const HowItWorksSection = () => {
  const [activeTab, setActiveTab] = useState(0)

  const tabs = [
    {
      id: 0,
      step: "Step 1",
      title: "Sign Up & Create your Profile"
    },
    {
      id: 1,
      step: "Step 2", 
      title: "Choose a Template, Upload Your Work & Add service"
    },
    {
      id: 2,
      step: "Step 3",
      title: "Share Your Site, Start getting Clients , & Manage Booking"
    }
  ]

  return (
    <section id="how-it-works" className="works-wrapper common-gap">
      <div className="container">
        <div className="works-content">
          <div className="works-title-box title-box">
            <h2>
              How It Works
            </h2>
            <p>
              A powerful platform for photographers to showcase, sell, and grow—all in one place.
            </p>
          </div>
          <div className="works-tabs-box">
            <div className="row">
              <div className="col-lg-5">
                <ul className="nav nav-pills flex-column nav-pills tabs-list" role="tablist">
                  {tabs.map((tab, index) => (
                    <li className="nav-item" role="presentation" key={tab.id}>
                      <button 
                        className={`nav-link position-relative ${activeTab === index ? 'active' : 'text-primary fw-semibold'}`}
                        onClick={() => setActiveTab(index)}
                        type="button"
                        role="tab"
                      >
                        <span>{tab.step}</span>
                        <h6>{tab.title}</h6>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="col-lg-7">
                <div className="tab-content">
                  {tabs.map((tab, index) => (
                    <div 
                      key={tab.id}
                      className={`tab-pane fade ${activeTab === index ? 'show active' : ''}`}
                      role="tabpanel"
                    >
                      <div className="tabs-img">
                        <img src={tabsImg} alt={`Step ${index + 1}`} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowItWorksSection 