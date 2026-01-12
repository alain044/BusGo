import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Bus, Home, Search, Ticket, LogOut } from 'lucide-react'

function Navbar({ user, onLogout }) {
  const navigate = useNavigate()
  const location = useLocation()

  const navItems = [
    { path: '/dashboard', label: 'Home', icon: Home },
    { path: '/search', label: 'Search', icon: Search },
    { path: '/my-bookings', label: 'My Bookings', icon: Ticket }
  ]

  return (
    <nav className="w-full bg-white border-b border-gray-300">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">

        {/* Brand */}
        <button
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 text-gray-900 font-semibold tracking-tight"
        >
          <Bus size={26} />
          <span className="text-base">BusGo</span>
        </button>

        {/* Navigation */}
        <div className="flex items-center gap-1">
          {navItems.map(({ path, label, icon: Icon }) => {
            const active = location.pathname === path

            return (
              <button
                key={path}
                onClick={() => navigate(path)}
                className={`flex items-center gap-2 px-3 py-2 text-sm rounded-sm border
                  ${active
                    ? 'bg-gray-900 text-white border-gray-900'
                    : 'bg-transparent text-gray-700 border-transparent hover:bg-gray-100'}
                `}
              >
                <Icon size={18} />
                <span className="hidden sm:inline">{label}</span>
              </button>
            )
          })}
        </div>

        {/* User */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-sm text-sm font-medium text-gray-800 bg-gray-100">
              {user?.name?.charAt(0)?.toUpperCase()}
            </div>
            <span className="text-sm text-gray-700 hidden md:inline">
              {user?.name}
            </span>
          </div>

          <button
            onClick={onLogout}
            className="p-2 border border-gray-300 rounded-sm text-gray-600 hover:bg-gray-100 hover:text-gray-900"
            title="Logout"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
