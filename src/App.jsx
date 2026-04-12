import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Timeline from './components/Timeline';
import CompanyMarquee from './components/CompanyMarquee';
import Colleges from './components/Colleges';
import Fields from './components/Fields';
import Footer from './components/Footer';
import StudentRegistration from './components/StudentRegistration';
import CompanyRegistration from './components/CompanyRegistration';
import './App.css';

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

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/student-registration" element={<StudentRegistration />} />
        <Route path="/company-registration" element={<CompanyRegistration />} />
      </Routes>
    </Router>
  );
}

export default App;
