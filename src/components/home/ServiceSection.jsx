import React from 'react'
import customizeIcon from '../../assets/images/customize-icon.svg'
import customizeImg from '../../assets/images/customize-img.png'
import customizeImg1 from '../../assets/images/customize-img-1.png'
import serviceIcon from '../../assets/images/service-icon.svg'
import calendarIcon from '../../assets/images/Calendar.svg'
import portfolioIcon from '../../assets/images/Portfolio.svg'

const ServiceSection = () => {
  return (
    <section id="features" className="serivce-wrapper">
      <div className="container">
        <div className="serivce-content">
          <div className="serivce-customize-box">
            <div className="customize-box">
              <div className="customize-img">
                <img src={customizeIcon} alt="Customize Icon" />
              </div>
              <div className="customize-title-box">
                <h5>
                  Customize your Website according your Needs
                </h5>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut sed mattis urna.
                  Proin iaculis.
                </p>
              </div>
            </div>
          </div>
          <div className="serivce-image-box">
            <div className="img-box">
              <img src={customizeImg} alt="Customize Image 1" />
            </div>
            <div className="img-box">
              <img src={customizeImg1} alt="Customize Image 2" />
            </div>
          </div>
        </div>
        <div className="service-card-box">
          <div className="row">
            <div className="col-lg-4">
              <div className="service-card">
                <div className="card-icon">
                  <img src={serviceIcon} alt="Service Icon" />
                </div>
                <div className="card-title-box">
                  <h3>Manage Service</h3>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut sed mattis urna.
                  </p>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut sed mattis urna.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="service-card">
                <div className="card-icon">
                  <img src={calendarIcon} alt="Calendar Icon" />
                </div>
                <div className="card-title-box">
                  <h3>Manage Booking</h3>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut sed mattis urna.
                  </p>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut sed mattis urna.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="service-card">
                <div className="card-icon">
                  <img src={portfolioIcon} alt="Portfolio Icon" />
                </div>
                <div className="card-title-box">
                  <h3>Manage Portfolio</h3>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut sed mattis urna.
                  </p>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut sed mattis urna.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ServiceSection 