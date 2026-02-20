/**
 * Format date to readable string
 */
export const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-AU', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });
};

/**
 * Format time from date
 */
export const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-AU', {
        hour: '2-digit',
        minute: '2-digit',
    });
};

/**
 * Format date and time together
 */
export const formatDateTime = (dateString) => {
    return `${formatDate(dateString)} at ${formatTime(dateString)}`;
};

/**
 * Truncate text with ellipsis
 */
export const truncateText = (text, maxLength = 150) => {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength).trim() + '...';
};

/**
 * Get status badge class
 */
export const getStatusBadgeClass = (status) => {
    const classes = {
        new: 'badge-new',
        updated: 'badge-updated',
        inactive: 'badge-inactive',
        imported: 'badge-imported',
    };
    return classes[status] || 'badge-new';
};

/**
 * Format category array
 */
export const formatCategories = (categories) => {
    if (!Array.isArray(categories)) return [];
    return categories.slice(0, 3);
};

/**
 * Debounce function
 */
export const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};
