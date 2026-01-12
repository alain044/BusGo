import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Shield, LayoutDashboard, Bus, Ticket, Users, UserPlus, LogOut } from 'lucide-react'

function AdminNavbar({ admin, onLogout }) {
  const navigate = useNavigate()
  const location = useLocation()

  const navItems = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/admin/buses', label: 'Buses', icon: Bus },
    { path: '/admin/bookings', label: 'Bookings', icon: Ticket },
    { path: '/admin/users', label: 'Users', icon: Users }
  ]

  if (admin?.role === 'admin') {
    navItems.push({ path: '/admin/staff', label: 'Staff', icon: UserPlus })
  }

  return (
    <nav className="w-full bg-white border-b border-gray-300">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">

        {/* Brand */}
        <button
          onClick={() => navigate('/admin/dashboard')}
          className="flex items-center gap-2 text-gray-900 font-semibold tracking-tight"
        >
          <Shield size={26} />
          <span className="text-base">Admin Panel</span>
        </button>

        {/* Menu */}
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
                <Icon size={16} />
                <span className="hidden sm:inline">{label}</span>
              </button>
            )
          })}
        </div>

        {/* User Info */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-sm text-xs font-medium text-gray-800 bg-gray-100">
              {admin?.name?.charAt(0)?.toUpperCase()}
            </div>
            <div className="hidden md:flex flex-col text-xs">
              <span className="text-gray-900 font-medium">{admin?.name}</span>
              <span className="text-gray-500">{admin?.role}</span>
            </div>
          </div>

          <button
            onClick={onLogout}
            className="p-2 border border-gray-300 rounded-sm text-gray-600 hover:bg-gray-100 hover:text-gray-900"
            title="Logout"
          >
            <LogOut size={16} />
          </button>
        </div>

      </div>
    </nav>
  )
}

export default AdminNavbar
