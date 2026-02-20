'use client';

import Image from 'next/image';
import { formatDate, formatTime, truncateText } from '../lib/utils';

export default function EventCard({ event, onSelect }) {
    const defaultImage = 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800';

    return (
        <div
            className="event-card bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 cursor-pointer"
            onClick={() => onSelect(event)}
        >
            {/* Image */}
            <div className="relative h-48 bg-gray-100">
                <img
                    src={event.imageUrl || defaultImage}
                    alt={event.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                        e.target.src = defaultImage;
                    }}
                />
                {/* Source Badge */}
                <div className="absolute top-3 right-3">
                    <span className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-medium text-gray-700">
                        {event.source}
                    </span>
                </div>
            </div>

            {/* Content */}
            <div className="p-4">
                {/* Title */}
                <h3 className="font-semibold text-lg text-gray-900 line-clamp-2 mb-2">
                    {event.title}
                </h3>

                {/* Date & Time */}
                <div className="flex items-center text-sm text-gray-600 mb-2">
                    <svg className="w-4 h-4 mr-2 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>{formatDate(event.dateTime)}</span>
                    <span className="mx-2">•</span>
                    <span>{formatTime(event.dateTime)}</span>
                </div>

                {/* Venue */}
                <div className="flex items-center text-sm text-gray-600 mb-3">
                    <svg className="w-4 h-4 mr-2 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="truncate">{event.venue}</span>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-500 line-clamp-3 mb-4">
                    {truncateText(event.description, 120)}
                </p>

                {/* Button */}
                <button
                    className="w-full btn-primary flex items-center justify-center space-x-2"
                    onClick={(e) => {
                        e.stopPropagation();
                        onSelect(event);
                    }}
                >
                    <span>GET TICKETS</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                </button>
            </div>
        </div>
    );
}
