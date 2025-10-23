import { NavLink, useNavigate } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Inbox, 
  Calendar, 
  BarChart3, 
  Layers,
  Bell,
  Settings,
  Menu,
  X
} from 'lucide-react'
import { useState } from 'react'
import { useApp } from '../context/AppContext'

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { metrics } = useApp()
  const navigate = useNavigate()

  const navigation = [
    { name: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
    { name: 'Inbox', to: '/inbox', icon: Inbox, badge: metrics.pendingReviews },
    { name: 'Calendar', to: '/calendar', icon: Calendar, badge: metrics.scheduledPosts },
    { name: 'Analytics', to: '/analytics', icon: BarChart3 },
    { name: 'Brands', to: '/brands', icon: Layers },
    { name: 'Settings', to: '/settings', icon: Settings },
  ]

  return (
    <div className="min-h-screen flex">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-gray-900/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`
          fixed lg:static inset-y-0 left-0 z-50
          w-64 bg-white border-r border-gray-200
          transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="h-full flex flex-col">
          {/* Logo */}
          <div className="h-16 flex items-center justify-between px-6 border-b border-gray-200">
            <h1 className="text-xl font-bold text-primary-600">Thyla</h1>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-gray-500 hover:text-gray-700"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
            {navigation.map((item) => (
              <NavLink
                key={item.name}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`
                }
              >
                <div className="flex items-center gap-3">
                  <item.icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </div>
                {item.badge > 0 && (
                  <span className="badge badge-danger">{item.badge}</span>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Bottom actions */}
          <div className="p-3 border-t border-gray-200 space-y-1">
            <button 
              onClick={() => {
                navigate('/inbox')
                setSidebarOpen(false)
              }}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5" />
                <span>Notifications</span>
              </div>
              {metrics.pendingReviews > 0 && (
                <span className="badge badge-danger">{metrics.pendingReviews}</span>
              )}
            </button>
            <button 
              onClick={() => {
                navigate('/settings')
                setSidebarOpen(false)
              }}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <Settings className="w-5 h-5" />
              <span>Settings</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-8">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden text-gray-500 hover:text-gray-700"
          >
            <Menu className="w-6 h-6" />
          </button>
          
          <div className="hidden lg:block" />

          <div className="flex items-center gap-4">
            <div className="text-sm text-gray-600">
              <span className="font-medium">Status:</span>{' '}
              <span className="text-green-600">All systems operational</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-semibold">
              JS
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}

