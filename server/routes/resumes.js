const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const auth = require('../middleware/auth');
const Resume = require('../models/Resume');

// Ensure uploads directory exists
const uploadDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer storage configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, `${req.user.id}-${Date.now()}${path.extname(file.originalname)}`);
    }
});

// File filter (PDF only)
const fileFilter = (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
        cb(null, true);
    } else {
        cb(new Error('Only PDF files are allowed'), false);
    }
};

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB
    },
    fileFilter: fileFilter
});

// @route   POST api/resumes/upload
// @desc    Upload a resume
// @access  Private
router.post('/upload', [auth, upload.single('resume')], async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, message: 'Please upload a file' });
        }

        const newResume = new Resume({
            user: req.user.id,
            filename: req.file.originalname,
            filepath: req.file.path,
            fileSize: req.file.size
        });

        const resume = await newResume.save();

        res.json({
            success: true,
            msg: 'File uploaded successfully',
            resume: {
                id: resume._id,
                filename: resume.filename,
                uploadDate: resume.uploadDate
            }
        });
    } catch (err) {
        console.error(err.message);
        if (err.message === 'Only PDF files are allowed') {
            return res.status(400).json({ success: false, message: err.message });
        }
        res.status(500).json({ success: false, message: 'Server error during upload' });
    }
}, (error, req, res, next) => {
    // Multer error handling
    if (error instanceof multer.MulterError) {
        if (error.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({ success: false, message: 'File size too large. Max 5MB allowed.' });
        }
        return res.status(400).json({ success: false, message: error.message });
    } else if (error) {
        return res.status(400).json({ success: false, message: error.message });
    }
    next();
});

const { extractTextFromPDF } = require('../services/extractionService');
const { analyzeResume } = require('../services/aiService');

// @route   GET api/resumes/:id/extract
// @desc    Extract text from a resume
// @access  Private
router.get('/:id/extract', auth, async (req, res) => {
    try {
        const resume = await Resume.findById(req.params.id);

        if (!resume) {
            return res.status(404).json({ success: false, message: 'Resume not found' });
        }

        // Verify ownership
        if (resume.user.toString() !== req.user.id) {
            return res.status(401).json({ success: false, message: 'Not authorized' });
        }

        resume.status = 'extracting';
        await resume.save();

        const { text, isScanned } = await extractTextFromPDF(resume.filepath);

        resume.extractedText = text;
        resume.isScanned = isScanned;
        resume.status = 'analyzing';
        await resume.save();

        // 3. AI Analysis
        const analysisData = await analyzeResume(text);

        resume.analysis = analysisData;
        resume.status = 'completed';
        await resume.save();

        console.log('Sending analysis response for resume:', resume._id);
        console.log('Final analysisData being sent to frontend:', analysisData);
        res.json({
            success: true,
            msg: 'Extraction and analysis successful',
            resumeText: text,
            isScanned: isScanned,
            analysis: analysisData
        });
    } catch (err) {
        console.error(err.message);

        // Update status to failed
        try {
            const resume = await Resume.findById(req.params.id);
            if (resume) {
                resume.status = 'failed';
                await resume.save();
            }
        } catch (dbErr) {
            console.error('Failed to update resume status:', dbErr.message);
        }

        res.status(500).json({ success: false, message: err.message || 'Server error during extraction' });
    }
});

module.exports = router;
