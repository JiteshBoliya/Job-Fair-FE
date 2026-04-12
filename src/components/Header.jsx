import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Briefcase, ChevronDown } from 'lucide-react';
import './Header.css';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [registerDropdownOpen, setRegisterDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'scrolled glass-panel' : ''}`}>
      <div className="container header-container">
        <div className="logo-container">
          <Link to="/" className="logo-link">
            {/* <Briefcase className="logo-icon" size={32} /> */}
            <span className="logo-text">BMU<span className="text-gradient">JobFair</span></span>
          </Link>
        </div>

        <nav className="desktop-nav">
          <a href="#about" className="nav-link">About</a>
          <a href="#stats" className="nav-link">Stats</a>
          <a href="#schedule" className="nav-link">Schedule</a>
          <a href="#companies" className="nav-link">Companies</a>
        </nav>

        <div className="header-actions">
          <div className="register-dropdown">
            <button 
              className="btn-primary glow-blue register-btn"
              onClick={() => setRegisterDropdownOpen(!registerDropdownOpen)}
            >
              Register Now <ChevronDown size={16} />
            </button>
            {registerDropdownOpen && (
              <div className="dropdown-menu glass-panel">
                <Link to="/student-registration" className="dropdown-item" onClick={() => setRegisterDropdownOpen(false)}>
                  Student Registration
                </Link>
                <Link to="/company-registration" className="dropdown-item" onClick={() => setRegisterDropdownOpen(false)}>
                  Company Registration
                </Link>
              </div>
            )}
          </div>
          <button 
            className="mobile-menu-btn" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-nav glass-panel">
          <a href="#about" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>About</a>
          <a href="#stats" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>Stats</a>
          <a href="#schedule" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>Schedule</a>
          <a href="#companies" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>Companies</a>
          <div className="mobile-register">
            <Link to="/student-registration" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>
              Student Registration
            </Link>
            <Link to="/company-registration" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>
              Company Registration
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
