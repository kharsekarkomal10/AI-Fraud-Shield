const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

const fraudRoutes = require('./routes/fraudRoutes');

// Load Environment Variables

dotenv.config();

// Initialize Express

const app = express();

// Middleware

app.use(cors({
    origin: 'http://localhost:5173'
}));

app.use(express.json({
    limit: '50kb'
}));

// Home Route

app.get('/', (req, res) => {

    res.send('AI Fraud Shield Backend is Running!');

});

// Health Check

app.get('/api/health', (req, res) => {

    res.json({
        success: true,
        message: 'AI Fraud Shield API is working'
    });

});

// Fraud Analysis Routes

app.use('/api/fraud', fraudRoutes);

// Server Port

const PORT = process.env.PORT || 5000;

// Start Server

app.listen(PORT, '127.0.0.1', () => {

    console.log(
        `Server is running on http://localhost:${PORT}`
    );

});