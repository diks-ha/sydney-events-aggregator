const axios = require('axios');
const cheerio = require('cheerio');

/**
 * Meetup Scraper
 * Scrapes events from Meetup.com
 */
class MeetupScraper {
    constructor() {
        this.source = 'Meetup';
        this.baseUrl = 'https://www.meetup.com';
        this.city = 'Sydney';
    }

    /**
     * Main scrape function
     * @returns {Promise<Array>} Array of scraped events
     */
    async scrape() {
        try {
            console.log(`[${this.source}] Starting scrape...`);

            // For demo purposes, we'll return sample data
            // In production, this would scrape actual Meetup pages
            const events = await this.getSampleEvents();

            console.log(`[${this.source}] Scraped ${events.length} events`);
            return events;
        } catch (error) {
            console.error(`[${this.source}] Scrape error:`, error.message);
            return [];
        }
    }

    /**
     * Sample events for demonstration
     */
    async getSampleEvents() {
        const sampleEvents = [
            {
                title: 'Sydney JavaScript Developers Meetup',
                dateTime: new Date('2024-03-18T19:00:00'),
                venue: 'Atlassian Sydney',
                address: '52-60 Gloucester St, Sydney NSW 2000',
                city: this.city,
                description: 'Monthly meetup for JavaScript developers. This month: Building scalable React applications.',
                category: ['Technology', 'JavaScript', 'Development'],
                imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800',
                source: this.source,
                eventUrl: 'https://www.meetup.com/sydney-javascript-developers/events/299123456'
            },
            {
                title: 'Sydney Photography Walk - CBD',
                dateTime: new Date('2024-03-22T10:00:00'),
                venue: 'Martin Place',
                address: 'Martin Place, Sydney NSW 2000',
                city: this.city,
                description: 'Join fellow photography enthusiasts for a guided walk through Sydney CBD. All camera types welcome.',
                category: ['Photography', 'Art', 'Community'],
                imageUrl: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800',
                source: this.source,
                eventUrl: 'https://www.meetup.com/sydney-photography-walk/events/299234567'
            },
            {
                title: 'Sydney Digital Marketing Meetup',
                dateTime: new Date('2024-03-26T18:30:00'),
                venue: 'Google Sydney',
                address: '5-13 Parramatta Rd, Sydney NSW 2000',
                city: this.city,
                description: 'Network with digital marketers and learn about the latest trends in SEO, PPC, and social media.',
                category: ['Marketing', 'Business', 'Networking'],
                imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
                source: this.source,
                eventUrl: 'https://www.meetup.com/sydney-digital-marketing/events/299345678'
            },
            {
                title: 'Yoga in the Park - Free Session',
                dateTime: new Date('2024-03-30T08:00:00'),
                venue: 'Hyde Park',
                address: 'Hyde Park, Sydney NSW 2000',
                city: this.city,
                description: 'Start your weekend with a free outdoor yoga session. Bring your own mat and water bottle.',
                category: ['Health & Wellness', 'Fitness', 'Community'],
                imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800',
                source: this.source,
                eventUrl: 'https://www.meetup.com/sydney-yoga-park/events/299456789'
            },
            {
                title: 'Sydney Data Science Bootcamp',
                dateTime: new Date('2024-04-02T09:00:00'),
                venue: 'University of Technology Sydney',
                address: '15 Broadway, Ultimo NSW 2007',
                city: this.city,
                description: 'Intensive one-day bootcamp covering machine learning fundamentals with Python.',
                category: ['Technology', 'Data Science', 'Education'],
                imageUrl: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800',
                source: this.source,
                eventUrl: 'https://www.meetup.com/sydney-data-science/events/299567890'
            },
            {
                title: 'Board Game Night Sydney',
                dateTime: new Date('2024-04-06T18:00:00'),
                venue: 'The Game Parlour',
                address: '2/100 George St, Sydney NSW 2000',
                city: this.city,
                description: 'Weekly board game night! Try new games, meet new people, and have fun.',
                category: ['Games', 'Social', 'Community'],
                imageUrl: 'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?w=800',
                source: this.source,
                eventUrl: 'https://www.meetup.com/board-game-night-sydney/events/299678901'
            },
            {
                title: 'Sydney Entrepreneurs Breakfast Club',
                dateTime: new Date('2024-04-09T07:00:00'),
                venue: 'The Coffee Club - Darling Harbour',
                address: 'Shop 1, 14-16 Lime St, Sydney NSW 2000',
                city: this.city,
                description: 'Early morning networking for entrepreneurs. Great coffee and valuable connections.',
                category: ['Business', 'Networking', 'Entrepreneurship'],
                imageUrl: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800',
                source: this.source,
                eventUrl: 'https://www.meetup.com/sydney-entrepreneurs-breakfast/events/299789012'
            },
            {
                title: 'Sydney UX Research Meetup',
                dateTime: new Date('2024-04-12T18:00:00'),
                venue: 'Canva Sydney',
                address: '2-4 Cunningham St, Sydney NSW 2000',
                city: this.city,
                description: 'Monthly meetup for UX researchers. This month: Remote user testing best practices.',
                category: ['Design', 'UX', 'Technology'],
                imageUrl: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800',
                source: this.source,
                eventUrl: 'https://www.meetup.com/sydney-ux-research/events/299890123'
            },
            {
                title: 'Wine Tasting Evening - Hunter Valley',
                dateTime: new Date('2024-04-15T19:00:00'),
                venue: 'The Australian Hotel',
                location: '100 Cumberland St, Sydney NSW 2000',
                city: this.city,
                description: 'Experience premium Hunter Valley wines with expert sommeliers. Includes cheese pairing.',
                category: ['Food & Drink', 'Wine', 'Social'],
                imageUrl: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800',
                source: this.source,
                eventUrl: 'https://www.meetup.com/wine-tasting-sydney/events/299901234'
            },
            {
                title: 'Sydney Rock Climbing Social',
                dateTime: new Date('2024-04-20T10:00:00'),
                venue: 'Sydney Indoor Climbing Gym',
                address: '100 Bathurst St, Sydney NSW 2000',
                city: this.city,
                description: 'Social climbing session for all levels. Beginners welcome - gear provided.',
                category: ['Sports', 'Fitness', 'Social'],
                imageUrl: 'https://images.unsplash.com/photo-1522163182402-834f871fd851?w=800',
                source: this.source,
                eventUrl: 'https://www.meetup.com/sydney-rock-climbing/events/299012345'
            }
        ];

        return sampleEvents;
    }

    /**
     * Parse date from various formats
     */
    parseDate(dateStr) {
        try {
            const date = new Date(dateStr);
            return isNaN(date.getTime()) ? null : date;
        } catch {
            return null;
        }
    }

    /**
     * Normalize event data
     */
    normalizeEvent(event) {
        return {
            title: this.normalizeString(event.title),
            dateTime: event.dateTime || new Date(),
            venue: this.normalizeString(event.venue || event.location),
            address: this.normalizeString(event.address) || '',
            city: this.city,
            description: event.description || '',
            category: Array.isArray(event.category) ? event.category.map(c => this.normalizeString(c)) : [],
            imageUrl: event.imageUrl || '',
            source: this.source,
            eventUrl: this.normalizeString(event.eventUrl)
        };
    }

    /**
     * Normalize string
     */
    normalizeString(str) {
        return str ? str.trim().replace(/\s+/g, ' ') : '';
    }
}

module.exports = MeetupScraper;
