import React from 'react';
import { motion } from 'framer-motion';
import './Colleges.css';

const Colleges = () => {
  const colleges = [
    {
      shortName: "BMCCA",
      longName: "Bhagwan Mahavir College of Computer Application",
      logo: "assets/colleges/bmcca_logo.png"
    },
    {
      shortName: "BMCM",
      longName: "Bhagwan Mahavir College of Management",
      logo: "/assets/colleges/bmcm_logo.png"
    },
    {
      shortName: "BMCET",
      longName: "Bhagwan Mahavir College of Engineering & Technology",
      logo: "/assets/colleges/bmcet_logo.png"
    }
  ];

  return (
    <section className="section-padding colleges-section">
      <div className="container">
        <h2>Collaborating <span className="text-gradient">Institutions</span></h2>
        {/* <p className="section-subtitle">Top talent from the world's most prestigious universities.</p> */}

        <div className="colleges-grid">
          {colleges.map((college, index) => (
            <motion.div
              key={index}
              className="college-card glass-panel"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className="college-logo">
                <img src={college.logo} alt={`${college.shortName} logo`} />
              </div>
              <div className="college-info">
                <h3 className="college-short-name">{college.shortName}</h3>
                <p className="college-long-name">{college.longName}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Colleges;
