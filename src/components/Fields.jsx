import React from 'react';
import { motion } from 'framer-motion';
import { Code, Compass, Database, Lightbulb, Megaphone, Palette, Shield, Zap } from 'lucide-react';
import './Fields.css';

const Fields = () => {
  const fields = [
    { icon: Code, title: "Software Engineering", desc: "Frontend, Backend, Fullstack, Mobile" },
    { icon: Palette, title: "Design", desc: "UI/UX, Product Design, Graphic Design" },
    { icon: Database, title: "Data Science", desc: "Machine Learning, Analytics, Big Data" },
    { icon: Shield, title: "Cybersecurity", desc: "Network Security, Cryptography, Ethical Hacking" },
    { icon: Megaphone, title: "Marketing", desc: "Growth, Digital, Product Marketing" },
    { icon: Lightbulb, title: "Product Management", desc: "Strategy, Execution, Leadership" },
    { icon: Zap, title: "Sales", desc: "B2B, Tech Sales, Account Management" },
    { icon: Compass, title: "Operations", desc: "Logistics, Supply Chain, Business Ops" },
  ];

  return (
    <section className="section-padding fields-section">
      <div className="container">
        <h2>Uncover <span className="text-gradient">Opportunities</span></h2>
        <p className="section-subtitle">Roles spanning across various innovative fields.</p>
        
        <div className="fields-grid">
          {fields.map((field, index) => {
            const Icon = field.icon;
            return (
              <motion.div 
                key={index}
                className="field-card glass-panel"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <div className="field-icon-wrapper">
                  <Icon size={28} />
                </div>
                <div>
                  <h3 className="field-title">{field.title}</h3>
                  <p className="field-desc">{field.desc}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  );
};

export default Fields;
