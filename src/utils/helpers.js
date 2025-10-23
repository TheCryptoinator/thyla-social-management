/**
 * Format large numbers with K, M suffixes
 * @param {number} num - Number to format
 * @returns {string} Formatted number
 */
export function formatNumber(num) {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M'
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K'
  }
  return num.toString()
}

/**
 * Calculate engagement rate
 * @param {number} engagements - Total engagements
 * @param {number} reach - Total reach
 * @returns {string} Engagement rate as percentage
 */
export function calculateEngagementRate(engagements, reach) {
  if (reach === 0) return '0%'
  return ((engagements / reach) * 100).toFixed(1) + '%'
}

/**
 * Get sentiment color class
 * @param {string} sentiment - positive, negative, or neutral
 * @returns {string} Tailwind color class
 */
export function getSentimentColor(sentiment) {
  switch (sentiment) {
    case 'positive':
      return 'text-green-600'
    case 'negative':
      return 'text-red-600'
    default:
      return 'text-gray-600'
  }
}

/**
 * Get priority badge class
 * @param {string} priority - critical, priority, or normal
 * @returns {string} Tailwind badge class
 */
export function getPriorityClass(priority) {
  switch (priority) {
    case 'critical':
      return 'badge-danger'
    case 'priority':
      return 'badge-warning'
    default:
      return 'badge-info'
  }
}

/**
 * Truncate text to specified length
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} Truncated text
 */
export function truncate(text, maxLength = 100) {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength) + '...'
}

/**
 * Get platform icon/color
 * @param {string} platform - Platform name
 * @returns {object} Platform metadata
 */
export function getPlatformMeta(platform) {
  const platforms = {
    Instagram: { color: '#E4405F', icon: '📷' },
    Facebook: { color: '#4267B2', icon: '👤' },
    Twitter: { color: '#1DA1F2', icon: '🐦' },
    LinkedIn: { color: '#0077B5', icon: '💼' },
    Discord: { color: '#5865F2', icon: '💬' },
    Trustpilot: { color: '#00B67A', icon: '⭐' },
    'Google Reviews': { color: '#4285F4', icon: '🔍' },
  }
  return platforms[platform] || { color: '#6B7280', icon: '📱' }
}

/**
 * Generate random ID
 * @returns {string} Random ID
 */
export function generateId() {
  return Math.random().toString(36).substr(2, 9)
}

/**
 * Group items by key
 * @param {Array} array - Array to group
 * @param {string} key - Key to group by
 * @returns {object} Grouped object
 */
export function groupBy(array, key) {
  return array.reduce((result, item) => {
    const group = item[key]
    if (!result[group]) {
      result[group] = []
    }
    result[group].push(item)
    return result
  }, {})
}

/**
 * Calculate time difference in human readable format
 * @param {Date} date - Date to compare
 * @returns {string} Human readable time difference
 */
export function timeAgo(date) {
  const seconds = Math.floor((new Date() - date) / 1000)
  
  const intervals = {
    year: 31536000,
    month: 2592000,
    week: 604800,
    day: 86400,
    hour: 3600,
    minute: 60,
    second: 1,
  }
  
  for (const [name, value] of Object.entries(intervals)) {
    const interval = Math.floor(seconds / value)
    if (interval >= 1) {
      return interval === 1 ? `1 ${name} ago` : `${interval} ${name}s ago`
    }
  }
  
  return 'just now'
}

