const express = require('express');
const multer = require('multer');
const path = require('path');
const Report = require('../models/Report');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads/'));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error('Only image files are allowed'));
  }
});

// Create report
router.post('/', auth, upload.single('photo'), async (req, res) => {
  try {
    const { category, address, location, description } = req.body;
    const parsedAddress = typeof address === 'string' ? JSON.parse(address) : address;
    const parsedLocation = typeof location === 'string' ? JSON.parse(location) : location;

    const report = new Report({
      category,
      address: parsedAddress,
      location: parsedLocation,
      description: description || 'No description provided.',
      photo: req.file ? `/uploads/${req.file.filename}` : '',
      reportedBy: req.user._id,
      reporterEmail: req.user.email
    });

    await report.save();
    res.status(201).json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get user's reports
router.get('/my-reports', auth, async (req, res) => {
  try {
    const { category, status } = req.query;
    const filter = { reportedBy: req.user._id };
    
    if (category && category !== 'all') filter.category = category;
    if (status && status !== 'all') filter.status = status;

    const reports = await Report.find(filter)
      .sort({ createdAt: -1 })
      .populate('reportedBy', 'name email');
    
    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single report
router.get('/:id', auth, async (req, res) => {
  try {
    const report = await Report.findById(req.params.id)
      .populate('reportedBy', 'name email');
    
    if (!report) {
      return res.status(404).json({ message: 'Report not found' });
    }

    // Check if user owns the report or is admin
    if (report.reportedBy._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update report
router.put('/:id', auth, upload.single('photo'), async (req, res) => {
  try {
    const report = await Report.findById(req.params.id);
    
    if (!report) {
      return res.status(404).json({ message: 'Report not found' });
    }

    if (report.reportedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const { category, address, location, description } = req.body;
    if (category) report.category = category;
    if (address) report.address = typeof address === 'string' ? JSON.parse(address) : address;
    if (location) report.location = typeof location === 'string' ? JSON.parse(location) : location;
    if (description !== undefined) report.description = description;
    if (req.file) report.photo = `/uploads/${req.file.filename}`;

    await report.save();
    res.json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete report
router.delete('/:id', auth, async (req, res) => {
  try {
    const report = await Report.findById(req.params.id);
    
    if (!report) {
      return res.status(404).json({ message: 'Report not found' });
    }

    if (report.reportedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }

    await Report.findByIdAndDelete(req.params.id);
    res.json({ message: 'Report deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get analytics
router.get('/analytics/summary', auth, async (req, res) => {
  try {
    const userId = req.user.role === 'admin' ? null : req.user._id;
    const filter = userId ? { reportedBy: userId } : {};

    const totalReports = await Report.countDocuments(filter);
    const openReports = await Report.countDocuments({ ...filter, status: { $in: ['submitted', 'in-progress'] } });
    const closedReports = await Report.countDocuments({ ...filter, status: { $in: ['resolved', 'closed'] } });

    const reportsByStatus = await Report.aggregate([
      { $match: filter },
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    const reportsByCategory = await Report.aggregate([
      { $match: filter },
      { $group: { _id: '$category', count: { $sum: 1 } } }
    ]);

    res.json({
      totalReports,
      openReports,
      closedReports,
      reportsByStatus,
      reportsByCategory
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

