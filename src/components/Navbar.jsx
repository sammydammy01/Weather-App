import { NavLink } from 'react-router-dom';
import { CloudSun } from 'lucide-react';
export default function Navbar() {
  return <header className="topbar"><NavLink to="/" className="brand"><span className="brand-mark"><CloudSun size={22}/></span><span>skycast<span className="brand-dot">.</span></span></NavLink>
    <nav aria-label="Main navigation"><NavLink to="/" end>Weather</NavLink><NavLink to="/about">About</NavLink><NavLink to="/contact">Contact</NavLink></nav>
    <span className="live-pill"><i/> LIVE WEATHER</span></header>;
}
