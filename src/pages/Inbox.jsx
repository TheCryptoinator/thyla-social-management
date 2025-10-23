import { useState } from 'react'
import { 
  Filter, 
  Search, 
  Star, 
  Send, 
  CheckCircle, 
  AlertCircle,
  MessageSquare,
  ThumbsUp,
  ThumbsDown,
  Clock
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { format } from 'date-fns'

export default function Inbox() {
  const { inboxItems, brands } = useApp()
  const [filter, setFilter] = useState('all')
  const [selectedBrand, setSelectedBrand] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedItem, setSelectedItem] = useState(null)

  const filteredItems = inboxItems.filter(item => {
    if (filter !== 'all' && item.status !== filter) return false
    if (selectedBrand !== 'all' && item.brand !== selectedBrand) return false
    if (searchQuery && !item.message.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !item.author.toLowerCase().includes(searchQuery.toLowerCase())) return false
    return true
  })

  const getSentimentIcon = (sentiment) => {
    switch (sentiment) {
      case 'positive': return <ThumbsUp className="w-4 h-4 text-green-500" />
      case 'negative': return <ThumbsDown className="w-4 h-4 text-red-500" />
      default: return <MessageSquare className="w-4 h-4 text-gray-400" />
    }
  }

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'critical': return <span className="badge badge-danger">Critical</span>
      case 'priority': return <span className="badge badge-warning">Priority</span>
      default: return <span className="badge badge-info">Normal</span>
    }
  }

  return (
    <div className="h-full flex">
      {/* Sidebar - Filters */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Inbox</h1>
          
          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search messages..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          {/* Status Filter */}
          <div className="space-y-2">
            <button
              onClick={() => setFilter('all')}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'all' ? 'bg-primary-50 text-primary-700' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <span>All Messages</span>
              <span className="badge badge-info">{inboxItems.length}</span>
            </button>
            <button
              onClick={() => setFilter('needs_review')}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'needs_review' ? 'bg-primary-50 text-primary-700' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <span>Needs Review</span>
              <span className="badge badge-warning">
                {inboxItems.filter(i => i.status === 'needs_review').length}
              </span>
            </button>
            <button
              onClick={() => setFilter('approved')}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'approved' ? 'bg-primary-50 text-primary-700' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <span>Approved</span>
              <span className="badge badge-success">
                {inboxItems.filter(i => i.status === 'approved').length}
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

        {/* Message List */}
        <div className="flex-1 overflow-y-auto">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className={`w-full text-left p-4 border-b border-gray-200 hover:bg-gray-50 transition-colors ${
                selectedItem?.id === item.id ? 'bg-primary-50' : ''
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  {getSentimentIcon(item.sentiment)}
                  <span className="text-sm font-semibold text-gray-900">{item.author}</span>
                </div>
                {getPriorityBadge(item.priority)}
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs text-gray-500">{item.brand}</span>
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
              <p className="text-sm text-gray-700 line-clamp-2 mb-2">{item.message}</p>
              <p className="text-xs text-gray-500 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {format(item.timestamp, 'h:mm a, MMM d')}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content - Message Detail */}
      <div className="flex-1 flex flex-col bg-gray-50">
        {selectedItem ? (
          <>
            {/* Header */}
            <div className="bg-white border-b border-gray-200 p-6">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-xl font-semibold text-gray-900">{selectedItem.author}</h2>
                    {getPriorityBadge(selectedItem.priority)}
                    {getSentimentIcon(selectedItem.sentiment)}
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-500">
                    <span>{selectedItem.brand}</span>
                    <span>•</span>
                    <span>{selectedItem.platform}</span>
                    <span>•</span>
                    <span>{selectedItem.type}</span>
                    {selectedItem.rating && (
                      <>
                        <span>•</span>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < selectedItem.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                </div>
                <span className="text-sm text-gray-500">
                  {format(selectedItem.timestamp, 'h:mm a, MMMM d, yyyy')}
                </span>
              </div>
            </div>

            {/* Message */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="max-w-3xl mx-auto space-y-6">
                {/* Original Message */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">Original Message</h3>
                  <div className="card p-4">
                    <p className="text-gray-900">{selectedItem.message}</p>
                  </div>
                </div>

                {/* AI Draft Reply */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-semibold text-gray-700">AI-Generated Reply</h3>
                    <span className="text-xs px-2 py-1 bg-purple-100 text-purple-700 rounded">
                      AI Draft
                    </span>
                  </div>
                  <div className="card p-4 bg-purple-50 border-purple-200">
                    <textarea
                      className="w-full bg-white border border-gray-300 rounded-lg p-3 text-gray-900 focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                      rows={4}
                      defaultValue={selectedItem.draftReply}
                    />
                    <div className="mt-3 flex items-center gap-2 text-xs text-gray-600">
                      <AlertCircle className="w-4 h-4" />
                      <span>Review and edit before sending. This draft is based on your brand voice guidelines.</span>
                    </div>
                  </div>
                </div>

                {/* Suggested Actions */}
                {selectedItem.priority === 'critical' && (
                  <div className="card p-4 bg-red-50 border-red-200">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-sm font-semibold text-red-900 mb-1">Critical Priority</h4>
                        <p className="text-sm text-red-800">
                          This message requires immediate attention. Consider escalating to Kyllie/Erin.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Action Bar */}
            <div className="bg-white border-t border-gray-200 p-6">
              <div className="max-w-3xl mx-auto flex items-center gap-3">
                <button className="btn-primary flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  Approve & Send
                </button>
                <button className="btn-secondary flex items-center gap-2">
                  <Send className="w-4 h-4" />
                  Send to Approval
                </button>
                <button className="btn-secondary">
                  Edit Draft
                </button>
                <button className="ml-auto text-sm text-gray-600 hover:text-gray-900">
                  Skip for Now
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-center p-8">
            <div>
              <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No message selected</h3>
              <p className="text-gray-600">
                Select a message from the list to view and respond
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

