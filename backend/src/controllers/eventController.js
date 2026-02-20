const eventService = require('../services/eventService');

/**
 * Event Controller
 * Handles HTTP requests for events
 */
class EventController {
    /**
     * GET /api/events
     * Get all events with filters
     */
    async getEvents(req, res) {
        try {
            const filters = {
                city: req.query.city,
                keyword: req.query.keyword,
                startDate: req.query.startDate,
                endDate: req.query.endDate,
                status: req.query.status,
                page: parseInt(req.query.page) || 1,
                limit: parseInt(req.query.limit) || 20
            };

            const result = await eventService.getEvents(filters);

            res.json({
                success: true,
                data: result.events,
                pagination: result.pagination
            });
        } catch (error) {
            console.error('Error getting events:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to fetch events',
                error: error.message
            });
        }
    }

    /**
     * GET /api/events/:id
     * Get single event by ID
     */
    async getEventById(req, res) {
        try {
            const event = await eventService.getEventById(req.params.id);

            if (!event) {
                return res.status(404).json({
                    success: false,
                    message: 'Event not found'
                });
            }

            res.json({
                success: true,
                data: event
            });
        } catch (error) {
            console.error('Error getting event:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to fetch event',
                error: error.message
            });
        }
    }

    /**
     * POST /api/events/import/:id
     * Import event (mark as imported)
     */
    async importEvent(req, res) {
        try {
            const { importedBy, importNotes } = req.body;

            const event = await eventService.importEvent(
                req.params.id,
                importedBy,
                importNotes
            );

            if (!event) {
                return res.status(404).json({
                    success: false,
                    message: 'Event not found'
                });
            }

            res.json({
                success: true,
                message: 'Event imported successfully',
                data: event
            });
        } catch (error) {
            console.error('Error importing event:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to import event',
                error: error.message
            });
        }
    }

    /**
     * POST /api/events/scrape
     * Manually trigger scraping
     */
    async triggerScrape(req, res) {
        try {
            const result = await eventService.runScrapers();

            res.json({
                success: true,
                message: 'Scraping completed',
                data: result
            });
        } catch (error) {
            console.error('Error running scrapers:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to run scrapers',
                error: error.message
            });
        }
    }

    /**
     * GET /api/events/stats
     * Get event statistics
     */
    async getStats(req, res) {
        try {
            const stats = await eventService.getStats();

            res.json({
                success: true,
                data: stats
            });
        } catch (error) {
            console.error('Error getting stats:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to fetch stats',
                error: error.message
            });
        }
    }
}

module.exports = new EventController();
