const Lead = require('../models/Lead');

/**
 * Lead Controller
 * Handles HTTP requests for leads
 */
class LeadController {
    /**
     * POST /api/leads
     * Create a new lead
     */
    async createLead(req, res) {
        try {
            const { email, consent, eventId } = req.body;

            // Validate required fields
            if (!email) {
                return res.status(400).json({
                    success: false,
                    message: 'Email is required'
                });
            }

            if (consent === undefined || consent === null) {
                return res.status(400).json({
                    success: false,
                    message: 'Consent is required'
                });
            }

            if (!consent) {
                return res.status(400).json({
                    success: false,
                    message: 'User must provide consent to save lead'
                });
            }

            // Create lead
            const lead = await Lead.create({
                email,
                consent,
                eventId
            });

            res.status(201).json({
                success: true,
                message: 'Lead saved successfully',
                data: lead
            });
        } catch (error) {
            console.error('Error creating lead:', error);

            // Handle duplicate email error
            if (error.code === 11000) {
                return res.status(400).json({
                    success: false,
                    message: 'Email already registered'
                });
            }

            res.status(500).json({
                success: false,
                message: 'Failed to create lead',
                error: error.message
            });
        }
    }

    /**
     * GET /api/leads
     * Get all leads (admin only)
     */
    async getLeads(req, res) {
        try {
            const leads = await Lead.find()
                .populate('eventId', 'title eventUrl')
                .sort({ createdAt: -1 });

            res.json({
                success: true,
                data: leads
            });
        } catch (error) {
            console.error('Error getting leads:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to fetch leads',
                error: error.message
            });
        }
    }
}

module.exports = new LeadController();
