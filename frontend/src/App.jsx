import { useState } from 'react';

import {
  Sparkles,
  PlayCircle
} from 'lucide-react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FraudChecker from './components/FraudChecker';
import DemoMode from './components/DemoMode';
import HowItWorks from './components/HowItWorks';
import ScamAwareness from './components/ScamAwareness';
import Footer from './components/Footer';

import './App.css';

function App() {

  const [mode, setMode] = useState('live');

  return (
    <div>

      {/* Navigation Bar */}

      <Navbar />

      <main id="home">

        {/* Hero Section */}

        <Hero />

        {/* Fraud Analysis Section */}

        <section id="checker">

          {/* Mode Selection */}

          <div className="mode-container">

            <h2>Choose Analysis Mode</h2>

            <div className="mode-switch">

              <button
                className={`mode-btn ${
                  mode === 'live' ? 'mode-active' : ''
                }`}
                aria-pressed={mode === 'live'}
                onClick={() => setMode('live')}
              >
                <Sparkles size={20} />
                Live AI Mode
              </button>

              <button
                className={`mode-btn ${
                  mode === 'demo' ? 'mode-active' : ''
                }`}
                aria-pressed={mode === 'demo'}
                onClick={() => setMode('demo')}
              >
                <PlayCircle size={20} />
                Demo Mode
              </button>

            </div>

            <p className="mode-description">

              {mode === 'live'
                ? 'Analyze messages and screenshots using Gemini AI.'
                : 'Explore prepared example reports without API requests.'}

            </p>

          </div>

          {/* Display Selected Mode */}

          {mode === 'live' ? (
            <FraudChecker />
          ) : (
            <DemoMode />
          )}

        </section>

        {/* How It Works Section */}

        <HowItWorks />

        {/* Scam Awareness and Safety Tips */}

        <ScamAwareness />

      </main>

      {/* Footer Section */}

      <Footer />

    </div>
  );
}

export default App;