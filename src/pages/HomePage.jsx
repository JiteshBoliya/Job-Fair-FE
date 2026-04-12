import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Timeline from '../components/Timeline';
import CompanyMarquee from '../components/CompanyMarquee';
import Colleges from '../components/Colleges';
import Fields from '../components/Fields';
import Footer from '../components/Footer';

function HomePage() {
  return (
    <div className="app-container">
      <Header />
      <main>
        <Hero />
        <Stats />
        <CompanyMarquee />
        {/* <Timeline /> */}
        <Colleges />
        <Fields />
      </main>
      <Footer />
    </div>
  );
}

export default HomePage;
