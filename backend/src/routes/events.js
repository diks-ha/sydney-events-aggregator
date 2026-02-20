const express = require('express');
const router = express.Router();
const eventController = require('../controllers/eventController');

/**
 * Events Routes
 */

/**
 * GET /api/events
 * Get all events with filters
 */
router.get('/', eventController.getEvents);

/**
 * GET /api/events/stats
 * Get event statistics
 */
router.get('/stats', eventController.getStats);

/**
 * GET /api/events/:id
 * Get single event by ID
 */
router.get('/:id', eventController.getEventById);

/**
 * POST /api/events/import/:id
 * Import event (mark as imported)
 */
router.post('/import/:id', eventController.importEvent);

/**
 * POST /api/events/scrape
 * Manually trigger scraping
 */
router.post('/scrape', eventController.triggerScrape);

module.exports = router;
