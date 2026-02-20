'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import FilterBar from '../components/FilterBar';
import EventCard from '../components/EventCard';
import EventModal from '../components/EventModal';
import { EventCardSkeleton } from '../components/Skeleton';
import { eventsApi } from '../lib/api';

export default function HomePage() {
    const searchParams = useSearchParams();
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [pagination, setPagination] = useState(null);

    useEffect(() => {
        fetchEvents();
    }, [searchParams]);

    const fetchEvents = async () => {
        try {
            setLoading(true);
            const params = Object.fromEntries(searchParams.entries());

            const response = await eventsApi.getAll(params);
            setEvents(response.data.data);
            setPagination(response.data.pagination);
            setError(null);
        } catch (err) {
            console.error('Error fetching events:', err);
            setError('Failed to load events. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const filters = {
        keyword: searchParams.get('keyword') || '',
        city: searchParams.get('city') || '',
        status: searchParams.get('status') || '',
        startDate: searchParams.get('startDate') || '',
        endDate: searchParams.get('endDate') || '',
    };

    return (
        <div>
            <FilterBar initialFilters={filters} />

            {/* Hero Section */}
            <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl font-bold mb-2">
                        Discover Events in Sydney
                    </h1>
                    <p className="text-primary-100 text-lg">
                        Find the best events, conferences, workshops, and more
                    </p>
                </div>
            </div>

            {/* Events Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {error && (
                    <div className="bg-red-50 text-red-700 p-4 rounded-lg mb-6">
                        {error}
                    </div>
                )}

                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {Array.from({ length: 8 }).map((_, i) => (
                            <EventCardSkeleton key={i} />
                        ))}
                    </div>
                ) : events.length === 0 ? (
                    <div className="text-center py-12">
                        <svg
                            className="mx-auto h-12 w-12 text-gray-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                        </svg>
                        <h3 className="mt-4 text-lg font-medium text-gray-900">No events found</h3>
                        <p className="mt-2 text-gray-500">
                            Try adjusting your filters or check back later
                        </p>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {events.map((event) => (
                                <EventCard
                                    key={event._id}
                                    event={event}
                                    onSelect={setSelectedEvent}
                                />
                            ))}
                        </div>

                        {/* Pagination */}
                        {pagination && pagination.pages > 1 && (
                            <div className="mt-8 flex justify-center space-x-2">
                                {Array.from({ length: pagination.pages }).map((_, i) => (
                                    <button
                                        key={i}
                                        onClick={() => {
                                            const params = new URLSearchParams(searchParams.toString());
                                            params.set('page', (i + 1).toString());
                                            window.history.pushState({}, '', `?${params.toString()}`);
                                            fetchEvents();
                                        }}
                                        className={`px-4 py-2 rounded-lg ${pagination.page === i + 1
                                            ? 'bg-primary-600 text-white'
                                            : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                                            }`}
                                    >
                                        {i + 1}
                                    </button>
                                ))}
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* Event Modal */}
            {selectedEvent && (
                <EventModal
                    event={selectedEvent}
                    onClose={() => setSelectedEvent(null)}
                />
            )}
        </div>
    );
}
