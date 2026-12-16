const {
    analyzeFraud
} = require('../services/geminiService');


// ==========================================
// SUPPORTED LANGUAGES
// ==========================================

const supportedLanguages = [
    'English',
    'Hindi',
    'Marathi',
    'Gujarati',
    'Tamil'
];


// ==========================================
// CHECK AI CONFIGURATION
// ==========================================

const checkAIConfiguration = () => {

    if (!process.env.GEMINI_API_KEY) {

        throw new Error('Gemini API key is missing');

    }

    if (!process.env.GEMINI_MODEL) {

        throw new Error('Gemini model is missing');

    }

};


// ==========================================
// IMPROVED AI ERROR HANDLING
// ==========================================

const handleAIError = (error, res, analysisType) => {

    const safeMessage = String(error.message || '')
        .replaceAll(
            process.env.GEMINI_API_KEY || '__NO_KEY__',
            '[REDACTED]'
        );

    const status = Number(
        error.status || error.code
    );

    let errorMessage =
        'AI analysis failed. Please try again.';

    let responseStatus = 502;


    // API Usage Limit

    if (status === 429) {

        responseStatus = 429;

        errorMessage =
            'Gemini API usage limit reached. Please wait before trying again.';

    }


    // High Server Demand

    else if (status === 503) {

        responseStatus = 503;

        errorMessage =
            'Gemini AI is experiencing high demand. Please try again later.';

    }


    // Authentication or Permission Error

    else if (status === 401 || status === 403) {

        errorMessage =
            'Gemini API access denied. Please check your API configuration.';

    }


    // Model Not Found

    else if (status === 404) {

        errorMessage =
            'The selected Gemini model is unavailable.';

    }


    // Invalid Request

    else if (status === 400) {

        errorMessage =
            'Gemini rejected the request. Please check the AI configuration.';

    }


    // Request Timeout

    else if (

        status === 504 ||

        error.name === 'AbortError' ||

        error.name === 'TimeoutError' ||

        error.name === 'RequestTimeoutError'

    ) {

        responseStatus = 504;

        errorMessage =
            'Gemini took too long to respond. Please try again.';

    }


    // Missing Configuration

    else if (

        safeMessage === 'Gemini API key is missing' ||

        safeMessage === 'Gemini model is missing'

    ) {

        responseStatus = 500;

        errorMessage =
            'AI service configuration is incomplete.';

    }


    // Detailed Backend Error Logging

    console.error('========== GEMINI ERROR ==========');

    console.error('Analysis Type:', analysisType);

    console.error('Error Name:', error.name);

    console.error(
        'Error Status:',
        error.status || 'Unknown'
    );

    console.error(
        'Error Code:',
        error.code || 'Unknown'
    );

    console.error('Error Message:', safeMessage);

    console.error('==================================');


    // Send Specific Error to Frontend

    return res.status(responseStatus).json({

        success: false,

        message: errorMessage

    });

};


// ==========================================
// 1. ANALYZE SUSPICIOUS TEXT MESSAGE
// ==========================================

const analyzeMessage = async (req, res) => {

    try {

        const {
            message,
            language = 'English'
        } = req.body || {};


        // Validate Message

        if (

            typeof message !== 'string' ||

            !message.trim()

        ) {

            return res.status(400).json({

                success: false,

                message: 'Please enter a suspicious message'

            });

        }


        // Validate Message Length

        if (message.length > 2000) {

            return res.status(400).json({

                success: false,

                message:
                    'Message cannot exceed 2000 characters'

            });

        }


        // Validate Language

        if (!supportedLanguages.includes(language)) {

            return res.status(400).json({

                success: false,

                message: 'Unsupported language'

            });

        }


        // Check Gemini Configuration

        checkAIConfiguration();


        // Start AI Analysis

        console.log('Starting text AI analysis...');

        console.log('Requested language:', language);

        console.log(
            'Selected model:',
            process.env.GEMINI_MODEL
        );


        // Analyze Message Using Gemini

        const report = await analyzeFraud({

            message: message,

            language: language

        });


        // Return Analysis Report

        console.log(
            'Text AI analysis completed successfully'
        );

        return res.status(200).json({

            ...report,

            success: true,

            analysisType: 'gemini-ai',

            requestedLanguage: language

        });

    } catch (error) {

        return handleAIError(

            error,

            res,

            'Text Analysis'

        );

    }

};


// ==========================================
// 2. ANALYZE SCREENSHOT DIRECTLY
// ==========================================

const analyzeScreenshot = async (req, res) => {

    try {

        const {
            language = 'English'
        } = req.body || {};


        // Validate Uploaded Screenshot

        if (!req.file) {

            return res.status(400).json({

                success: false,

                message: 'Please upload a valid screenshot'

            });

        }


        // Validate Language

        if (!supportedLanguages.includes(language)) {

            return res.status(400).json({

                success: false,

                message: 'Unsupported language'

            });

        }


        // Validate Screenshot Size

        if (req.file.size > 5 * 1024 * 1024) {

            return res.status(400).json({

                success: false,

                message:
                    'Screenshot size must be below 5 MB'

            });

        }


        // Validate Image Buffer

        const buffer = req.file.buffer;

        if (!Buffer.isBuffer(buffer)) {

            return res.status(400).json({

                success: false,

                message: 'Invalid image data'

            });

        }


        // Validate PNG File

        const isPNG =

            req.file.mimetype === 'image/png' &&

            buffer.subarray(0, 8).equals(

                Buffer.from(
                    '89504e470d0a1a0a',
                    'hex'
                )

            );


        // Validate JPEG File

        const isJPEG =

            req.file.mimetype === 'image/jpeg' &&

            buffer.subarray(0, 3).equals(

                Buffer.from('ffd8ff', 'hex')

            );


        // Validate WebP File

        const isWebP =

            req.file.mimetype === 'image/webp' &&

            buffer.toString(
                'ascii', 0, 4
            ) === 'RIFF' &&

            buffer.toString(
                'ascii', 8, 12
            ) === 'WEBP';


        // Reject Invalid Images

        if (!isPNG && !isJPEG && !isWebP) {

            return res.status(400).json({

                success: false,

                message: 'Invalid image format'

            });

        }


        // Check Gemini Configuration

        checkAIConfiguration();


        // Start Screenshot Analysis

        console.log('Starting screenshot AI analysis...');

        console.log('Requested language:', language);

        console.log(
            'Image type:',
            req.file.mimetype
        );

        console.log(
            'Selected model:',
            process.env.GEMINI_MODEL
        );


        // Analyze Screenshot Directly Using Gemini Vision

        const report = await analyzeFraud({

            language: language,

            image: req.file

        });


        // Return Screenshot Analysis Report

        console.log(
            'Screenshot AI analysis completed successfully'
        );

        return res.status(200).json({

            ...report,

            success: true,

            analysisType: 'gemini-vision',

            requestedLanguage: language

        });

    } catch (error) {

        return handleAIError(

            error,

            res,

            'Screenshot Analysis'

        );

    }

};


// ==========================================
// EXPORT CONTROLLER FUNCTIONS
// ==========================================

module.exports = {

    analyzeMessage,

    analyzeScreenshot

};