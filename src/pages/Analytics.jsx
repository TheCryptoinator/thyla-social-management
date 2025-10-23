import { useState } from 'react'
import {
  TrendingUp,
  TrendingDown,
  Download,
  Calendar,
  Users,
  MessageCircle,
  Heart,
  Share2,
  Eye,
  Target,
  Award,
  FileText
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  PieChart,
  Pie,
  Cell
} from 'recharts'

export default function Analytics() {
  const { brands } = useApp()
  const [selectedBrand, setSelectedBrand] = useState('all')
  const [timeRange, setTimeRange] = useState('30d')

  // Mock data for charts
  const engagementData = [
    { date: 'Oct 1', likes: 245, comments: 45, shares: 23 },
    { date: 'Oct 5', likes: 312, comments: 67, shares: 34 },
    { date: 'Oct 10', likes: 289, comments: 52, shares: 28 },
    { date: 'Oct 15', likes: 421, comments: 89, shares: 56 },
    { date: 'Oct 20', likes: 387, comments: 73, shares: 41 },
    { date: 'Oct 23', likes: 456, comments: 98, shares: 67 },
  ]

  const reachData = [
    { date: 'Week 1', organic: 12400, paid: 3200 },
    { date: 'Week 2', organic: 15800, paid: 4100 },
    { date: 'Week 3', organic: 14200, paid: 3800 },
    { date: 'Week 4', organic: 18900, paid: 5200 },
  ]

  const platformData = [
    { name: 'Instagram', value: 35, color: '#E4405F' },
    { name: 'LinkedIn', value: 28, color: '#0077B5' },
    { name: 'Twitter', value: 20, color: '#1DA1F2' },
    { name: 'Facebook', value: 17, color: '#4267B2' },
  ]

  const topPosts = [
    {
      id: 1,
      title: 'Q3 Investment Strategy Guide',
      platform: 'LinkedIn',
      reach: 24500,
      engagement: 1834,
      engagementRate: 7.5,
      brand: 'COMIT Capital'
    },
    {
      id: 2,
      title: 'Market Insights: October Trends',
      platform: 'Instagram',
      reach: 18200,
      engagement: 1456,
      engagementRate: 8.0,
      brand: 'COMIT Capital'
    },
    {
      id: 3,
      title: 'New Product Launch Announcement',
      platform: 'Facebook',
      reach: 15600,
      engagement: 987,
      engagementRate: 6.3,
      brand: 'Brand 2'
    },
  ]

  const stats = [
    {
      name: 'Total Reach',
      value: '124.5K',
      change: '+15.2%',
      trend: 'up',
      icon: Eye,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      name: 'Engagement Rate',
      value: '6.8%',
      change: '+2.1%',
      trend: 'up',
      icon: Heart,
      color: 'text-pink-600',
      bgColor: 'bg-pink-50',
    },
    {
      name: 'New Followers',
      value: '+2,345',
      change: '+18.4%',
      trend: 'up',
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      name: 'Avg Response Time',
      value: '1.2h',
      change: '-23.5%',
      trend: 'down',
      icon: MessageCircle,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
  ]

  return (
    <div className="p-4 lg:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
          <p className="mt-1 text-gray-600">Track performance across all brands and platforms</p>
        </div>
        <div className="flex items-center gap-3">
          {/* Time Range Selector */}
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="12m">Last 12 months</option>
          </select>

          {/* Brand Filter */}
          <select
            value={selectedBrand}
            onChange={(e) => setSelectedBrand(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="all">All Brands</option>
            {brands.map((brand) => (
              <option key={brand.id} value={brand.id}>{brand.name}</option>
            ))}
          </select>

          <button className="btn-primary flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export Report
          </button>
        </div>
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

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Engagement Over Time */}
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Engagement Over Time</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={engagementData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" stroke="#9ca3af" style={{ fontSize: '12px' }} />
              <YAxis stroke="#9ca3af" style={{ fontSize: '12px' }} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="likes" stroke="#0ea5e9" strokeWidth={2} name="Likes" />
              <Line type="monotone" dataKey="comments" stroke="#10b981" strokeWidth={2} name="Comments" />
              <Line type="monotone" dataKey="shares" stroke="#f59e0b" strokeWidth={2} name="Shares" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Reach by Type */}
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Reach: Organic vs Paid</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={reachData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" stroke="#9ca3af" style={{ fontSize: '12px' }} />
              <YAxis stroke="#9ca3af" style={{ fontSize: '12px' }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="organic" fill="#0ea5e9" name="Organic" radius={[8, 8, 0, 0]} />
              <Bar dataKey="paid" fill="#8b5cf6" name="Paid" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Platform Distribution & Top Posts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Platform Distribution */}
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Engagement by Platform</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={platformData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => `${entry.name} ${entry.value}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {platformData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Top Performing Posts */}
        <div className="card lg:col-span-2">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Top Performing Posts</h2>
              <Award className="w-5 h-5 text-yellow-500" />
            </div>
          </div>
          <div className="divide-y divide-gray-200">
            {topPosts.map((post, index) => (
              <div key={post.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold">
                      #{index + 1}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-sm font-semibold text-gray-900 mb-1">{post.title}</h3>
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <span>{post.brand}</span>
                          <span>•</span>
                          <span>{post.platform}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-green-600">{post.engagementRate}%</div>
                        <div className="text-xs text-gray-500">ER</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mt-3">
                      <div className="flex items-center gap-2 text-sm">
                        <Eye className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-600">{post.reach.toLocaleString()} reach</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Heart className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-600">{post.engagement.toLocaleString()} engagements</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Insights Summary */}
      <div className="card p-6 bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-white rounded-lg shadow-sm">
            <FileText className="w-6 h-6 text-purple-600" />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">AI-Generated Monthly Summary</h2>
            <div className="prose prose-sm max-w-none text-gray-700 space-y-3">
              <p>
                <strong className="text-gray-900">Performance Highlights:</strong> October showed strong growth with a 15.2% increase in total reach and 18.4% follower growth. Engagement rate improved to 6.8%, driven primarily by LinkedIn and Instagram content.
              </p>
              <p>
                <strong className="text-gray-900">Key Insights:</strong> Educational content (guides, how-tos) consistently outperformed promotional posts by 3x. Posts published between 9-11 AM on weekdays generated 45% more engagement. Video content drove 2.1x higher reach than static images.
              </p>
              <p>
                <strong className="text-gray-900">Recommended Actions:</strong>
              </p>
              <ol className="list-decimal list-inside space-y-1 ml-4">
                <li>Increase educational content frequency from 2x to 3x per week</li>
                <li>Shift more posting slots to the 9-11 AM window</li>
                <li>Produce at least one short-form video per brand per week</li>
              </ol>
              <p>
                <strong className="text-gray-900">Response Metrics:</strong> Average response time improved to 1.2 hours (down 23.5%), meeting the 3-hour SLA. Critical issues were resolved within 30 minutes in 94% of cases.
              </p>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <button className="btn-primary flex items-center gap-2">
                <Download className="w-4 h-4" />
                Download Full Report
              </button>
              <button className="btn-secondary">
                View Previous Reports
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

