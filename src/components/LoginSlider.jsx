import React from 'react'
import { Carousel } from 'react-responsive-carousel'
import "react-responsive-carousel/lib/styles/carousel.min.css"
import logo from '../assets/images/main-Logo.svg'
import loginImg from '../assets/images/login-img.png'

const LoginSlider = () => {
  const slides = [
    {
      id: 1,
      title: "Join a vibrant community of creators turning passion into profession.",
      image: loginImg
    },
    {
      id: 2,
      title: "Set up your online studio, showcase your talent, and start booking clients — all in one place.",
      image: loginImg
    },
    {
      id: 3,
      title: "Build your photography brand with Pixlfy and grow your business.",
      image: loginImg
    }
  ]

  return (
    <div className="login-slider-main">
      <Carousel
        showArrows={false}
        showStatus={false}
        showThumbs={false}
        showIndicators={true}
        infiniteLoop={true}
        autoPlay={true}
        interval={5000}
        stopOnHover={true}
        swipeable={true}
        emulateTouch={true}
        dynamicHeight={false}
        selectedItem={0}
        onChange={() => {}}
        onClickItem={() => {}}
        onClickThumb={() => {}}
        className="login-carousel"
        renderArrowPrev={(onClickHandler, hasPrev, label) =>
          hasPrev && (
            <button
              type="button"
              onClick={onClickHandler}
              title={label}
              className="carousel-arrow carousel-arrow-prev"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          )
        }
        renderArrowNext={(onClickHandler, hasNext, label) =>
          hasNext && (
            <button
              type="button"
              onClick={onClickHandler}
              title={label}
              className="carousel-arrow carousel-arrow-next"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          )
        }
        renderIndicator={(onClickHandler, isSelected, index, label) => {
          if (isSelected) {
            return (
              <li
                className="carousel-indicator carousel-indicator-selected"
                aria-label={`Selected: ${label} ${index + 1}`}
                title={`Selected: ${label} ${index + 1}`}
              />
            )
          }
          return (
            <li
              className="carousel-indicator"
              onClick={onClickHandler}
              onKeyDown={onClickHandler}
              value={index}
              key={index}
              role="button"
              tabIndex={0}
              title={`${label} ${index + 1}`}
              aria-label={`Go to slide ${index + 1}`}
            />
          )
        }}
      >
        {slides.map((slide, index) => (
          <div key={slide.id} className="carousel-slide-item">
            <div className="login-slider-box">
              <div className="login-logo">
                <a href="#">
                  <img src={logo} alt="Pixlfy Logo" />
                </a>
              </div>
              <div className="login-slider">
                <img src={slide.image} alt={`Slide ${index + 1}`} />
                <h4>{slide.title}</h4>
              </div>
            </div>
          </div>
        ))}
      </Carousel>
    </div>
  )
}

export default LoginSlider 