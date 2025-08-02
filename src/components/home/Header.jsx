import React, { useState, useEffect } from 'react'
import logo from '../../assets/images/main-Logo.svg'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false) // Close mobile menu after clicking
  }

  // Handle scroll to update active navigation
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'features', 'why', 'how-it-works', 'faq']
      const scrollPosition = window.scrollY + 100 // Offset for header

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i])
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i])
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className="main-header">
      <div className="container">
        <nav className="navigation">
          <div className="nav-logo">
            <a href="#" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>
              <img src={logo} alt="Pixlfy Logo" />
            </a>
          </div>
          <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <ul>
              <li>
                <a
                  href="#home"
                  onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}
                  className={activeSection === 'home' ? 'active' : ''}
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#features"
                  onClick={(e) => { e.preventDefault(); scrollToSection('features'); }}
                  className={activeSection === 'features' ? 'active' : ''}
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  href="#why"
                  onClick={(e) => { e.preventDefault(); scrollToSection('why'); }}
                  className={activeSection === 'why' ? 'active' : ''}
                >
                  Why Choose Us
                </a>
              </li>
              <li>
                <a
                  href="#how-it-works"
                  onClick={(e) => { e.preventDefault(); scrollToSection('how-it-works'); }}
                  className={activeSection === 'how-it-works' ? 'active' : ''}
                >
                  How It Works
                </a>
              </li>
              {/* <li>
                <a 
                  href="#portfolio" 
                  onClick={(e) => { e.preventDefault(); scrollToSection('portfolio'); }}
                  className={activeSection === 'portfolio' ? 'active' : ''}
                >
                  Portfolio
                </a>
              </li> */}
              <li>
                <a
                  href="#faq"
                  onClick={(e) => { e.preventDefault(); scrollToSection('faq'); }}
                  className={activeSection === 'faq' ? 'active' : ''}
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>
          <div className="fa-bar">
            <button onClick={toggleMenu}>
              <span></span>
            </button>
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Header 