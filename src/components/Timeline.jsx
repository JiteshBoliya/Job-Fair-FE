import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin } from 'lucide-react';
import './Timeline.css';

const TimelineItem = ({ time, title, description, isLeft, index }) => {
  return (
    <motion.div 
      className={`timeline-item ${isLeft ? 'left' : 'right'}`}
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
    >
      <div className="timeline-content glass-panel">
        <div className="timeline-time">
          <Clock size={16} /> {time}
        </div>
        <h3 className="timeline-title">{title}</h3>
        <p className="timeline-desc">{description}</p>
        <div className="timeline-pin">
          <div className="pin-dot"></div>
        </div>
      </div>
    </motion.div>
  );
};

const Timeline = () => {
  const schedule = [
    { time: "09:00 AM", title: "Registration & Breakfast", description: "Grab your badge and enjoy a complimentary breakfast." },
    { time: "10:00 AM", title: "Opening Keynote", description: "Welcome address by industry leaders to kick off the fair." },
    { time: "11:00 AM", title: "Networking Session 1", description: "First round of networking with top tier companies." },
    { time: "01:00 PM", title: "Lunch Break", description: "Catered lunch break with casual networking opportunities." },
    { time: "02:30 PM", title: "Expert Workshops", description: "Skill-building workshops covering various tech, marketing, and design fields." },
    { time: "04:30 PM", title: "Closing Remarks & Awards", description: "Wrapping up the event with awards and final notes." }
  ];

  return (
    <section className="section-padding timeline-section" id="schedule">
      <div className="container">
        <h2>Event <span className="text-gradient">Timeline</span></h2>
        
        <div className="timeline-container">
          <div className="timeline-line"></div>
          {schedule.map((item, index) => (
            <TimelineItem 
              key={index}
              time={item.time}
              title={item.title}
              description={item.description}
              isLeft={index % 2 === 0}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
