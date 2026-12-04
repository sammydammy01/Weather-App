import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';

export default function App() {
  const [unit, setUnit] = useState(() => localStorage.getItem('skycast-unit') || 'C');
  useEffect(() => { localStorage.setItem('skycast-unit', unit); }, [unit]);
  return <div className="app-shell"><Navbar /><main className="main-content"><Routes>
    <Route path="/" element={<Home unit={unit} setUnit={setUnit} />} />
    <Route path="/about" element={<About />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="*" element={<Home unit={unit} setUnit={setUnit} />} />
  </Routes></main><footer>© {new Date().getFullYear()} SkyCast <span>Weather, made clear.</span></footer></div>;
}
