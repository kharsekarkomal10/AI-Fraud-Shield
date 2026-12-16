import { ShieldCheck, Link } from 'lucide-react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* About Website */}

        <div className="footer-about">

          <div className="footer-logo">
            <ShieldCheck size={32} />
            <h2>AI Fraud Shield</h2>
          </div>

          <p>
            Helping users understand suspicious payment
            requests and make informed decisions.
          </p>

        </div>

        {/* Navigation Links */}

        <div className="footer-links">

          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#checker">Fraud Checker</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#safety">Safety Tips</a>

        </div>

        {/* Project Details */}

        <div className="footer-project">

          <h3>About Project</h3>

          <p>Team: Tech Squad</p>

          <p>Paytm Build for India AI Hackathon</p>

          <a
            href="https://github.com/kharsekarkomal10/AI-Fraud-Shield"
            target="_blank"
            rel="noopener noreferrer"
            className="github-link"
          >
            <Link size={18} />
            GitHub Repository
          </a>

        </div>

      </div>

      {/* Footer Bottom */}

      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} AI Fraud Shield.
          Developed by Tech Squad.
        </p>

        <span>
          Independent hackathon prototype for educational
          and fraud awareness purposes.
          Not an official Paytm product.
        </span>

      </div>

    </footer>
  );
}

export default Footer;