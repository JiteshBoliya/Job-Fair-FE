import React from 'react';
import { Briefcase, Globe, Mail, Phone, Camera, Building, Users } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="container footer-container">
        <div className="footer-brand">
          <div className="logo-container">
            {/* <Briefcase className="logo-icon" size={28} /> */}
            <span className="logo-text">BMU<span className="text-gradient">JobFair</span></span>
          </div>
          <div className="footer-content">
            <p className="footer-desc">
              Bridging the gap between world-class talent and innovative companies. The premier destination for career growth.
            </p>
            <div className="social-links">
              <a href="https://bmusurat.ac.in/bmu_website/home/welcome" className="social-link">
                <Globe size={20} />
                <span className="social-text">BhagwanMahavirUniversity</span>
              </a>
              <a href="https://www.facebook.com/BhagwanMahavirUniversity/" className="social-link">
                <Users size={20} />
                <span className="social-text">@BhagwanMahavirUniversity</span>
              </a>
              <a href="https://in.linkedin.com/school/bmusurat/" className="social-link">
                <Building size={20} />
                <span className="social-text">@bmusurat</span>
              </a>
              <a href="https://www.instagram.com/bhagwanmahaviruniversity" className="social-link">
                <Camera size={20} />
                <span className="social-text">@bhagwanmahaviruniversity</span>
              </a>
              <a href="mailto:admin@bmusurat.ac.in" className="social-link">
                <Mail size={20} />
                <span className="social-text">admin@bmusurat.ac.in</span>
              </a>
              <a href="tel:9876543210" className="social-link">
                <Phone size={20} />
                <span className="social-text">9876543210</span>
              </a>
            </div>
          </div>
        </div>

        {/* <div className="footer-links-group">
          <h4 className="footer-heading">For Attendees</h4>
          <a href="#" className="footer-link">Register</a>
          <a href="#" className="footer-link">Schedule</a>
          <a href="#" className="footer-link">Companies</a>
          <a href="#" className="footer-link">FAQ</a>
        </div> */}

        {/* <div className="footer-links-group">
          <h4 className="footer-heading">For Companies</h4>
          <a href="#" className="footer-link">Become a Sponsor</a>
          <a href="#" className="footer-link">Exhibitor Info</a>
          <a href="#" className="footer-link">Talent Search</a>
          <a href="#" className="footer-link">Contact Sales</a>
        </div> */}

        {/* <div className="footer-links-group">
          <h4 className="footer-heading">Legal</h4>
          <a href="#" className="footer-link">Privacy Policy</a>
          <a href="#" className="footer-link">Terms of Service</a>
          <a href="#" className="footer-link">Code of Conduct</a>
        </div> */}
      </div>
      
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} BMU Job Fair. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
