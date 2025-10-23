import { createContext, useContext, useState, useEffect } from 'react'
import api from '../services/api'

const AppContext = createContext()

export function AppProvider({ children }) {
  const [brands, setBrands] = useState([])
  const [inboxItems, setInboxItems] = useState([])
  const [contentCalendar, setContentCalendar] = useState([])
  const [metrics, setMetrics] = useState({})
  const [selectedBrand, setSelectedBrand] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Load data from API
  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      setLoading(true)
      setError(null)

      // Check if database is seeded, if not, seed it
      try {
        await api.healthCheck()
      } catch (err) {
        console.log('Seeding database...')
        await api.seedDatabase()
      }

      // Load all data in parallel
      const [brandsData, inboxData, calendarData, metricsData] = await Promise.all([
        api.getBrands(),
        api.getInboxItems(),
        api.getCalendar(),
        api.getMetrics({ days: 7 })
      ])

      setBrands(brandsData)
      setInboxItems(inboxData)
      setContentCalendar(calendarData)
      
      // Calculate summary metrics
      const summaryMetrics = {
        totalMessages: inboxData.length,
        pendingReviews: inboxData.filter(item => item.status === 'needs_review').length,
        scheduledPosts: calendarData.filter(item => item.status === 'scheduled').length,
        avgResponseTime: '1.2h', // This would come from metrics API
        thisWeekEngagement: '+15%', // This would be calculated from metrics
        thisWeekFollowers: '+234', // This would be calculated from metrics
      }
      setMetrics(summaryMetrics)

      // Set first brand as selected by default
      if (brandsData.length > 0 && !selectedBrand) {
        setSelectedBrand(brandsData[0])
      }

    } catch (err) {
      console.error('Error loading data:', err)
      setError('Failed to load data. Please check if the server is running.')
      
      // Fallback to mock data if API fails
      setBrands([
        { id: 1, name: 'COMIT Capital', platforms: ['Instagram', 'LinkedIn', 'Discord'], color: '#0EA5E9' },
        { id: 2, name: 'Brand 2', platforms: ['Instagram', 'Facebook', 'Twitter'], color: '#10B981' },
        { id: 3, name: 'Brand 3', platforms: ['LinkedIn', 'Twitter'], color: '#F59E0B' },
      ])
      setInboxItems([])
      setContentCalendar([])
      setMetrics({
        totalMessages: 0,
        pendingReviews: 0,
        scheduledPosts: 0,
        avgResponseTime: 'N/A',
        thisWeekEngagement: 'N/A',
        thisWeekFollowers: 'N/A',
      })
    } finally {
      setLoading(false)
    }
  }

  const refreshData = () => {
    loadData()
  }

  const value = {
    brands,
    selectedBrand,
    setSelectedBrand,
    inboxItems,
    contentCalendar,
    metrics,
    loading,
    error,
    refreshData,
    // API methods
    api,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}

