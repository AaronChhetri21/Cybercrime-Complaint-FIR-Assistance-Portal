const express = require('express');
const router = express.Router();
const {
  createComplaint,
  getUserComplaints,
  getComplaintById,
  trackComplaint,
  updateComplaintStatus,
} = require('../controllers/complaintController');
const { protect, authorizeAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Track complaint is public
router.get('/track/:reference', trackComplaint);

// Protected routes
router.post('/', protect, upload.array('evidence', 5), createComplaint);
router.get('/', protect, getUserComplaints);
router.get('/:id', protect, getComplaintById);
router.put('/:id/status', protect, authorizeAdmin, updateComplaintStatus);

module.exports = router;
