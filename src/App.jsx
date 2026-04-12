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
import HomePage from './pages/HomePage';
import StudentRegistration from './pages/StudentRegistration';
import CompanyRegistration from './pages/CompanyRegistration';
import AdminPanel from './pages/AdminPanel';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/student-registration" element={<StudentRegistration />} />
        <Route path="/company-registration" element={<CompanyRegistration />} />
        <Route path="/admin" element={<AdminPanel />} />
      </Routes>
    </Router>
  );
}

export default App;
