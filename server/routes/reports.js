const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const store = require('../store');

// Multer config for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '..', 'uploads'));
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `report-${uuidv4().slice(0, 8)}${ext}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|gif|webp/;
    const ext = allowed.test(path.extname(file.originalname).toLowerCase());
    const mime = allowed.test(file.mimetype);
    if (ext && mime) return cb(null, true);
    cb(new Error('Only image files are allowed'));
  }
});

// GET /api/reports — list all reports
router.get('/', (req, res) => {
  const filters = {};
  if (req.query.severity) filters.severity = req.query.severity.split(',');
  if (req.query.status) filters.status = req.query.status.split(',');
  const reports = store.getAllReports(filters);
  res.json({ success: true, data: reports });
});

// GET /api/reports/:id
router.get('/:id', (req, res) => {
  const report = store.getReport(req.params.id);
  if (!report) return res.status(404).json({ success: false, error: 'Report not found' });
  res.json({ success: true, data: report });
});

// POST /api/reports — create a new report
router.post('/', upload.single('image'), (req, res) => {
  try {
    const { latitude, longitude, severity, description, userId } = req.body;

    if (!latitude || !longitude) {
      return res.status(400).json({ success: false, error: 'Location is required' });
    }

    const imageURL = req.file ? `/uploads/${req.file.filename}` : '';

    const report = store.createReport({
      latitude: parseFloat(latitude),
      longitude: parseFloat(longitude),
      imageURL,
      severity: severity || 'medium',
      description: description || '',
      createdBy: userId || 'usr-demo'
    });

    // Emit real-time event
    const io = req.app.get('io');
    if (io) {
      io.emit('report:created', report);
    }

    res.status(201).json({ success: true, data: report });
  } catch (err) {
    console.error('Create report error:', err);
    res.status(500).json({ success: false, error: 'Failed to create report' });
  }
});

// PATCH /api/reports/:id/claim
router.patch('/:id/claim', (req, res) => {
  const { userId } = req.body;
  const result = store.claimReport(req.params.id, userId || 'usr-demo');

  if (result.error) {
    return res.status(400).json({ success: false, error: result.error });
  }

  const io = req.app.get('io');
  if (io) {
    io.emit('report:updated', result);
  }

  res.json({ success: true, data: result });
});

// PATCH /api/reports/:id/complete
router.patch('/:id/complete', (req, res) => {
  const { userId } = req.body;
  const result = store.completeReport(req.params.id, userId || 'usr-demo');

  if (result.error) {
    return res.status(400).json({ success: false, error: result.error });
  }

  const io = req.app.get('io');
  if (io) {
    io.emit('report:updated', result);
  }

  res.json({ success: true, data: result });
});

module.exports = router;
