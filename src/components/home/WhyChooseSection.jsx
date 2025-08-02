import React from 'react'
import cameraIcon from '../../assets/images/camera-icon.svg'
import manImg from '../../assets/images/man-img.png'  

const WhyChooseSection = () => {
  return (
    <section id="why" className="why-choose-wrapper common-gap">
      <div className="why-choose-content">
        <div className="choose-title-box title-box">
          <h2>
            Why Choose Us
          </h2>
          <p>
            A powerful platform for photographers to showcase.
          </p>
        </div>
        <div className="why-choose-main">
          <div className="row">
            <div className="col-md-4 p-0">
              <div className="left-icon-box">
                <div className="icon-content-box">
                  <div className="icon-box">
                    <img src={cameraIcon} alt="Camera Icon" />
                  </div>
                  <div className="content-box">
                    <h4>No-Code Portfolio Website Builder</h4>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. </p>
                  </div>
                </div>
                <div className="icon-content-box">
                  <div className="icon-box">
                    <img src={cameraIcon} alt="Camera Icon" />
                  </div>
                  <div className="content-box">
                    <h4>Personalized Photographer URL</h4>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4 p-0">
              <div className="image-box">
                <img src={manImg} alt="Man Image" />
              </div>
            </div>
            <div className="col-md-4 p-0">
              <div className="right-icon-content">
                <div className="icon-content-box">
                  <div className="icon-box">
                    <img src={cameraIcon} alt="Camera Icon" />
                  </div>
                  <div className="content-box">
                    <h4>Sell Photography Services Easily</h4>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. </p>
                  </div>
                </div>
                <div className="icon-content-box">
                  <div className="icon-box">
                    <img src={cameraIcon} alt="Camera Icon" />
                  </div>
                  <div className="content-box">
                    <h4>Manage your booking</h4>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseSection 