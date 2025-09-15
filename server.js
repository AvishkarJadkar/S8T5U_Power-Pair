// Marathi Learning Platform - Backend Server
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const path = require('path');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');

// Database imports
const db = require('./config/database');
const User = require('./models/User');
const Progress = require('./models/Progress');
const Quiz = require('./models/Quiz');
const Achievement = require('./models/Achievement');
const Community = require('./models/Community');

// Middleware imports
const authMiddleware = require('./middleware/auth');
const validateMiddleware = require('./middleware/validation');

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet({
    contentSecurityPolicy: false // Allow inline scripts for development
}));
app.use(compression());
app.use(morgan('combined'));

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: 'Too many requests from this IP, please try again later.'
});
app.use('/api/', limiter);

// Body parsing middleware
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// CORS configuration
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true
}));

// Static files
app.use(express.static('public'));
app.use('/uploads', express.static('uploads'));

// File upload configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 10 * 1024 * 1024 // 10MB limit
    },
    fileFilter: (req, file, cb) => {
        const allowedTypes = /jpeg|jpg|png|gif|mp3|wav|ogg|webm/;
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypes.test(file.mimetype);

        if (mimetype && extname) {
            return cb(null, true);
        } else {
            cb(new Error('Invalid file type. Only images and audio files are allowed.'));
        }
    }
});

// ======================
// AUTHENTICATION ROUTES
// ======================

// User Registration
app.post('/api/auth/register', validateMiddleware.validateRegistration, async (req, res) => {
    try {
        const { username, email, password, fullName } = req.body;

        // Check if user already exists
        const existingUser = await User.findByEmail(email);
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'User with this email already exists'
            });
        }

        // Check username availability
        const existingUsername = await User.findByUsername(username);
        if (existingUsername) {
            return res.status(400).json({
                success: false,
                message: 'Username is already taken'
            });
        }

        // Create new user
        const hashedPassword = await bcrypt.hash(password, 12);
        const userId = await User.create({
            username,
            email,
            password: hashedPassword,
            fullName,
            createdAt: new Date()
        });

        // Initialize user progress
        await Progress.initializeUserProgress(userId);

        // Generate JWT token
        const token = jwt.sign(
            { userId, username, email },
            process.env.JWT_SECRET || 'marathi-learning-secret',
            { expiresIn: '7d' }
        );

        res.status(201).json({
            success: true,
            message: 'User created successfully',
            token,
            user: {
                id: userId,
                username,
                email,
                fullName
            }
        });

    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error during registration'
        });
    }
});

// User Login
app.post('/api/auth/login', validateMiddleware.validateLogin, async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user
        const user = await User.findByEmail(email);
        if (!user) {
            return res.status(400).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        // Verify password
        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) {
            return res.status(400).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        // Update last login
        await User.updateLastLogin(user.id);

        // Generate JWT token
        const token = jwt.sign(
            { userId: user.id, username: user.username, email: user.email },
            process.env.JWT_SECRET || 'marathi-learning-secret',
            { expiresIn: '7d' }
        );

        res.json({
            success: true,
            token,
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                fullName: user.fullName
            }
        });

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error during login'
        });
    }
});

// Token verification
app.get('/api/auth/verify', authMiddleware, (req, res) => {
    res.json({
        success: true,
        user: req.user
    });
});

// ==================
// PROGRESS ROUTES
// ==================

// Get user progress
app.get('/api/progress', authMiddleware, async (req, res) => {
    try {
        const progress = await Progress.findByUserId(req.user.userId);
        res.json({
            success: true,
            progress
        });
    } catch (error) {
        console.error('Get progress error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching progress'
        });
    }
});

// Update user progress
app.put('/api/progress', authMiddleware, async (req, res) => {
    try {
        const { progressData } = req.body;
        
        await Progress.updateProgress(req.user.userId, progressData);
        
        res.json({
            success: true,
            message: 'Progress updated successfully'
        });
    } catch (error) {
        console.error('Update progress error:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating progress'
        });
    }
});

// Mark phrase as completed
app.post('/api/progress/phrase/:phraseId', authMiddleware, async (req, res) => {
    try {
        const { phraseId } = req.params;
        
        await Progress.markPhraseComplete(req.user.userId, phraseId);
        
        // Award points
        await Progress.addPoints(req.user.userId, 10);
        
        res.json({
            success: true,
            message: 'Phrase marked as completed'
        });
    } catch (error) {
        console.error('Mark phrase error:', error);
        res.status(500).json({
            success: false,
            message: 'Error marking phrase as completed'
        });
    }
});

// =============
// QUIZ ROUTES
// =