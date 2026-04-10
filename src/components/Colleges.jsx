import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import './Colleges.css';

const Colleges = () => {
  const colleges = [
    "Bhagwan Mahavir College of Computer Apllication",
    "Bhagwan Mahavir College of Management",
    "Bhagwan Mahavir College of Engineering",
  ];

  return (
    <section className="section-padding colleges-section">
      <div className="container">
        <h2>Collaborating <span className="text-gradient">Institutions</span></h2>
        <p className="section-subtitle">Top talent from the world's most prestigious universities.</p>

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
              <GraduationCap className="college-icon" size={32} />
              <h3 className="college-name">{college}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Colleges;
