import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
  const navigate = useNavigate();

  const handleSecureSpot = () => {
    navigate('/student-registration');
  };
  return (
    <section className="hero-section" id="about">
      <div className="hero-background">
        <div className="glow-orb blue-orb"></div>
        <div className="glow-orb red-orb"></div>
      </div>
      
      <div className="container hero-container">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div >
            <img src="/assets/bmu_logo.png" alt="BMU Logo" />
          </div>
          
          <h1 className="hero-title">
            Unlock your future at the <br />
            <span className="text-gradient">Ultimate Job Fair</span>
          </h1>
          
          <p className="hero-subtitle">
            Connect with top-tier companies, discover exclusive opportunities, and take the next big step in your career journey. The possibilities are endless.
          </p>
          
          <div className="hero-actions">
            <button className="btn-primary glow-blue btn-large" onClick={handleSecureSpot}>
              Secure Your Spot <ArrowRight size={18} />
            </button>
            {/* <button className="btn-secondary glass-panel btn-large">
              View Schedule
            </button> */}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
