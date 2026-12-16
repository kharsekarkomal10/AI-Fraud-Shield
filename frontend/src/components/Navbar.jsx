import { ShieldCheck, ArrowRight } from 'lucide-react';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">

      <a href="#home" className="navbar-logo">
        <div className="logo-icon">
          <ShieldCheck size={28} />
        </div>

        <div className="logo-text">
          <h2>AI Fraud Shield</h2>
          <span>AI-powered payment protection</span>
        </div>
      </a>

      <div className="nav-links">
        <a href="#home" className="active">Home</a>
        <a href="#checker">Fraud Checker</a>
        <a href="#safety">Safety Tips</a>
      </div>

      <a href="#checker" className="check-btn">
        Check Now <ArrowRight size={17} />
      </a>

    </nav>
  );
}

export default Navbar;