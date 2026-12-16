const express = require('express');
const multer = require('multer');

const {
    analyzeMessage,
    analyzeScreenshot
} = require('../controllers/fraudController');

const router = express.Router();


// ==========================================
// SCREENSHOT UPLOAD CONFIGURATION
// ==========================================

const upload = multer({

    // Store Screenshot Temporarily in Memory

    storage: multer.memoryStorage(),


    // Upload Limits

    limits: {

        fileSize: 5 * 1024 * 1024,

        files: 1,

        fields: 2,

        parts: 3

    },


    // Validate Image Format

    fileFilter: (req, file, cb) => {

        const allowedTypes = [
            'image/jpeg',
            'image/png',
            'image/webp'
        ];

        if (allowedTypes.includes(file.mimetype)) {

            cb(null, true);

        } else {

            cb(
                new Error(
                    'Only JPG, PNG and WebP images are allowed'
                )
            );

        }

    }

});


// ==========================================
// 1. TEXT ANALYSIS API
// ==========================================

router.post(

    '/analyze',

    analyzeMessage

);


// ==========================================
// 2. SCREENSHOT ANALYSIS API
// ==========================================

router.post(

    '/analyze-image',

    // Handle Screenshot Upload

    (req, res, next) => {

        upload.single('image')(req, res, (error) => {

            if (error) {

                if (error.code === 'LIMIT_FILE_SIZE') {

                    return res.status(400).json({

                        success: false,

                        message: 'Image size must be below 5 MB'

                    });

                }

                return res.status(400).json({

                    success: false,

                    message:
                        'Please upload one valid JPG, PNG or WebP image'

                });

            }

            next();

        });

    },


    // Analyze Image Using Gemini AI

    analyzeScreenshot

);


// Export Routes

module.exports = router;