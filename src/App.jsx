import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Eras from './pages/Eras';
import MangitDynasty from './pages/MangitDynasty';
import Figures from './pages/Figures';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/eras" element={<Eras />} />
            <Route path="/mangitlar" element={<MangitDynasty />} />
            <Route path="/figures" element={<Figures />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
