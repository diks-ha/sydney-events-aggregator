'use client';

import { useState } from 'react';
import { formatDateTime, getStatusBadgeClass } from '../lib/utils';

export default function Sidebar({ event, onClose, onImport }) {
    const [notes, setNotes] = useState(event?.importNotes || '');
    const [showImport, setShowImport] = useState(false);

    if (!event) return null;

    const defaultImage = 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800';

    const handleImport = () => {
        onImport(event, notes);
        setShowImport(false);
    };

    return (
        <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/30"
                onClick={onClose}
            />

            {/* Sidebar */}
            <div className="relative w-full max-w-md bg-white h-full overflow-y-auto animate-slide-up">
                <div className="p-6">
                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>

                    {/* Header */}
                    <div className="mb-6">
                        <span className={`badge ${getStatusBadgeClass(event.status)} mb-2`}>
                            {event.status}
                        </span>
                        <h2 className="text-xl font-bold text-gray-900">
                            {event.title}
                        </h2>
                    </div>

                    {/* Image */}
                    <img
                        src={event.imageUrl || defaultImage}
                        alt={event.title}
                        className="w-full h-48 object-cover rounded-lg mb-6"
                        onError={(e) => {
                            e.target.src = defaultImage;
                        }}
                    />

                    {/* Details */}
                    <div className="space-y-4 mb-6">
                        {/* Date & Time */}
                        <div className="flex items-start">
                            <svg className="w-5 h-5 text-primary-600 mt-0.5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <div>
                                <p className="font-medium text-gray-900">{formatDateTime(event.dateTime)}</p>
                            </div>
                        </div>

                        {/* Venue */}
                        <div className="flex items-start">
                            <svg className="w-5 h-5 text-primary-600 mt-0.5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <div>
                                <p className="font-medium text-gray-900">{event.venue}</p>
                                {event.address && <p className="text-sm text-gray-500">{event.address}</p>}
                                <p className="text-sm text-gray-500">{event.city}</p>
                            </div>
                        </div>

                        {/* Source */}
                        <div className="flex items-start">
                            <svg className="w-5 h-5 text-primary-600 mt-0.5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                            </svg>
                            <div>
                                <p className="font-medium text-gray-900">{event.source}</p>
                                <a
                                    href={event.eventUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm text-primary-600 hover:underline"
                                >
                                    View Original Event →
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Description */}
                    <div className="mb-6">
                        <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
                        <p className="text-sm text-gray-600 whitespace-pre-line">
                            {event.description || 'No description available'}
                        </p>
                    </div>

                    {/* Categories */}
                    {event.category?.length > 0 && (
                        <div className="mb-6">
                            <h3 className="font-semibold text-gray-900 mb-2">Categories</h3>
                            <div className="flex flex-wrap gap-2">
                                {event.category.map((cat, index) => (
                                    <span
                                        key={index}
                                        className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                                    >
                                        {cat}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Import Section */}
                    {event.status !== 'imported' ? (
                        <div className="border-t pt-6">
                            {showImport ? (
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Import Notes (optional)
                                        </label>
                                        <textarea
                                            value={notes}
                                            onChange={(e) => setNotes(e.target.value)}
                                            className="input"
                                            rows={3}
                                            placeholder="Add notes about this import..."
                                        />
                                    </div>
                                    <div className="flex space-x-2">
                                        <button
                                            onClick={handleImport}
                                            className="flex-1 btn-primary"
                                        >
                                            Confirm Import
                                        </button>
                                        <button
                                            onClick={() => setShowImport(false)}
                                            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <button
                                    onClick={() => setShowImport(true)}
                                    className="w-full btn-primary"
                                >
                                    Import to Platform
                                </button>
                            )}
                        </div>
                    ) : (
                        <div className="border-t pt-6">
                            <div className="bg-green-50 text-green-800 p-4 rounded-lg">
                                <p className="font-medium">Imported</p>
                                <p className="text-sm mt-1">
                                    {event.importedAt && `on ${formatDateTime(event.importedAt)}`}
                                    {event.importedBy && ` by ${event.importedBy}`}
                                </p>
                                {event.importNotes && (
                                    <p className="text-sm mt-2 border-t border-green-200 pt-2">
                                        {event.importNotes}
                                    </p>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
