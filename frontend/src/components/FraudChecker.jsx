import { useState } from 'react';

import {
  ShieldCheck,
  Trash2,
  LockKeyhole,
  Languages,
  RefreshCw,
  LoaderCircle,
  AlertTriangle
} from 'lucide-react';

import RiskResult from './RiskResult';
import ScreenshotScanner from './ScreenshotScanner';

import {
  analyzeTextMessage,
  analyzeScreenshot
} from '../services/fraudApi';

import './FraudChecker.css';

function FraudChecker() {

  // State Management

  const [message, setMessage] = useState('');
  const [result, setResult] = useState(null);
  const [language, setLanguage] = useState('English');
  const [sampleIndex, setSampleIndex] = useState(0);
  const [loading, setLoading] = useState(null);
  const [error, setError] = useState('');
  const [fileName, setFileName] = useState('');


  // Supported Languages

  const languages = [
    { value: 'English', label: 'English' },
    { value: 'Hindi', label: 'हिंदी (Hindi)' },
    { value: 'Marathi', label: 'मराठी (Marathi)' },
    { value: 'Gujarati', label: 'ગુજરાતી (Gujarati)' },
    { value: 'Tamil', label: 'தமிழ் (Tamil)' }
  ];


  // Multilingual Sample Messages

  const sampleMessages = [

    {
      language: 'English',
      text: 'Congratulations! You won ₹5,000 cashback. Pay a processing fee to claim your reward.'
    },

    {
      language: 'Hindi',
      text: 'बधाई हो! आपने ₹10,000 की लॉटरी जीती है। इनाम पाने के लिए अपना OTP भेजें।'
    },

    {
      language: 'Marathi',
      text: 'तुमचे खाते बंद होणार आहे. तात्काळ तुमचा UPI PIN पाठवा.'
    },

    {
      language: 'Gujarati',
      text: 'તમને ₹2,000 કેશબેક મળ્યું છે. રકમ મેળવવા માટે પ્રોસેસિંગ ફી ભરો.'
    },

    {
      language: 'Tamil',
      text: 'உங்கள் பரிசைப் பெற உடனடியாக OTP அனுப்பவும்.'
    },

    {
      language: 'English',
      text: 'Urgent! Your payment account will be suspended. Share your OTP to verify your account.'
    },

    {
      language: 'Hindi',
      text: 'आपको ₹5,000 कैशबैक मिला है। इनाम पाने के लिए प्रोसेसिंग फीस जमा करें।'
    },

    {
      language: 'Marathi',
      text: 'अभिनंदन! तुम्हाला ₹3,000 कॅशबॅक मिळाला आहे. रक्कम मिळवण्यासाठी प्रक्रिया शुल्क भरा.'
    }

  ];


  // Dynamic Sample Messages

  const handleSampleMessage = () => {

    if (loading) return;

    const sample = sampleMessages[sampleIndex];

    setMessage(sample.text);
    setLanguage(sample.language);
    setResult(null);
    setError('');
    setFileName('');

    setSampleIndex(
      (prevIndex) =>
        (prevIndex + 1) % sampleMessages.length
    );

  };


  // Actual AI Text Analysis

  const analyzeMessage = async () => {

    if (!message.trim() || loading) return;

    setLoading('text');
    setError('');
    setResult(null);
    setFileName('');

    try {

      const data = await analyzeTextMessage(
        message.trim(),
        language
      );

      if (!data || data.success === false) {
        throw new Error(
          data?.message || 'Unable to analyze message'
        );
      }

      setResult(data);

    } catch (err) {

      setError(
        err.message || 'Unable to analyze message'
      );

    } finally {

      setLoading(null);

    }

  };


  // Direct AI Screenshot Analysis

  const handleScreenshotAnalysis = async (file) => {

    if (!file || loading) return;

    setLoading('image');
    setError('');
    setResult(null);
    setFileName(file.name);
    setMessage('');

    try {

      const data = await analyzeScreenshot(
        file,
        language
      );

      if (!data || data.success === false) {
        throw new Error(
          data?.message || 'Unable to analyze screenshot'
        );
      }

      setResult(data);

    } catch (err) {

      setError(
        err.message || 'Unable to analyze screenshot'
      );

    } finally {

      setLoading(null);

    }

  };


  // Screenshot Validation Error

  const handleScreenshotError = (errorMessage) => {

    setError(errorMessage);
    setResult(null);
    setFileName('');

  };


  // Clear Everything

  const clearMessage = () => {

    setMessage('');
    setResult(null);
    setError('');
    setFileName('');

  };


  return (
    <section className="checker-section">

      {/* Section Heading */}

      <div className="checker-heading">

        <h2>Check Before You Pay</h2>

        <p>
          Analyze suspicious messages and screenshots
          using multilingual AI-powered fraud analysis.
        </p>

      </div>


      <div className="checker-card">

        {/* Language Selection */}

        <div className="language-section">

          <label
            htmlFor="analysis-language"
            className="language-label"
          >

            <Languages size={21} />

            Preferred Analysis Language

          </label>

          <select
            id="analysis-language"
            className="language-select"
            value={language}
            disabled={!!loading}
            onChange={(e) => {

              setLanguage(e.target.value);
              setResult(null);
              setError('');
              setFileName('');

            }}
          >

            {languages.map((lang) => (

              <option
                key={lang.value}
                value={lang.value}
              >
                {lang.label}
              </option>

            ))}

          </select>

          <p className="language-note">

            Select your preferred language before
            analyzing a message or uploading a screenshot.

          </p>

        </div>


        {/* Direct Screenshot Analysis */}

        <ScreenshotScanner

          onScan={handleScreenshotAnalysis}

          onError={handleScreenshotError}

          loading={loading === 'image'}

          disabled={!!loading}

          fileName={fileName}

        />


        {/* Manual Text Input */}

        <label htmlFor="sus-message">

          Enter Suspicious Message

        </label>

        <textarea

          id="sus-message"

          placeholder="Paste a sample suspicious message here..."

          value={message}

          maxLength={2000}

          disabled={!!loading}

          onChange={(e) => {

            setMessage(e.target.value);
            setResult(null);
            setError('');
            setFileName('');

          }}

        />


        {/* Sample Message Button */}

        <div className="checker-options">

          <button

            type="button"

            className="sample-btn"

            onClick={handleSampleMessage}

            disabled={!!loading}

          >

            <RefreshCw size={15} />

            Try Sample Message

          </button>

          <span>{message.length}/2000</span>

        </div>


        {/* Action Buttons */}

        <div className="checker-actions">

          <button

            type="button"

            className="analyze-btn"

            onClick={analyzeMessage}

            disabled={!message.trim() || !!loading}

          >

            {loading === 'text' ? (

              <>

                <LoaderCircle
                  size={20}
                  className="scanner-loading"
                />

                Analyzing Message...

              </>

            ) : (

              <>

                <ShieldCheck size={20} />

                Analyze Message

              </>

            )}

          </button>


          <button

            type="button"

            className="clear-btn"

            onClick={clearMessage}

            disabled={!!loading}

          >

            <Trash2 size={18} />

            Clear

          </button>

        </div>


        {/* Loading Message */}

        {loading && (

          <div className="analysis-loading" role="status">

            <LoaderCircle
              size={20}
              className="scanner-loading"
            />

            {loading === 'image'
              ? 'Gemini AI is analyzing your screenshot. Please wait...'
              : 'Gemini AI is analyzing your message. Please wait...'}

          </div>

        )}


        {/* Error Message */}

        {error && (

          <div className="analysis-error" role="alert">

            <div className="analysis-error-heading">

              <AlertTriangle size={20} />

              <strong>Analysis Unavailable</strong>

            </div>

            <p>{error}</p>

            <p className="demo-suggestion">

              If the AI service is temporarily unavailable,
              select Demo Mode above to explore prepared
              example reports.

            </p>

          </div>

        )}


        {/* Actual AI Analysis Report */}

        <div role="status">

          {result && (

            <RiskResult result={result} />

          )}

        </div>


        {/* Privacy Note */}

        <div className="privacy-note">

          <LockKeyhole size={16} />

          Use synthetic or redacted samples only.
          Submissions are sent to the Gemini AI service.

        </div>

      </div>

    </section>
  );

}

export default FraudChecker;