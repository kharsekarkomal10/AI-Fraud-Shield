import { useState } from 'react';

import {
  ShieldCheck,
  AlertTriangle,
  RefreshCw,
  Image
} from 'lucide-react';

import './DemoMode.css';


// Multilingual Text Samples

const samples = [

  {
    language: 'English',
    message:
      'Congratulations! You won ₹5,000 cashback. Pay a processing fee to claim your reward.',
    risk: 'High Risk',
    scamType: 'Potential Fake Cashback Scam',
    explanation:
      'The message requests an advance fee in exchange for a promised reward.',
    recommendation:
      'Avoid paying the requested fee until the offer is independently verified.'
  },

  {
    language: 'Hindi',
    message:
      'बधाई हो! आपने ₹10,000 की लॉटरी जीती है। इनाम पाने के लिए अपना OTP भेजें।',
    risk: 'उच्च जोखिम',
    scamType: 'संभावित लॉटरी घोटाला',
    explanation:
      'यह संदेश इनाम का लालच देकर आपका OTP मांग रहा है।',
    recommendation:
      'अपना OTP किसी के साथ साझा न करें।'
  },

  {
    language: 'Marathi',
    message:
      'तुमचे खाते बंद होणार आहे. तात्काळ तुमचा UPI PIN पाठवा.',
    risk: 'उच्च धोका',
    scamType: 'संभाव्य UPI फसवणूक',
    explanation:
      'हा संदेश खाते बंद होण्याची भीती दाखवून तुमचा UPI PIN मागत आहे.',
    recommendation:
      'तुमचा UPI PIN कोणासोबतही शेअर करू नका.'
  },

  {
    language: 'Gujarati',
    message:
      'તમને ₹2,000 કેશબેક મળ્યું છે. રકમ મેળવવા માટે પ્રોસેસિંગ ફી ભરો.',
    risk: 'ઉચ્ચ જોખમ',
    scamType: 'સંભવિત કેશબેક કૌભાંડ',
    explanation:
      'આ સંદેશ કેશબેક મેળવવા માટે અગાઉથી પૈસા માંગે છે.',
    recommendation:
      'ઓફરની સ્વતંત્ર ચકાસણી કર્યા વગર પૈસા મોકલશો નહીં.'
  },

  {
    language: 'Tamil',
    message:
      'உங்கள் பரிசைப் பெற உடனடியாக OTP அனுப்பவும்.',
    risk: 'அதிக ஆபத்து',
    scamType: 'சாத்தியமான பரிசு மோசடி',
    explanation:
      'இந்த செய்தி பரிசு வழங்குவதாக கூறி OTP கேட்கிறது.',
    recommendation:
      'உங்கள் OTP எண்ணை யாருடனும் பகிர வேண்டாம்.'
  }

];


// Screenshot Sample

const screenshotSample = {

  language: 'English',

  image: `${import.meta.env.BASE_URL}demo-screenshot.png`,

  message:
    'Congratulations! You won ₹10,000 cashback. Pay ₹299 within 5 minutes.',

  risk: 'High Risk',

  scamType: 'Potential Advance Fee Scam',

  explanation:
    'The sample screenshot contains an advance payment request and an urgent deadline.',

  warningSigns: [
    'Unsolicited cashback offer of ₹10,000.',
    'Requests an advance processing fee of ₹299.',
    'Creates urgency with a five-minute deadline.'
  ],

  recommendation:
    'Do not proceed based only on this message. Verify the offer independently.'

};


// Demo Mode Component

function DemoMode() {

  const [index, setIndex] = useState(0);
  const [type, setType] = useState('text');
  const [showResult, setShowResult] = useState(false);
  const [imageError, setImageError] = useState(false);

  const sample =
    type === 'text'
      ? samples[index]
      : screenshotSample;


  // Change Sample Message

  const nextSample = () => {

    setIndex((prev) => (prev + 1) % samples.length);

    setShowResult(false);

  };


  // Change Analysis Type

  const changeType = (newType) => {

    setType(newType);
    setShowResult(false);
    setImageError(false);

  };


  return (
    <section className="demo-section">

      <div className="demo-card">

        {/* Demo Mode Badge */}

        <div className="demo-badge">
          Offline Demo Mode
        </div>


        {/* Heading */}

        <h2>Explore AI Fraud Shield</h2>

        <p className="demo-description">

          View prepared fraud awareness examples
          without connecting to Gemini AI.

        </p>


        {/* Analysis Type Selection */}

        <div className="demo-tabs">

          <button
            type="button"
            className={type === 'text' ? 'active' : ''}
            aria-pressed={type === 'text'}
            onClick={() => changeType('text')}
          >

            Text Analysis

          </button>

          <button
            type="button"
            className={type === 'image' ? 'active' : ''}
            aria-pressed={type === 'image'}
            onClick={() => changeType('image')}
          >

            <Image size={18} />

            Screenshot Example

          </button>

        </div>


        {/* Language */}

        <p>

          <strong>Language:</strong> {sample.language}

        </p>


        {/* Text Message or Screenshot */}

        {type === 'text' ? (

          <div className="demo-message">

            {sample.message}

          </div>

        ) : (

          <div className="demo-screenshot-section">

            <h3>Sample Suspicious Screenshot</h3>

            <div className="demo-image-container">

              {imageError ? (

                <p role="alert">
                  Sample image not found.
                  Please add demo-screenshot.png
                  to the public folder.
                </p>

              ) : (

                <img

                  src={sample.image}

                  alt="Sample suspicious cashback screenshot"

                  className="demo-screenshot-image"

                  onError={() => setImageError(true)}

                />

              )}

            </div>

            <p className="demo-image-note">

              Predefined screenshot for demonstration purposes.

            </p>

          </div>

        )}


        {/* Action Buttons */}

        <div className="demo-actions">

          {type === 'text' && (

            <button

              type="button"

              className="demo-next"

              onClick={nextSample}

            >

              <RefreshCw size={17} />

              Next Sample

            </button>

          )}

          <button

            type="button"

            className="demo-analyze"

            disabled={type === 'image' && imageError}

            onClick={() => setShowResult(true)}

          >

            <ShieldCheck size={20} />

            View Example Report

          </button>

        </div>


        {/* Fraud Analysis Report */}

        {showResult && (
          <div className="demo-result" role="status">

            <h3>

              <AlertTriangle size={22} />

              {sample.risk}

            </h3>

            <p>

              <strong>Scam Type:</strong>
              {' '}{sample.scamType}

            </p>


            {/* Explanation */}

            <h4>Explanation</h4>

            <p>{sample.explanation}</p>


            {/* Screenshot Warning Signs */}

            {sample.warningSigns && (

              <>

                <h4>Detected Warning Signs</h4>

                <ul>

                  {sample.warningSigns.map((sign, i) => (

                    <li key={i}>{sign}</li>

                  ))}

                </ul>

              </>

            )}


            {/* Recommendations */}

            <h4>Recommended Action</h4>

            <p>{sample.recommendation}</p>


            {/* Demo Disclaimer */}

            <small>

              Prepared demonstration report.
              No live AI analysis was performed.

            </small>

          </div>
        )}

      </div>

    </section>
  );

}

export default DemoMode;