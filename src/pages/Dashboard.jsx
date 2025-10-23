import { 
  TrendingUp, 
  TrendingDown, 
  Clock, 
  MessageSquare, 
  Calendar as CalendarIcon,
  AlertCircle,
  CheckCircle,
  Star
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { format } from 'date-fns'
import { useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const { metrics, inboxItems, contentCalendar, brands } = useApp()
  const navigate = useNavigate()

  const stats = [
    {
      name: 'Total Messages',
      value: metrics.totalMessages,
      change: '+12%',
      trend: 'up',
      icon: MessageSquare,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      name: 'Pending Reviews',
      value: metrics.pendingReviews,
      change: '-8%',
      trend: 'down',
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
    },
    {
      name: 'Scheduled Posts',
      value: metrics.scheduledPosts,
      change: '+23',
      trend: 'up',
      icon: CalendarIcon,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      name: 'Avg Response Time',
      value: metrics.avgResponseTime,
      change: '-15%',
      trend: 'down',
      icon: Clock,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
  ]

  const urgentItems = inboxItems
    .filter(item => item.priority === 'critical' && item.status === 'needs_review')
    .slice(0, 3)

  const upcomingPosts = contentCalendar
    .filter(item => item.status !== 'published')
    .sort((a, b) => new Date(a.publishDate) - new Date(b.publishDate))
    .slice(0, 4)

  return (
    <div className="p-4 lg:p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-gray-600">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="card p-6">
            <div className="flex items-center justify-between">
              <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div className={`flex items-center gap-1 text-sm font-medium ${
                stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}>
                {stat.trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                {stat.change}
              </div>
            </div>
            <div className="mt-4">
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-sm text-gray-600 mt-1">{stat.name}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Urgent Items */}
        <div className="card">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Urgent Items</h2>
              <span className="badge badge-danger">{urgentItems.length}</span>
            </div>
          </div>
          <div className="divide-y divide-gray-200">
            {urgentItems.length === 0 ? (
              <div className="p-8 text-center">
                <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
                <p className="text-gray-600">All caught up! No urgent items.</p>
              </div>
            ) : (
              urgentItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigate('/inbox')}
                  className="w-full p-4 hover:bg-gray-50 transition-colors text-left"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-medium text-gray-500">{item.brand}</span>
                        <span className="text-xs text-gray-400">•</span>
                        <span className="text-xs text-gray-500">{item.platform}</span>
                        {item.rating && (
                          <>
                            <span className="text-xs text-gray-400">•</span>
                            <div className="flex items-center gap-1">
                              <Star className="w-3 h-3 text-yellow-400 fill-current" />
                              <span className="text-xs text-gray-500">{item.rating}</span>
                            </div>
                          </>
                        )}
                      </div>
                      <p className="text-sm text-gray-900 font-medium mb-1">{item.author}</p>
                      <p className="text-sm text-gray-600 line-clamp-2">{item.message}</p>
                      <p className="text-xs text-gray-500 mt-2">
                        {format(item.timestamp, 'h:mm a')} • {format(item.timestamp, 'MMM d')}
                      </p>
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>
          {urgentItems.length > 0 && (
            <div className="p-4 border-t border-gray-200">
              <button 
                onClick={() => navigate('/inbox')}
                className="w-full text-center text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors"
              >
                View All in Inbox →
              </button>
            </div>
          )}
        </div>

        {/* Upcoming Posts */}
        <div className="card">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Upcoming Posts</h2>
              <span className="text-sm text-gray-500">{upcomingPosts.length} scheduled</span>
            </div>
          </div>
          <div className="divide-y divide-gray-200">
            {upcomingPosts.map((post) => (
              <button
                key={post.id}
                onClick={() => navigate('/calendar')}
                className="w-full p-4 hover:bg-gray-50 transition-colors text-left"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-medium text-gray-500">{post.brand}</span>
                      <span className={`badge ${
                        post.status === 'scheduled' ? 'badge-success' : 'badge-warning'
                      }`}>
                        {post.status.replace('_', ' ')}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-gray-900 mb-1">{post.title}</p>
                    <div className="flex flex-wrap gap-1 mb-2">
                      {post.platforms.map((platform) => (
                        <span key={platform} className="text-xs px-2 py-0.5 bg-gray-100 text-gray-700 rounded">
                          {platform}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-gray-500">
                      {format(post.publishDate, 'MMM d, h:mm a')}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
          <div className="p-4 border-t border-gray-200">
            <button 
              onClick={() => navigate('/calendar')}
              className="w-full text-center text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors"
            >
              View Full Calendar →
            </button>
          </div>
        </div>
      </div>

      {/* Brand Overview */}
      <div className="card">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Brand Performance</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {brands.map((brand) => (
              <button
                key={brand.id}
                onClick={() => navigate('/brands')}
                className="w-full p-4 border-2 border-gray-100 rounded-lg hover:border-primary-200 transition-colors text-left"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div 
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-semibold"
                    style={{ backgroundColor: brand.color }}
                  >
                    {brand.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{brand.name}</h3>
                    <p className="text-xs text-gray-500">{brand.platforms.length} platforms</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1">
                  {brand.platforms.map((platform) => (
                    <span key={platform} className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded">
                      {platform}
                    </span>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-lg font-semibold text-gray-900">
                      {metrics.thisWeekEngagement}
                    </div>
                    <div className="text-xs text-gray-500">Engagement</div>
                  </div>
                  <div>
                    <div className="text-lg font-semibold text-gray-900">
                      {metrics.thisWeekFollowers}
                    </div>
                    <div className="text-xs text-gray-500">Followers</div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button 
          onClick={() => navigate('/inbox')}
          className="card p-6 text-left hover:shadow-md transition-shadow group"
        >
          <MessageSquare className="w-8 h-8 text-primary-600 mb-3 group-hover:scale-110 transition-transform" />
          <h3 className="font-semibold text-gray-900 mb-1">Review Inbox</h3>
          <p className="text-sm text-gray-600">Check and respond to pending messages</p>
        </button>
        <button 
          onClick={() => navigate('/calendar')}
          className="card p-6 text-left hover:shadow-md transition-shadow group"
        >
          <CalendarIcon className="w-8 h-8 text-green-600 mb-3 group-hover:scale-110 transition-transform" />
          <h3 className="font-semibold text-gray-900 mb-1">Schedule Content</h3>
          <p className="text-sm text-gray-600">Plan your upcoming posts</p>
        </button>
        <button 
          onClick={() => navigate('/analytics')}
          className="card p-6 text-left hover:shadow-md transition-shadow group"
        >
          <TrendingUp className="w-8 h-8 text-purple-600 mb-3 group-hover:scale-110 transition-transform" />
          <h3 className="font-semibold text-gray-900 mb-1">View Analytics</h3>
          <p className="text-sm text-gray-600">See detailed performance metrics</p>
        </button>
      </div>
    </div>
  )
}

