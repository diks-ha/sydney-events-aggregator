const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },
    consent: {
        type: Boolean,
        required: true,
        default: false
    },
    eventId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event'
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Lead', leadSchema);
