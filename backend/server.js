import express from 'express';
import cors from 'cors';
import { insertContact, insertSubscriber } from './db.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.path}`);
    next();
});

// API Routes

// POST /api/contact - Handle contact form submissions
app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;

    // Validation
    if (!name || typeof name !== 'string' || name.trim().length === 0) {
        return res.status(400).json({ success: false, error: 'Name is required' });
    }
    if (!email || typeof email !== 'string' || !email.includes('@')) {
        return res.status(400).json({ success: false, error: 'Valid email is required' });
    }
    if (!message || typeof message !== 'string' || message.trim().length === 0) {
        return res.status(400).json({ success: false, error: 'Message is required' });
    }

    try {
        insertContact(name.trim(), email.trim(), message.trim());
        res.json({ success: true, data: { message: 'Message sent successfully' } });
    } catch (err) {
        console.error('Contact form error:', err);
        res.status(500).json({ success: false, error: 'Failed to send message' });
    }
});

// POST /api/subscribe - Handle newsletter signups
app.post('/api/subscribe', (req, res) => {
    const { email } = req.body;

    // Validation
    if (!email || typeof email !== 'string' || !email.includes('@')) {
        return res.status(400).json({ success: false, error: 'Valid email is required' });
    }

    try {
        insertSubscriber(email.trim());
        res.json({ success: true, data: { message: 'Subscribed successfully' } });
    } catch (err) {
        // Check for unique constraint violation (duplicate email)
        if (err.code === 'SQLITE_CONSTRAINT' || err.message.includes('UNIQUE')) {
            return res.status(409).json({ success: false, error: 'Email already subscribed' });
        }
        console.error('Newsletter subscription error:', err);
        res.status(500).json({ success: false, error: 'Failed to subscribe' });
    }
});

// Serve static files from frontend directory
app.use(express.static('frontend'));

// Global error handler
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({ success: false, error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
    console.log(`SkyMind server running on port ${PORT}`);
});