const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3002/api'

class ApiService {
  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    }

    if (config.body && typeof config.body === 'object') {
      config.body = JSON.stringify(config.body)
    }

    try {
      const response = await fetch(url, config)
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      return await response.json()
    } catch (error) {
      console.error(`API request failed for ${endpoint}:`, error)
      throw error
    }
  }

  // Brands
  async getBrands() {
    return this.request('/brands')
  }

  async createBrand(brandData) {
    return this.request('/brands', {
      method: 'POST',
      body: brandData,
    })
  }

  async updateBrand(id, brandData) {
    return this.request(`/brands/${id}`, {
      method: 'PUT',
      body: brandData,
    })
  }

  // Inbox
  async getInboxItems(filters = {}) {
    const params = new URLSearchParams()
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.append(key, value)
    })
    
    const queryString = params.toString()
    return this.request(`/inbox${queryString ? `?${queryString}` : ''}`)
  }

  async createInboxItem(itemData) {
    return this.request('/inbox', {
      method: 'POST',
      body: itemData,
    })
  }

  async updateInboxItem(id, itemData) {
    return this.request(`/inbox/${id}`, {
      method: 'PUT',
      body: itemData,
    })
  }

  // Calendar
  async getCalendar(filters = {}) {
    const params = new URLSearchParams()
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.append(key, value)
    })
    
    const queryString = params.toString()
    return this.request(`/calendar${queryString ? `?${queryString}` : ''}`)
  }

  async createContent(contentData) {
    return this.request('/calendar', {
      method: 'POST',
      body: contentData,
    })
  }

  async updateContent(id, contentData) {
    return this.request(`/calendar/${id}`, {
      method: 'PUT',
      body: contentData,
    })
  }

  // Metrics
  async getMetrics(filters = {}) {
    const params = new URLSearchParams()
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.append(key, value)
    })
    
    const queryString = params.toString()
    return this.request(`/metrics${queryString ? `?${queryString}` : ''}`)
  }

  // Templates
  async getTemplates(filters = {}) {
    const params = new URLSearchParams()
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.append(key, value)
    })
    
    const queryString = params.toString()
    return this.request(`/templates${queryString ? `?${queryString}` : ''}`)
  }

  // Health check
  async healthCheck() {
    return this.request('/health')
  }

  // Seed database (development only)
  async seedDatabase() {
    return this.request('/seed', {
      method: 'POST',
    })
  }
}

export default new ApiService()
