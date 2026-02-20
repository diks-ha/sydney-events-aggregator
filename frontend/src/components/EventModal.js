'use client';

import { useState } from 'react';
import { formatDateTime, truncateText } from '../lib/utils';
import { leadsApi } from '../lib/api';

export default function EventModal({ event, onClose }) {
    const [email, setEmail] = useState('');
    const [consent, setConsent] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!email || !consent) {
            setMessage({ type: 'error', text: 'Please provide email and consent' });
            return;
        }

        setIsSubmitting(true);
        setMessage(null);

        try {
            await leadsApi.create({
                email,
                consent,
                eventId: event._id
            });

            setMessage({ type: 'success', text: 'Saved! Redirecting...' });

            // Redirect to original event URL after short delay
            setTimeout(() => {
                window.open(event.eventUrl, '_blank');
                onClose();
            }, 1000);
        } catch (error) {
            setMessage({
                type: 'error',
                text: error.response?.data?.message || 'Failed to save. Try again.'
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    const defaultImage = 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800';

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content animate-fade-in" onClick={(e) => e.stopPropagation()}>
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                {/* Image */}
                <div className="relative h-56">
                    <img
                        src={event.imageUrl || defaultImage}
                        alt={event.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                            e.target.src = defaultImage;
                        }}
                    />
                    <div className="absolute inset- bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 text-white">
                        <span className="bg-primary-600 px-2 py-1 rounded text-xs font-medium">
                            {event.source}
                        </span>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                        {event.title}
                    </h2>

                    {/* Date & Time */}
                    <div className="flex items-center text-gray-600 mb-3">
                        <svg className="w-5 h-5 mr-2 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span className="font-medium">{formatDateTime(event.dateTime)}</span>
                    </div>

                    {/* Venue */}
                    <div className="flex items-start text-gray-600 mb-4">
                        <svg className="w-5 h-5 mr-2 text-primary-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <div>
                            <p className="font-medium">{event.venue}</p>
                            {event.address && <p className="text-sm text-gray-500">{event.address}</p>}
                            <p className="text-sm text-gray-500">{event.city}</p>
                        </div>
                    </div>

                    {/* Description */}
                    <div className="mb-6">
                        <h3 className="font-semibold text-gray-900 mb-2">About this event</h3>
                        <p className="text-gray-600 whitespace-pre-line">
                            {event.description}
                        </p>
                    </div>

                    {/* Categories */}
                    {event.category?.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-6">
                            {event.category.map((cat, index) => (
                                <span
                                    key={index}
                                    className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                                >
                                    {cat}
                                </span>
                            ))}
                        </div>
                    )}

                    {/* Lead Form */}
                    <div className="border-t pt-6">
                        <h3 className="font-semibold text-gray-900 mb-4">
                            Save this event & get tickets
                        </h3>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="input"
                                    placeholder="your@email.com"
                                    required
                                />
                            </div>

                            <div className="flex items-start">
                                <input
                                    type="checkbox"
                                    id="consent"
                                    checked={consent}
                                    onChange={(e) => setConsent(e.target.checked)}
                                    className="mt-1 mr-2"
                                />
                                <label htmlFor="consent" className="text-sm text-gray-600">
                                    I agree to receive event updates and notifications
                                </label>
                            </div>

                            {message && (
                                <div className={`p-3 rounded-lg text-sm ${message.type === 'success'
                                        ? 'bg-green-50 text-green-700'
                                        : 'bg-red-50 text-red-700'
                                    }`}>
                                    {message.text}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full btn-primary py-3 flex items-center justify-center space-x-2 disabled:opacity-50"
                            >
                                {isSubmitting ? (
                                    <>
                                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                        </svg>
                                        <span>Saving...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>GET TICKETS</span>
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                        </svg>
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
