'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useDebounce } from '../hooks/useDebounce';

export default function FilterBar({ initialFilters = {} }) {
    const router = useRouter();
    const [search, setSearch] = useState(initialFilters.keyword || '');
    const [city, setCity] = useState(initialFilters.city || '');
    const [status, setStatus] = useState(initialFilters.status || '');

    const debouncedSearch = useDebounce(search, 500);

    useEffect(() => {
        const params = new URLSearchParams();

        if (debouncedSearch) params.set('keyword', debouncedSearch);
        if (city) params.set('city', city);
        if (status) params.set('status', status);
        if (initialFilters.startDate) params.set('startDate', initialFilters.startDate);
        if (initialFilters.endDate) params.set('endDate', initialFilters.endDate);

        router.push(`/?${params.toString()}`);
    }, [debouncedSearch, city, status]);

    const clearFilters = () => {
        setSearch('');
        setCity('');
        setStatus('');
        router.push('/');
    };

    const hasFilters = search || city || status;

    return (
        <div className="sticky top-16 z-30 bg-white border-b border-gray-200 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                <div className="flex flex-col sm:flex-row gap-4">
                    {/* Search Input */}
                    <div className="flex-1 relative">
                        <svg
                            className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                            />
                        </svg>
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search events, venues..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                        />
                    </div>

                    {/* City Filter */}
                    <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none bg-white"
                    >
                        <option value="">All Cities</option>
                        <option value="Sydney">Sydney</option>
                        <option value="Melbourne">Melbourne</option>
                        <option value="Brisbane">Brisbane</option>
                        <option value="Perth">Perth</option>
                    </select>

                    {/* Status Filter */}
                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none bg-white"
                    >
                        <option value="">All Status</option>
                        <option value="new">New</option>
                        <option value="updated">Updated</option>
                        <option value="imported">Imported</option>
                        <option value="inactive">Inactive</option>
                    </select>

                    {/* Clear Filters */}
                    {hasFilters && (
                        <button
                            onClick={clearFilters}
                            className="px-4 py-2 text-gray-600 hover:text-gray-900 font-medium"
                        >
                            Clear
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
