import { useState } from 'react'
import {
  Settings as SettingsIcon,
  User,
  Bell,
  Shield,
  Database,
  Key,
  Globe,
  Mail,
  Smartphone,
  Save,
  RefreshCw,
  AlertCircle,
  CheckCircle,
  Eye,
  EyeOff,
  Trash2,
  Download,
  Upload,
  Zap
} from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Settings() {
  const { brands } = useApp()
  const [activeTab, setActiveTab] = useState('profile')
  const [showApiKey, setShowApiKey] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const [profile, setProfile] = useState({
    name: 'Josh Sack',
    email: 'josh@thyla.com',
    role: 'Admin',
    timezone: 'Africa/Johannesburg',
    language: 'en',
    avatar: null
  })

  const [notifications, setNotifications] = useState({
    email: {
      newMessages: true,
      urgentAlerts: true,
      weeklyReports: true,
      systemUpdates: false
    },
    push: {
      criticalMessages: true,
      approvalRequests: true,
      scheduledPosts: false,
      mentions: true
    },
    slack: {
      enabled: false,
      webhookUrl: '',
      channel: '#social-alerts'
    },
    whatsapp: {
      enabled: true,
      phoneNumber: '+27 82 123 4567',
      groupId: 'COMIT_ALERTS'
    }
  })

  const [integrations, setIntegrations] = useState({
    notion: {
      enabled: true,
      apiKey: 'secret_xxx...',
      databaseId: 'xxx-xxx-xxx',
      lastSync: '2024-10-23T10:30:00Z'
    },
    make: {
      enabled: true,
      webhookUrl: 'https://hook.integromat.com/xxx',
      lastRun: '2024-10-23T10:25:00Z'
    },
    openai: {
      enabled: true,
      apiKey: 'sk-xxx...',
      model: 'gpt-4',
      lastUsed: '2024-10-23T10:28:00Z'
    },
    googleSheets: {
      enabled: true,
      spreadsheetId: 'xxx',
      lastSync: '2024-10-23T10:20:00Z'
    }
  })

  const [security, setSecurity] = useState({
    twoFactor: false,
    sessionTimeout: 24,
    ipWhitelist: [],
    auditLog: true,
    dataRetention: 365
  })

  const [automation, setAutomation] = useState({
    autoReply: {
      enabled: true,
      confidence: 0.8,
      maxPerDay: 50
    },
    scheduling: {
      enabled: true,
      bufferTime: 5,
      timezone: 'Africa/Johannesburg'
    },
    reporting: {
      enabled: true,
      frequency: 'weekly',
      recipients: ['josh@thyla.com', 'kyllie@thyla.com']
    }
  })

  const tabs = [
    { id: 'profile', name: 'Profile', icon: User },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'integrations', name: 'Integrations', icon: Globe },
    { id: 'security', name: 'Security', icon: Shield },
    { id: 'automation', name: 'Automation', icon: Zap },
    { id: 'data', name: 'Data & Backup', icon: Database }
  ]

  const handleSave = async (section) => {
    setSaving(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch (error) {
      console.error('Error saving settings:', error)
    } finally {
      setSaving(false)
    }
  }

  const handleExport = () => {
    const data = {
      profile,
      notifications,
      integrations,
      security,
      automation,
      brands,
      timestamp: new Date().toISOString()
    }
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `thyla-settings-${new Date().toISOString().split('T')[0]}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleImport = (event) => {
    const file = event.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result)
          // Apply imported settings
          console.log('Imported settings:', data)
        } catch (error) {
          console.error('Error importing settings:', error)
        }
      }
      reader.readAsText(file)
    }
  }

  const renderProfile = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-6">
        <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center">
          <User className="w-10 h-10 text-primary-600" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{profile.name}</h3>
          <p className="text-gray-600">{profile.email}</p>
          <span className="badge badge-info">{profile.role}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
          <input
            type="text"
            value={profile.name}
            onChange={(e) => setProfile({...profile, name: e.target.value})}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
          <input
            type="email"
            value={profile.email}
            onChange={(e) => setProfile({...profile, email: e.target.value})}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Timezone</label>
          <select
            value={profile.timezone}
            onChange={(e) => setProfile({...profile, timezone: e.target.value})}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="Africa/Johannesburg">Africa/Johannesburg</option>
            <option value="UTC">UTC</option>
            <option value="America/New_York">America/New_York</option>
            <option value="Europe/London">Europe/London</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Language</label>
          <select
            value={profile.language}
            onChange={(e) => setProfile({...profile, language: e.target.value})}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="en">English</option>
            <option value="af">Afrikaans</option>
            <option value="zu">Zulu</option>
          </select>
        </div>
      </div>
    </div>
  )

  const renderNotifications = () => (
    <div className="space-y-8">
      {/* Email Notifications */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Mail className="w-5 h-5" />
          Email Notifications
        </h3>
        <div className="space-y-4">
          {Object.entries(notifications.email).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between">
              <div>
                <div className="font-medium text-gray-900 capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </div>
                <div className="text-sm text-gray-600">
                  {key === 'newMessages' && 'Get notified of new messages and comments'}
                  {key === 'urgentAlerts' && 'Critical priority items requiring immediate attention'}
                  {key === 'weeklyReports' && 'Weekly performance summaries and insights'}
                  {key === 'systemUpdates' && 'Platform updates and maintenance notifications'}
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={value}
                  onChange={(e) => setNotifications({
                    ...notifications,
                    email: {...notifications.email, [key]: e.target.checked}
                  })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Push Notifications */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Smartphone className="w-5 h-5" />
          Push Notifications
        </h3>
        <div className="space-y-4">
          {Object.entries(notifications.push).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between">
              <div>
                <div className="font-medium text-gray-900 capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </div>
                <div className="text-sm text-gray-600">
                  {key === 'criticalMessages' && 'Immediate alerts for critical priority items'}
                  {key === 'approvalRequests' && 'Content approval requests'}
                  {key === 'scheduledPosts' && 'Post publishing confirmations'}
                  {key === 'mentions' && 'Brand mentions and tags'}
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={value}
                  onChange={(e) => setNotifications({
                    ...notifications,
                    push: {...notifications.push, [key]: e.target.checked}
                  })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* WhatsApp Integration */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Smartphone className="w-5 h-5" />
          WhatsApp Integration
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-gray-900">Enable WhatsApp Alerts</div>
              <div className="text-sm text-gray-600">Send critical alerts via WhatsApp</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={notifications.whatsapp.enabled}
                onChange={(e) => setNotifications({
                  ...notifications,
                  whatsapp: {...notifications.whatsapp, enabled: e.target.checked}
                })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
            </label>
          </div>
          {notifications.whatsapp.enabled && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                <input
                  type="text"
                  value={notifications.whatsapp.phoneNumber}
                  onChange={(e) => setNotifications({
                    ...notifications,
                    whatsapp: {...notifications.whatsapp, phoneNumber: e.target.value}
                  })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Group ID</label>
                <input
                  type="text"
                  value={notifications.whatsapp.groupId}
                  onChange={(e) => setNotifications({
                    ...notifications,
                    whatsapp: {...notifications.whatsapp, groupId: e.target.value}
                  })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )

  const renderIntegrations = () => (
    <div className="space-y-6">
      {Object.entries(integrations).map(([key, integration]) => (
        <div key={key} className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                <Globe className="w-5 h-5 text-primary-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</h3>
                <p className="text-sm text-gray-600">
                  {integration.lastSync && `Last sync: ${new Date(integration.lastSync).toLocaleString()}`}
                  {integration.lastRun && `Last run: ${new Date(integration.lastRun).toLocaleString()}`}
                  {integration.lastUsed && `Last used: ${new Date(integration.lastUsed).toLocaleString()}`}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className={`badge ${integration.enabled ? 'badge-success' : 'badge-danger'}`}>
                {integration.enabled ? 'Connected' : 'Disconnected'}
              </span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={integration.enabled}
                  onChange={(e) => setIntegrations({
                    ...integrations,
                    [key]: {...integration, enabled: e.target.checked}
                  })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
              </label>
            </div>
          </div>
          
          {integration.enabled && (
            <div className="space-y-4">
              {Object.entries(integration).filter(([k]) => k !== 'enabled' && k !== 'lastSync' && k !== 'lastRun' && k !== 'lastUsed').map(([field, value]) => (
                <div key={field}>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 capitalize">
                    {field.replace(/([A-Z])/g, ' $1').trim()}
                  </label>
                  <div className="relative">
                    <input
                      type={field.includes('Key') || field.includes('Id') ? (showApiKey ? 'text' : 'password') : 'text'}
                      value={value}
                      onChange={(e) => setIntegrations({
                        ...integrations,
                        [key]: {...integration, [field]: e.target.value}
                      })}
                      className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                    {(field.includes('Key') || field.includes('Id')) && (
                      <button
                        type="button"
                        onClick={() => setShowApiKey(!showApiKey)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  )

  const renderSecurity = () => (
    <div className="space-y-6">
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Two-Factor Authentication</h3>
        <div className="flex items-center justify-between">
          <div>
            <div className="font-medium text-gray-900">Enable 2FA</div>
            <div className="text-sm text-gray-600">Add an extra layer of security to your account</div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={security.twoFactor}
              onChange={(e) => setSecurity({...security, twoFactor: e.target.checked})}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
          </label>
        </div>
      </div>

      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Session Management</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Session Timeout (hours)</label>
            <select
              value={security.sessionTimeout}
              onChange={(e) => setSecurity({...security, sessionTimeout: parseInt(e.target.value)})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value={1}>1 hour</option>
              <option value={8}>8 hours</option>
              <option value={24}>24 hours</option>
              <option value={168}>7 days</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Data Retention (days)</label>
            <select
              value={security.dataRetention}
              onChange={(e) => setSecurity({...security, dataRetention: parseInt(e.target.value)})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value={30}>30 days</option>
              <option value={90}>90 days</option>
              <option value={365}>1 year</option>
              <option value={1095}>3 years</option>
            </select>
          </div>
        </div>
      </div>

      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Audit Logging</h3>
        <div className="flex items-center justify-between">
          <div>
            <div className="font-medium text-gray-900">Enable Audit Logs</div>
            <div className="text-sm text-gray-600">Track all user actions and system changes</div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={security.auditLog}
              onChange={(e) => setSecurity({...security, auditLog: e.target.checked})}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
          </label>
        </div>
      </div>
    </div>
  )

  const renderAutomation = () => (
    <div className="space-y-6">
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Auto-Reply Settings</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-gray-900">Enable Auto-Reply</div>
              <div className="text-sm text-gray-600">Automatically generate and send AI replies</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={automation.autoReply.enabled}
                onChange={(e) => setAutomation({
                  ...automation,
                  autoReply: {...automation.autoReply, enabled: e.target.checked}
                })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
            </label>
          </div>
          {automation.autoReply.enabled && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Confidence Threshold</label>
                <input
                  type="range"
                  min="0.5"
                  max="1"
                  step="0.1"
                  value={automation.autoReply.confidence}
                  onChange={(e) => setAutomation({
                    ...automation,
                    autoReply: {...automation.autoReply, confidence: parseFloat(e.target.value)}
                  })}
                  className="w-full"
                />
                <div className="text-sm text-gray-600 mt-1">{(automation.autoReply.confidence * 100).toFixed(0)}% confidence required</div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Max Auto-Replies per Day</label>
                <input
                  type="number"
                  value={automation.autoReply.maxPerDay}
                  onChange={(e) => setAutomation({
                    ...automation,
                    autoReply: {...automation.autoReply, maxPerDay: parseInt(e.target.value)}
                  })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Content Scheduling</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-gray-900">Auto-Schedule Content</div>
              <div className="text-sm text-gray-600">Automatically schedule approved content</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={automation.scheduling.enabled}
                onChange={(e) => setAutomation({
                  ...automation,
                  scheduling: {...automation.scheduling, enabled: e.target.checked}
                })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
            </label>
          </div>
          {automation.scheduling.enabled && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Buffer Time (minutes)</label>
                <input
                  type="number"
                  value={automation.scheduling.bufferTime}
                  onChange={(e) => setAutomation({
                    ...automation,
                    scheduling: {...automation.scheduling, bufferTime: parseInt(e.target.value)}
                  })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Timezone</label>
                <select
                  value={automation.scheduling.timezone}
                  onChange={(e) => setAutomation({
                    ...automation,
                    scheduling: {...automation.scheduling, timezone: e.target.value}
                  })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="Africa/Johannesburg">Africa/Johannesburg</option>
                  <option value="UTC">UTC</option>
                  <option value="America/New_York">America/New_York</option>
                </select>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Automated Reporting</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-gray-900">Enable Auto-Reports</div>
              <div className="text-sm text-gray-600">Automatically generate and send reports</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={automation.reporting.enabled}
                onChange={(e) => setAutomation({
                  ...automation,
                  reporting: {...automation.reporting, enabled: e.target.checked}
                })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
            </label>
          </div>
          {automation.reporting.enabled && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Frequency</label>
                <select
                  value={automation.reporting.frequency}
                  onChange={(e) => setAutomation({
                    ...automation,
                    reporting: {...automation.reporting, frequency: e.target.value}
                  })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Recipients</label>
                <textarea
                  value={automation.reporting.recipients.join(', ')}
                  onChange={(e) => setAutomation({
                    ...automation,
                    reporting: {...automation.reporting, recipients: e.target.value.split(', ')}
                  })}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="email1@example.com, email2@example.com"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )

  const renderData = () => (
    <div className="space-y-6">
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Data Export & Import</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Export Settings</h4>
            <p className="text-sm text-gray-600 mb-4">Download all your settings and configuration</p>
            <button
              onClick={handleExport}
              className="btn-primary flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Export Settings
            </button>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Import Settings</h4>
            <p className="text-sm text-gray-600 mb-4">Upload previously exported settings</p>
            <label className="btn-secondary flex items-center gap-2 cursor-pointer">
              <Upload className="w-4 h-4" />
              Import Settings
              <input
                type="file"
                accept=".json"
                onChange={handleImport}
                className="hidden"
              />
            </label>
          </div>
        </div>
      </div>

      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Database Management</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-gray-900">Database Size</div>
              <div className="text-sm text-gray-600">Current database size: 2.4 MB</div>
            </div>
            <button className="btn-secondary flex items-center gap-2">
              <Database className="w-4 h-4" />
              Optimize
            </button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-gray-900">Backup Database</div>
              <div className="text-sm text-gray-600">Create a backup of all data</div>
            </div>
            <button className="btn-secondary flex items-center gap-2">
              <Download className="w-4 h-4" />
              Backup
            </button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-gray-900 text-red-600">Reset Database</div>
              <div className="text-sm text-gray-600">⚠️ This will delete all data permanently</div>
            </div>
            <button className="btn-secondary text-red-600 hover:bg-red-50 flex items-center gap-2">
              <Trash2 className="w-4 h-4" />
              Reset
            </button>
          </div>
        </div>
      </div>

      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">System Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <div className="font-medium text-gray-900">Version</div>
            <div className="text-gray-600">1.0.0</div>
          </div>
          <div>
            <div className="font-medium text-gray-900">Last Updated</div>
            <div className="text-gray-600">2024-10-23</div>
          </div>
          <div>
            <div className="font-medium text-gray-900">Database</div>
            <div className="text-gray-600">SQLite 3.45.0</div>
          </div>
          <div>
            <div className="font-medium text-gray-900">Uptime</div>
            <div className="text-gray-600">2 days, 14 hours</div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderContent = () => {
    switch (activeTab) {
      case 'profile': return renderProfile()
      case 'notifications': return renderNotifications()
      case 'integrations': return renderIntegrations()
      case 'security': return renderSecurity()
      case 'automation': return renderAutomation()
      case 'data': return renderData()
      default: return renderProfile()
    }
  }

  return (
    <div className="h-full flex">
      {/* Sidebar */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
          <p className="text-sm text-gray-600 mt-1">Manage your account and system preferences</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-primary-50 text-primary-700'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              <span>{tab.name}</span>
            </button>
          ))}
        </nav>

        {/* Save Button */}
        <div className="p-4 border-t border-gray-200">
          <button
            onClick={() => handleSave(activeTab)}
            disabled={saving}
            className={`w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg font-medium transition-colors ${
              saving
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : saved
                ? 'bg-green-100 text-green-700'
                : 'bg-primary-600 hover:bg-primary-700 text-white'
            }`}
          >
            {saving ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                Saving...
              </>
            ) : saved ? (
              <>
                <CheckCircle className="w-4 h-4" />
                Saved!
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                Save Changes
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 bg-gray-50 overflow-auto p-6">
        <div className="max-w-4xl mx-auto">
          {renderContent()}
        </div>
      </div>
    </div>
  )
}
