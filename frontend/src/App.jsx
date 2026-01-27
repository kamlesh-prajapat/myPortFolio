import React from 'react';
import {  BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contects';
import Home from './components/Home';
import Education from './components/Education';
import Experience from './components/Experience';
import KnownTechnologies from './components/KnownTechnologies';
const App = () => {
  return (
     <BrowserRouter>
      <Navbar />
      <div className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/education" element={<Education />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/knownTechnologies" element={<KnownTechnologies />} />
        </Routes>
      </div>
      <Footer />
    </BrowserRouter>
  );
};

export default App;
