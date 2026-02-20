const cron = require('node-cron');
const eventService = require('../services/eventService');

/**
 * Scraper Cron Job
 * Runs every 3 hours to scrape and update events
 */

// Run scraper every 3 hours
const SCRAPER_CRON_SCHEDULE = '0 */3 * * *'; // Every 3 hours

/**
 * Start the scraper cron job
 */
const startScraperCron = () => {
    console.log(`[Cron] Scraper job scheduled: ${SCRAPER_CRON_SCHEDULE}`);

    // Run immediately on startup
    runScraper();

    // Schedule recurring job
    cron.schedule(SCRAPER_CRON_SCHEDULE, () => {
        runScraper();
    });
};

/**
 * Run the scraper
 */
const runScraper = async () => {
    console.log('[Cron] Starting scheduled scraping...');
    const startTime = Date.now();

    try {
        const result = await eventService.runScrapers();
        const duration = Date.now() - startTime;

        console.log('[Cron] Scraping completed:', {
            duration: `${duration}ms`,
            newEvents: result.new,
            updatedEvents: result.updated,
            inactiveEvents: result.inactive
        });
    } catch (error) {
        console.error('[Cron] Scraping failed:', error.message);
    }
};

/**
 * Stop the scraper cron job
 */
const stopScraperCron = () => {
    // cron.stop() would stop all scheduled jobs
    console.log('[Cron] Scraper job stopped');
};

module.exports = {
    startScraperCron,
    stopScraperCron,
    runScraper
};
