'use client';

import { formatDate, formatTime, getStatusBadgeClass } from '../lib/utils';

export default function EventTable({ events, onSelect, onImport }) {
    if (!events || events.length === 0) {
        return (
            <div className="text-center py-12">
                <p className="text-gray-500">No events found</p>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full">
                <thead>
                    <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Event</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Date & Time</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Venue</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Source</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Status</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {events.map((event) => (
                        <tr
                            key={event._id}
                            className="table-row"
                            onClick={() => onSelect(event)}
                        >
                            <td className="py-3 px-4">
                                <div className="flex items-center space-x-3">
                                    <img
                                        src={event.imageUrl || 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=100'}
                                        alt={event.title}
                                        className="w-12 h-12 rounded-lg object-cover"
                                        onError={(e) => {
                                            e.target.src = 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=100';
                                        }}
                                    />
                                    <div>
                                        <p className="font-medium text-gray-900 line-clamp-1">{event.title}</p>
                                        <p className="text-sm text-gray-500 line-clamp-1">{event.category?.join(', ')}</p>
                                    </div>
                                </div>
                            </td>
                            <td className="py-3 px-4">
                                <p className="text-sm text-gray-900">{formatDate(event.dateTime)}</p>
                                <p className="text-sm text-gray-500">{formatTime(event.dateTime)}</p>
                            </td>
                            <td className="py-3 px-4">
                                <p className="text-sm text-gray-900 line-clamp-1">{event.venue}</p>
                                <p className="text-sm text-gray-500 line-clamp-1">{event.city}</p>
                            </td>
                            <td className="py-3 px-4">
                                <span className="text-sm text-gray-600">{event.source}</span>
                            </td>
                            <td className="py-3 px-4">
                                <span className={`badge ${getStatusBadgeClass(event.status)}`}>
                                    {event.status}
                                </span>
                            </td>
                            <td className="py-3 px-4">
                                {event.status !== 'imported' && (
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onImport(event);
                                        }}
                                        className="text-primary-600 hover:text-primary-800 text-sm font-medium"
                                    >
                                        Import
                                    </button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
