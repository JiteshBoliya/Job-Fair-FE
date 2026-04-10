import React from 'react';
import { Aperture, Hexagon, Triangle, Circle, Square, Cloud, Cpu, Database, Monitor, Smartphone, Tablet } from 'lucide-react';
import './CompanyMarquee.css';

const CompanyMarquee = () => {
  const companies = [
    { name: "Google", icon: Cloud },
    { name: "Figma", icon: Hexagon },
    { name: "GitHub", icon: Database },
    { name: "CodePen", icon: Square },
    { name: "GitLab", icon: Triangle },
    { name: "Slack", icon: Circle },
    { name: "Trello", icon: Monitor },
    { name: "Twitter", icon: Smartphone },
    { name: "Twitch", icon: Tablet },
    { name: "Framer", icon: Cpu },
    { name: "Aperture", icon: Aperture },
  ];

  // Duplicate to make the infinite scroll smooth
  const marqueeItems = [...companies, ...companies];

  return (
    <section className="section-padding marquee-section" id="companies">
      <div className="container">
        <h2 className="marquee-title">Top Tier <span className="text-gradient">Partners</span></h2>
      </div>
      
      <div className="marquee-wrapper">
        <div className="marquee-fade-left"></div>
        <div className="marquee-fade-right"></div>
        
        <div className="marquee-container">
          <div className="marquee-content">
            {marqueeItems.map((company, index) => {
              const Icon = company.icon;
              return (
                <div key={index} className="company-logo glass-panel">
                  <Icon size={32} />
                  <span>{company.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyMarquee;
