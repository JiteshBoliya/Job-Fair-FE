import React from 'react';
import { motion } from 'framer-motion';
import { Users, Building2, Briefcase, Award } from 'lucide-react';
import './Stats.css';

const StatCard = ({ icon: Icon, number, label, delay }) => (
  <motion.div 
    className="stat-card glass-panel"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
  >
    <div className="stat-icon-wrapper">
      <Icon className="stat-icon" size={24} />
    </div>
    <div className="stat-number">{number}</div>
    <div className="stat-label">{label}</div>
  </motion.div>
);

const Stats = () => {
  const stats = [
    { icon: Building2, number: "500+", label: "Companies", delay: 0 },
    { icon: Briefcase, number: "10,000+", label: "Open Roles", delay: 0.1 },
    { icon: Users, number: "50,000+", label: "Attendees expected", delay: 0.2 },
    { icon: Award, number: "25+", label: "Workshops", delay: 0.3 }
  ];

  return (
    <section className="section-padding stats-section" id="stats">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, idx) => (
            <StatCard key={idx} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
