import { useState } from 'react'
import { 
  Plus, 
  Calendar as CalendarIcon, 
  Filter,
  Edit,
  Trash2,
  CheckCircle,
  Clock,
  Send
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { format, addDays, startOfWeek, isSameDay } from 'date-fns'

export default function Calendar() {
  const { contentCalendar, brands } = useApp()
  const [view, setView] = useState('list') // 'list' or 'calendar'
  const [filterStatus, setFilterStatus] = useState('all')
  const [selectedBrand, setSelectedBrand] = useState('all')
  const [selectedPost, setSelectedPost] = useState(null)

  const filteredPosts = contentCalendar.filter(post => {
    if (filterStatus !== 'all' && post.status !== filterStatus) return false
    if (selectedBrand !== 'all' && post.brand !== selectedBrand) return false
    return true
  })

  const getStatusBadge = (status) => {
    switch (status) {
      case 'scheduled': return <span className="badge badge-success">Scheduled</span>
      case 'needs_approval': return <span className="badge badge-warning">Needs Approval</span>
      case 'draft': return <span className="badge badge-info">Draft</span>
      case 'published': return <span className="badge bg-gray-100 text-gray-700">Published</span>
      default: return <span className="badge badge-info">{status}</span>
    }
  }

  const CalendarView = () => {
    const startDate = startOfWeek(new Date())
    const days = [...Array(7)].map((_, i) => addDays(startDate, i))

    return (
      <div className="card">
        <div className="grid grid-cols-7 border-b border-gray-200">
          {days.map((day) => (
            <div key={day.toISOString()} className="p-4 text-center border-r border-gray-200 last:border-r-0">
              <div className="text-sm font-semibold text-gray-900">{format(day, 'EEE')}</div>
              <div className="text-xs text-gray-500">{format(day, 'MMM d')}</div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 divide-x divide-gray-200" style={{ minHeight: '500px' }}>
          {days.map((day) => {
            const dayPosts = filteredPosts.filter(post =>
              isSameDay(new Date(post.publishDate), day)
            )
            return (
              <div key={day.toISOString()} className="p-2 space-y-2">
                {dayPosts.map((post) => (
                  <button
                    key={post.id}
                    onClick={() => setSelectedPost(post)}
                    className="w-full text-left p-2 rounded bg-primary-50 hover:bg-primary-100 border border-primary-200 transition-colors"
                  >
                    <div className="text-xs font-medium text-primary-900 truncate mb-1">
                      {format(new Date(post.publishDate), 'h:mm a')}
                    </div>
                    <div className="text-xs text-primary-700 truncate">{post.title}</div>
                    <div className="text-xs text-primary-600 mt-1">{post.brand}</div>
                  </button>
                ))}
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <div className="h-full flex">
      {/* Sidebar */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-gray-900">Calendar</h1>
            <button className="p-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors">
              <Plus className="w-5 h-5" />
            </button>
          </div>

          {/* View Toggle */}
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setView('list')}
              className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                view === 'list' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              List
            </button>
            <button
              onClick={() => setView('calendar')}
              className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                view === 'calendar' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Calendar
            </button>
          </div>

          {/* Status Filter */}
          <div className="space-y-2">
            <button
              onClick={() => setFilterStatus('all')}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                filterStatus === 'all' ? 'bg-primary-50 text-primary-700' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <span>All Posts</span>
              <span className="badge badge-info">{contentCalendar.length}</span>
            </button>
            <button
              onClick={() => setFilterStatus('needs_approval')}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                filterStatus === 'needs_approval' ? 'bg-primary-50 text-primary-700' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <span>Needs Approval</span>
              <span className="badge badge-warning">
                {contentCalendar.filter(p => p.status === 'needs_approval').length}
              </span>
            </button>
            <button
              onClick={() => setFilterStatus('scheduled')}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                filterStatus === 'scheduled' ? 'bg-primary-50 text-primary-700' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <span>Scheduled</span>
              <span className="badge badge-success">
                {contentCalendar.filter(p => p.status === 'scheduled').length}
              </span>
            </button>
          </div>
        </div>

        {/* Brand Filter */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-2 mb-3">
            <Filter className="w-4 h-4 text-gray-500" />
            <h3 className="text-sm font-semibold text-gray-900">Filter by Brand</h3>
          </div>
          <div className="space-y-1">
            <button
              onClick={() => setSelectedBrand('all')}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                selectedBrand === 'all' ? 'bg-gray-100 text-gray-900' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              All Brands
            </button>
            {brands.map((brand) => (
              <button
                key={brand.id}
                onClick={() => setSelectedBrand(brand.name)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                  selectedBrand === brand.name ? 'bg-gray-100 text-gray-900' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                {brand.name}
              </button>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="p-4 space-y-3">
          <div className="text-xs font-semibold text-gray-700 uppercase tracking-wider">This Week</div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Total Posts</span>
              <span className="font-semibold text-gray-900">{filteredPosts.length}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Pending Approval</span>
              <span className="font-semibold text-yellow-600">
                {filteredPosts.filter(p => p.status === 'needs_approval').length}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Scheduled</span>
              <span className="font-semibold text-green-600">
                {filteredPosts.filter(p => p.status === 'scheduled').length}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 bg-gray-50 overflow-auto p-6">
        {view === 'calendar' ? (
          <CalendarView />
        ) : (
          <div className="space-y-4">
            {filteredPosts.map((post) => (
              <div key={post.id} className="card p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{post.title}</h3>
                      {getStatusBadge(post.status)}
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <span className="font-medium">{post.brand}</span>
                      <span>•</span>
                      <div className="flex items-center gap-1">
                        <CalendarIcon className="w-4 h-4" />
                        <span>{format(post.publishDate, 'MMM d, h:mm a')}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-2 text-gray-600 hover:text-primary-600 hover:bg-gray-100 rounded-lg transition-colors">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Master Copy */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Master Copy</h4>
                  <p className="text-gray-900 bg-gray-50 p-3 rounded-lg">{post.masterCopy}</p>
                </div>

                {/* Platform Variations */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Platform Variations</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {Object.entries(post.variations).map(([platform, content]) => (
                      <div key={platform} className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                        <div className="text-xs font-semibold text-gray-500 uppercase mb-1">
                          {platform}
                        </div>
                        <p className="text-sm text-gray-900">{content}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Platforms */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.platforms.map((platform) => (
                    <span key={platform} className="text-xs px-2.5 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">
                      {platform}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                {post.status === 'needs_approval' && (
                  <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                    <button className="btn-primary flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" />
                      Approve & Schedule
                    </button>
                    <button className="btn-secondary">
                      Edit
                    </button>
                    <button className="btn-secondary flex items-center gap-2">
                      <Send className="w-4 h-4" />
                      Send for Review
                    </button>
                  </div>
                )}

                {post.status === 'scheduled' && (
                  <div className="flex items-center gap-2 pt-4 border-t border-gray-200">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-sm text-green-700 font-medium">
                      Scheduled to publish on {format(post.publishDate, 'MMMM d, yyyy')} at {format(post.publishDate, 'h:mm a')}
                    </span>
                  </div>
                )}
              </div>
            ))}

            {filteredPosts.length === 0 && (
              <div className="card p-12 text-center">
                <CalendarIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No posts found</h3>
                <p className="text-gray-600 mb-6">
                  {filterStatus !== 'all' || selectedBrand !== 'all'
                    ? 'Try adjusting your filters'
                    : 'Get started by creating your first post'}
                </p>
                <button className="btn-primary inline-flex items-center gap-2">
                  <Plus className="w-4 h-4" />
                  Create New Post
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

