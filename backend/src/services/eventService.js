const Event = require('../models/Event');
const { EventbriteScraper, MeetupScraper } = require('../scrapers');

/**
 * Event Service
 * Handles event CRUD operations and scraping logic
 */
class EventService {
    constructor() {
        this.scrapers = [
            new EventbriteScraper(),
            new MeetupScraper()
        ];
    }

    /**
     * Run all scrapers and update database
     */
    async runScrapers() {
        console.log('=== Starting scrapers ===');
        const allEvents = [];

        for (const scraper of this.scrapers) {
            try {
                const events = await scraper.scrape();
                allEvents.push(...events);
            } catch (error) {
                console.error(`Error running scraper ${scraper.source}:`, error.message);
            }
        }

        console.log(`Total events scraped: ${allEvents.length}`);

        // Process events and update database
        const result = await this.processEvents(allEvents);
        console.log('=== Scrapers complete ===');
        return result;
    }

    /**
     * Process scraped events - detect new, updated, inactive
     */
    async processEvents(scrapedEvents) {
        const results = {
            new: 0,
            updated: 0,
            unchanged: 0,
            inactive: 0
        };

        // Get all existing event URLs
        const existingEvents = await Event.find({
            status: { $ne: 'inactive' }
        });
        const existingUrls = new Set(existingEvents.map(e => e.eventUrl));
        const scrapedUrls = new Set(scrapedEvents.map(e => e.eventUrl));

        // Process each scraped event
        for (const scrapedEvent of scrapedEvents) {
            try {
                const normalizedEvent = this.normalizeEvent(scrapedEvent);

                const existingEvent = await Event.findOne({ eventUrl: normalizedEvent.eventUrl });

                if (!existingEvent) {
                    // New event
                    await Event.create({
                        ...normalizedEvent,
                        status: 'new'
                    });
                    results.new++;
                } else {
                    // Check if updated
                    const hasChanges = this.checkForChanges(existingEvent, normalizedEvent);

                    if (hasChanges) {
                        // Update existing event
                        await Event.findByIdAndUpdate(existingEvent._id, {
                            ...normalizedEvent,
                            status: 'updated',
                            lastScrapedAt: new Date()
                        });
                        results.updated++;
                    } else {
                        results.unchanged++;
                    }
                }
            } catch (error) {
                console.error(`Error processing event:`, error.message);
            }
        }

        // Mark missing events as inactive
        for (const existingEvent of existingEvents) {
            if (!scrapedUrls.has(existingEvent.eventUrl)) {
                await Event.findByIdAndUpdate(existingEvent._id, {
                    status: 'inactive'
                });
                results.inactive++;
            }
        }

        return results;
    }

    /**
     * Check if event has changed
     */
    checkForChanges(existing, newData) {
        const fieldsToCheck = ['title', 'dateTime', 'venue', 'address', 'description', 'imageUrl'];

        for (const field of fieldsToCheck) {
            if (existing[field]?.toString() !== newData[field]?.toString()) {
                return true;
            }
        }

        return false;
    }

    /**
     * Normalize event data
     */
    normalizeEvent(event) {
        return {
            title: event.title?.trim() || 'Untitled Event',
            dateTime: event.dateTime ? new Date(event.dateTime) : new Date(),
            venue: event.venue?.trim() || 'TBA',
            address: event.address?.trim() || '',
            city: event.city || 'Sydney',
            description: event.description?.trim() || '',
            category: Array.isArray(event.category) ? event.category : [],
            imageUrl: event.imageUrl || '',
            source: event.source || 'Unknown',
            eventUrl: event.eventUrl?.trim() || '',
            lastScrapedAt: new Date()
        };
    }

    /**
     * Get events with filters
     */
    async getEvents(filters = {}) {
        const {
            city,
            keyword,
            startDate,
            endDate,
            status,
            page = 1,
            limit = 20
        } = filters;

        const query = {};

        // City filter
        if (city) {
            query.city = city;
        }

        // Status filter
        if (status) {
            query.status = status;
        } else {
            // Default to active events
            query.status = { $in: ['new', 'updated', 'imported'] };
        }

        // Date range filter
        if (startDate || endDate) {
            query.dateTime = {};
            if (startDate) {
                query.dateTime.$gte = new Date(startDate);
            }
            if (endDate) {
                query.dateTime.$lte = new Date(endDate);
            }
        }

        // Keyword search
        if (keyword) {
            query.$or = [
                { title: { $regex: keyword, $options: 'i' } },
                { venue: { $regex: keyword, $options: 'i' } },
                { description: { $regex: keyword, $options: 'i' } }
            ];
        }

        const skip = (page - 1) * limit;

        const [events, total] = await Promise.all([
            Event.find(query)
                .sort({ dateTime: 1 })
                .skip(skip)
                .limit(limit),
            Event.countDocuments(query)
        ]);

        return {
            events,
            pagination: {
                page,
                limit,
                total,
                pages: Math.ceil(total / limit)
            }
        };
    }

    /**
     * Get single event by ID
     */
    async getEventById(id) {
        return Event.findById(id);
    }

    /**
     * Import event (mark as imported)
     */
    async importEvent(id, importedBy, notes) {
        return Event.findByIdAndUpdate(
            id,
            {
                status: 'imported',
                importedAt: new Date(),
                importedBy,
                importNotes: notes
            },
            { new: true }
        );
    }

    /**
     * Get dashboard stats
     */
    async getStats() {
        const stats = await Event.aggregate([
            {
                $group: {
                    _id: '$status',
                    count: { $sum: 1 }
                }
            }
        ]);

        const result = {
            new: 0,
            updated: 0,
            inactive: 0,
            imported: 0,
            total: 0
        };

        stats.forEach(s => {
            result[s._id] = s.count;
            result.total += s.count;
        });

        return result;
    }
}

module.exports = new EventService();
