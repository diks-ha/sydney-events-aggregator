'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import EventTable from '../../components/EventTable';
import Sidebar from '../../components/Sidebar';
import { EventTableSkeleton } from '../../components/Skeleton';
import { eventsApi } from '../../lib/api';

export default function DashboardPage() {
    const { data: session } = useSession();
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [stats, setStats] = useState(null);
    const [filters, setFilters] = useState({
        city: '',
        keyword: '',
        status: '',
    });

    useEffect(() => {
        fetchEvents();
        fetchStats();
    }, [filters]);

    const fetchEvents = async () => {
        try {
            setLoading(true);
            const response = await eventsApi.getAll({
                ...filters,
                limit: 50,
            });
            setEvents(response.data.data);
            setError(null);
        } catch (err) {
            console.error('Error fetching events:', err);
            setError('Failed to load events');
        } finally {
            setLoading(false);
        }
    };

    const fetchStats = async () => {
        try {
            const response = await eventsApi.getStats();
            setStats(response.data.data);
        } catch (err) {
            console.error('Error fetching stats:', err);
        }
    };

    const handleImport = async (event, notes) => {
        try {
            await eventsApi.import(event._id, {
                importedBy: session?.user?.name || 'Admin',
                importNotes: notes,
            });
            fetchEvents();
            fetchStats();
            setSelectedEvent(null);
        } catch (err) {
            console.error('Error importing event:', err);
            alert('Failed to import event');
        }
    };

    const handleScrape = async () => {
        try {
            await eventsApi.triggerScrape();
            fetchEvents();
            fetchStats();
            alert('Scraping completed!');
        } catch (err) {
            console.error('Error triggering scrape:', err);
            alert('Failed to trigger scrape');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                            <p className="text-gray-500">Manage your events</p>
                        </div>
                        <div className="mt-4 sm:mt-0 flex space-x-3">
                            <button
                                onClick={handleScrape}
                                className="btn-primary flex items-center space-x-2"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                </svg>
                                <span>Run Scraper</span>
                            </button>
                            <Link href="/" className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
                                View Site
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Cards */}
            {stats && (
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                            <p className="text-sm text-gray-500">Total Events</p>
                            <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                        </div>
                        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                            <p className="text-sm text-gray-500">New</p>
                            <p className="text-2xl font-bold text-green-600">{stats.new}</p>
                        </div>
                        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                            <p className="text-sm text-gray-500">Updated</p>
                            <p className="text-2xl font-bold text-yellow-600">{stats.updated}</p>
                        </div>
                        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                            <p className="text-sm text-gray-500">Imported</p>
                            <p className="text-2xl font-bold text-blue-600">{stats.imported}</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Filters */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-1">
                            <input
                                type="text"
                                placeholder="Search events..."
                                value={filters.keyword}
                                onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
                                className="input"
                            />
                        </div>
                        <select
                            value={filters.city}
                            onChange={(e) => setFilters({ ...filters, city: e.target.value })}
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none bg-white"
                        >
                            <option value="">All Cities</option>
                            <option value="Sydney">Sydney</option>
                        </select>
                        <select
                            value={filters.status}
                            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none bg-white"
                        >
                            <option value="">All Status</option>
                            <option value="new">New</option>
                            <option value="updated">Updated</option>
                            <option value="imported">Imported</option>
                            <option value="inactive">Inactive</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Events Table */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
                    {error && (
                        <div className="p-4 bg-red-50 text-red-700 border-b border-red-100">
                            {error}
                        </div>
                    )}

                    {loading ? (
                        <EventTableSkeleton rows={10} />
                    ) : (
                        <EventTable
                            events={events}
                            onSelect={setSelectedEvent}
                            onImport={handleImport}
                        />
                    )}
                </div>
            </div>

            {/* Sidebar */}
            {selectedEvent && (
                <Sidebar
                    event={selectedEvent}
                    onClose={() => setSelectedEvent(null)}
                    onImport={handleImport}
                />
            )}
        </div>
    );
}
