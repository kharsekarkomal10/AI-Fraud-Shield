import {
  ImageUp,
  ScanText,
  LoaderCircle
} from 'lucide-react';

import './ScreenshotScanner.css';

function ScreenshotScanner({

  onScan,
  onError,
  loading,
  disabled,
  fileName

}) {


  // Handle Screenshot Selection

  const handleImageChange = (e) => {

    const file = e.target.files[0];

    e.target.value = '';

    if (!file || disabled) return;


    // Validate Image Type

    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/webp'
    ];

    if (!allowedTypes.includes(file.type)) {

      onError(
        'Please select a valid JPG, PNG or WebP image.'
      );

      return;

    }


    // Validate Image Size

    if (file.size > 5 * 1024 * 1024) {

      onError(
        'Screenshot size must be below 5 MB.'
      );

      return;

    }


    // Automatically Send Image for AI Analysis

    onScan(file);

  };


  return (
    <div className="screenshot-scanner">

      <h3>

        <ScanText size={22} />

        AI Screenshot Fraud Scanner

      </h3>


      <p className="scanner-description">

        Upload a suspicious screenshot for direct
        AI-powered image analysis.

      </p>


      {/* Screenshot Upload Area */}

      <div className="upload-area">

        {loading ? (

          <LoaderCircle
            size={42}
            className="scanner-loading"
          />

        ) : (

          <ImageUp size={42} />

        )}


        <label htmlFor="screenshot-upload">

          {loading
            ? 'AI Analyzing Screenshot...'
            : 'Select Screenshot'}

        </label>


        <input

          id="screenshot-upload"

          type="file"

          accept="image/jpeg,image/png,image/webp"

          disabled={disabled}

          onChange={handleImageChange}

        />


        <p>

          JPG, PNG or WebP · Maximum 5 MB

        </p>

      </div>


      {/* Selected Image */}

      {fileName && (

        <p className="selected-file">

          Selected: {fileName}

        </p>

      )}


      {/* Loading Animation */}

      {loading && (

        <div className="scan-progress">

          <div className="scan-progress-bar"></div>

        </div>

      )}


      {/* Privacy Information */}

      <p className="scanner-note">

        Selecting a screenshot sends it to Gemini AI
        for analysis. Upload sample or redacted images
        without sensitive information.

      </p>

    </div>
  );

}

export default ScreenshotScanner;