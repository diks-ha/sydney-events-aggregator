const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    dateTime: {
        type: Date,
        required: true
    },
    venue: {
        type: String,
        required: true,
        trim: true
    },
    address: {
        type: String,
        trim: true
    },
    city: {
        type: String,
        default: 'Sydney',
        trim: true
    },
    description: {
        type: String
    },
    category: [{
        type: String,
        trim: true
    }],
    imageUrl: {
        type: String
    },
    source: {
        type: String,
        required: true,
        trim: true
    },
    eventUrl: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    status: {
        type: String,
        enum: ['new', 'updated', 'inactive', 'imported'],
        default: 'new'
    },
    lastScrapedAt: {
        type: Date,
        default: Date.now
    },
    importedAt: {
        type: Date
    },
    importedBy: {
        type: String
    },
    importNotes: {
        type: String
    }
}, {
    timestamps: true
});

// Index for efficient querying
eventSchema.index({ title: 'text', venue: 'text', description: 'text' });
eventSchema.index({ city: 1, dateTime: 1 });
eventSchema.index({ status: 1 });
eventSchema.index({ source: 1 });

module.exports = mongoose.model('Event', eventSchema);
