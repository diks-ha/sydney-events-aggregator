const express = require('express');
const router = express.Router();
const leadController = require('../controllers/leadController');

/**
 * Leads Routes
 */

/**
 * POST /api/leads
 * Create a new lead
 */
router.post('/', leadController.createLead);

/**
 * GET /api/leads
 * Get all leads (admin)
 */
router.get('/', leadController.getLeads);

module.exports = router;
