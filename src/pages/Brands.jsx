import { useState } from 'react'
import {
  Plus,
  Edit,
  Trash2,
  Save,
  X,
  ExternalLink,
  MessageSquare,
  Calendar,
  BarChart3,
  CheckCircle,
  Settings,
  FileText
} from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Brands() {
  const { brands } = useApp()
  const [selectedBrand, setSelectedBrand] = useState(brands[0])
  const [isEditing, setIsEditing] = useState(false)

  const brandVoiceExample = {
    audience: 'Investors, financial professionals, entrepreneurs',
    promises: 'Strategic investment insights, transparent communication, long-term value creation',
    toneSliders: {
      friendly: 7,
      formal: 6,
      professional: 9,
      conversational: 5,
    },
    tabooTopics: ['Political opinions', 'Unverified claims', 'Guaranteed returns'],
    responseExamples: [
      {
        type: 'Praise',
        trigger: 'Thank you, great post, love this',
        short: 'Thank you! We appreciate your support.',
        long: 'Thank you so much! We\'re glad you found this valuable. Make sure to follow us for more insights.',
        cta: 'Follow for more',
      },
      {
        type: 'Complaint',
        trigger: 'Disappointed, unhappy, issue, problem',
        short: 'We sincerely apologize. Please DM us to resolve this.',
        long: 'We sincerely apologize for this experience. This is not up to our standards. Please send us a DM with your details so we can make this right immediately.',
        cta: 'DM us',
        escalation: 'Kyllie/Erin',
      },
      {
        type: 'Pricing Question',
        trigger: 'Price, cost, how much, fee',
        short: 'DM us for personalized pricing details.',
        long: 'Thanks for your interest! Our pricing is tailored to your specific needs. Please DM us with more details about your situation, and we\'ll provide you with a personalized quote.',
        cta: 'DM for quote',
      },
    ],
  }

  const triagleMatrix = [
    { priority: 'Critical', sla: '≤30 min', examples: 'Safety, legal, PR crisis', escalation: 'Kyllie/Erin' },
    { priority: 'Priority', sla: '≤1 hour', examples: 'Sales inquiries, client questions', escalation: 'Team lead' },
    { priority: 'Normal', sla: '3x daily', examples: 'General questions, engagement', escalation: 'Standard queue' },
    { priority: 'Reviews', sla: '≤24 hours', examples: 'All reviews (<3★ → 1 hour)', escalation: 'Manager for <3★' },
  ]

  return (
    <div className="h-full flex">
      {/* Sidebar - Brand List */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-gray-900">Brands</h1>
            <button className="p-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors">
              <Plus className="w-5 h-5" />
            </button>
          </div>
          <p className="text-sm text-gray-600">Manage brand settings, voice, and workflows</p>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {brands.map((brand) => (
            <button
              key={brand.id}
              onClick={() => setSelectedBrand(brand)}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                selectedBrand?.id === brand.id
                  ? 'border-primary-500 bg-primary-50 shadow-sm'
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold text-lg"
                  style={{ backgroundColor: brand.color }}
                >
                  {brand.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 truncate">{brand.name}</h3>
                  <p className="text-xs text-gray-500">{brand.platforms.length} platforms</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-1">
                {brand.platforms.map((platform) => (
                  <span key={platform} className="text-xs px-2 py-0.5 bg-gray-100 text-gray-700 rounded">
                    {platform}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content - Brand Details */}
      <div className="flex-1 bg-gray-50 overflow-auto">
        {selectedBrand ? (
          <div className="p-6 lg:p-8 max-w-5xl mx-auto space-y-6">
            {/* Header */}
            <div className="card p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div
                    className="w-16 h-16 rounded-xl flex items-center justify-center text-white font-bold text-2xl shadow-lg"
                    style={{ backgroundColor: selectedBrand.color }}
                  >
                    {selectedBrand.name.charAt(0)}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-1">{selectedBrand.name}</h2>
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <span>{selectedBrand.platforms.length} connected platforms</span>
                      <span className="flex items-center gap-1">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        Active
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="btn-primary flex items-center gap-2"
                >
                  {isEditing ? (
                    <>
                      <Save className="w-4 h-4" />
                      Save Changes
                    </>
                  ) : (
                    <>
                      <Edit className="w-4 h-4" />
                      Edit Brand
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="card p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 rounded-lg">
                    <MessageSquare className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Messages</div>
                    <div className="text-xl font-bold text-gray-900">156</div>
                  </div>
                </div>
              </div>
              <div className="card p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-50 rounded-lg">
                    <Calendar className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Scheduled</div>
                    <div className="text-xl font-bold text-gray-900">23</div>
                  </div>
                </div>
              </div>
              <div className="card p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-50 rounded-lg">
                    <BarChart3 className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Engagement</div>
                    <div className="text-xl font-bold text-gray-900">+15%</div>
                  </div>
                </div>
              </div>
              <div className="card p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-yellow-50 rounded-lg">
                    <FileText className="w-5 h-5 text-yellow-600" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Avg Response</div>
                    <div className="text-xl font-bold text-gray-900">1.2h</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Brand Voice Card */}
            <div className="card">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">Brand Voice Card</h3>
                  <button className="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1">
                    <ExternalLink className="w-4 h-4" />
                    Use in AI
                  </button>
                </div>
              </div>
              <div className="p-6 space-y-6">
                {/* Audience */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Target Audience</label>
                  {isEditing ? (
                    <input
                      type="text"
                      defaultValue={brandVoiceExample.audience}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  ) : (
                    <p className="text-gray-900 bg-gray-50 p-3 rounded-lg">{brandVoiceExample.audience}</p>
                  )}
                </div>

                {/* Promises */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Brand Promises</label>
                  {isEditing ? (
                    <textarea
                      defaultValue={brandVoiceExample.promises}
                      rows={2}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  ) : (
                    <p className="text-gray-900 bg-gray-50 p-3 rounded-lg">{brandVoiceExample.promises}</p>
                  )}
                </div>

                {/* Tone Sliders */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">Tone Guidelines</label>
                  <div className="space-y-4">
                    {Object.entries(brandVoiceExample.toneSliders).map(([tone, value]) => (
                      <div key={tone}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-gray-700 capitalize">{tone}</span>
                          <span className="text-sm font-semibold text-gray-900">{value}/10</span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary-500 rounded-full"
                            style={{ width: `${value * 10}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Taboo Topics */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Taboo Topics</label>
                  <div className="flex flex-wrap gap-2">
                    {brandVoiceExample.tabooTopics.map((topic) => (
                      <span key={topic} className="px-3 py-1 bg-red-50 text-red-700 text-sm rounded-full border border-red-200">
                        {topic}
                        {isEditing && (
                          <button className="ml-2 text-red-600 hover:text-red-800">
                            <X className="w-3 h-3 inline" />
                          </button>
                        )}
                      </span>
                    ))}
                    {isEditing && (
                      <button className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full border border-gray-300 hover:bg-gray-200">
                        + Add Topic
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Response Library */}
            <div className="card">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">Response Library</h3>
                  <button className="btn-secondary flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    Add Template
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Type</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Triggers</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Response</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">CTA</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Escalation</th>
                      <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {brandVoiceExample.responseExamples.map((example, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <span className="badge badge-info">{example.type}</span>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-sm text-gray-600 truncate max-w-xs">{example.trigger}</p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-sm text-gray-900 line-clamp-2">{example.long}</p>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-gray-700">{example.cta}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-gray-600">{example.escalation || '—'}</span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button className="p-1 text-gray-600 hover:text-primary-600">
                              <Edit className="w-4 h-4" />
                            </button>
                            <button className="p-1 text-gray-600 hover:text-red-600">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Triage & SLA Matrix */}
            <div className="card">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Triage & SLA Matrix</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Priority</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">SLA</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Examples</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Escalation To</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {triagleMatrix.map((item, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <span className={`badge ${
                            item.priority === 'Critical' ? 'badge-danger' :
                            item.priority === 'Priority' ? 'badge-warning' :
                            item.priority === 'Reviews' ? 'badge-info' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {item.priority}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm font-medium text-gray-900">{item.sla}</span>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-sm text-gray-700">{item.examples}</p>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-gray-700">{item.escalation}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Connected Platforms */}
            <div className="card">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">Connected Platforms</h3>
                  <button className="btn-secondary flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    Connect Platform
                  </button>
                </div>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {selectedBrand.platforms.map((platform) => (
                    <div key={platform} className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary-300 transition-colors">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold text-gray-900">{platform}</h4>
                        <div className="flex items-center gap-1">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-xs text-gray-600">Connected</span>
                        </div>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Last sync</span>
                          <span className="text-gray-900">2 min ago</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Messages</span>
                          <span className="text-gray-900">12 pending</span>
                        </div>
                      </div>
                      <div className="mt-4 pt-4 border-t border-gray-200 flex items-center gap-2">
                        <button className="flex-1 text-xs py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
                          <Settings className="w-3 h-3 inline mr-1" />
                          Settings
                        </button>
                        <button className="text-xs py-2 px-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                          Disconnect
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-center p-8">
            <div>
              <Settings className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No brand selected</h3>
              <p className="text-gray-600">Select a brand from the list to view and edit settings</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

