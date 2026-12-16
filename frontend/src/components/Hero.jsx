import {
  ShieldCheck,
  ArrowRight,
  AlertTriangle
} from 'lucide-react';

import './Hero.css';

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <h1>
          Think Before You <span>Pay.</span>
        </h1>

        <p className="hero-description">
          Identify suspicious payment requests, understand
          potential risks and make informed payment decisions
          with AI Fraud Shield.
        </p>

        <a href="#checker" className="hero-btn">
          Analyze a Message
          <ArrowRight size={20} />
        </a>

        <div className="hero-trust">
          <ShieldCheck size={20} />
          <span>Privacy-first fraud awareness</span>
        </div>

      </div>

      <div className="hero-preview">

        <div className="preview-card">

          <div className="preview-header">
            <ShieldCheck size={30} />
            <h3>Sample Fraud Analysis</h3>
          </div>

          <div className="sample-message">
            <h4>Suspicious Message</h4>
            <p>
              Congratulations! You won a ₹5,000 cashback.
              Pay a processing fee to claim your reward.
            </p>
          </div>

          <div className="risk-box">

            <div className="risk-heading">
              <AlertTriangle size={24} />
              <h3>High Risk</h3>
            </div>

            <p>
              Unexpected reward and an advance payment request.
            </p>

          </div>

          <p className="preview-disclaimer">
            Illustrative result — not a live AI analysis.
          </p>

        </div>

      </div>

    </section>
  );
}

export default Hero;