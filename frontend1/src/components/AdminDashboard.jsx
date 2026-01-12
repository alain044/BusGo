import React, { useState, useEffect } from 'react'
import { Users, Bus, Ticket, DollarSign } from 'lucide-react'
import axios from 'axios'
import AdminNavbar from './AdminNavbar'
import { apiBaseUrl } from '../config/api'

function AdminDashboard({ admin, onLogout }) {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('adminToken')
      const response = await axios.get(apiBaseUrl + '/api/admin/stats', {
        headers: { Authorization: `Bearer ${token}` }
      })
      setStats(response.data)
    } catch (error) {
      console.error('Failed to fetch stats:', error.response?.data || error.message)
      // Set empty stats on error so UI doesn't break
      setStats({
        totalUsers: 0,
        totalBuses: 0,
        totalBookings: 0,
        totalRevenue: 0,
        recentBookings: []
      })
    } finally {
      setLoading(false)
    }
  }

  const statCards = [
    {
      title: 'Total Users',
      value: stats?.totalUsers || 0,
      icon: <Users size={24} />,
      color: 'border-indigo-500',
      bgColor: 'bg-indigo-50 text-indigo-600'
    },
    {
      title: 'Total Buses',
      value: stats?.totalBuses || 0,
      icon: <Bus size={24} />,
      color: 'border-yellow-500',
      bgColor: 'bg-yellow-50 text-yellow-600'
    },
    {
      title: 'Total Bookings',
      value: stats?.totalBookings || 0,
      icon: <Ticket size={24} />,
      color: 'border-green-500',
      bgColor: 'bg-green-50 text-green-600'
    },
    {
      title: 'Total Revenue',
      value: `$${stats?.totalRevenue || 0}`,
      icon: <DollarSign size={24} />,
      color: 'border-red-500',
      bgColor: 'bg-red-50 text-red-600'
    }
  ]

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-sm text-gray-600">Loading dashboard…</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <AdminNavbar admin={admin} onLogout={onLogout} />

      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">

        {/* Dashboard Header */}
        <section>
          <h1 className="text-base font-semibold text-gray-900">
            Dashboard Overview
          </h1>
          <p className="text-sm text-gray-600">
            Welcome back, {admin?.name}!
          </p>
        </section>

        {/* Stats Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((stat, index) => (
            <div
              key={index}
              className={`flex items-center gap-4 border-l-4 ${stat.color} bg-white border border-gray-300 rounded-sm p-4`}
            >
              <div className={`p-3 rounded-sm ${stat.bgColor}`}>
                {stat.icon}
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-gray-500">{stat.title}</span>
                <span className="text-sm font-medium text-gray-900">{stat.value}</span>
              </div>
            </div>
          ))}
        </section>

        {/* Recent Bookings */}
        <section>
          <h2 className="text-sm font-semibold text-gray-900 mb-2">Recent Bookings</h2>
          <div className="overflow-x-auto bg-white border border-gray-300 rounded-sm">
            <table className="min-w-full text-xs divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-3 py-2 text-left font-medium text-gray-600">Booking ID</th>
                  <th className="px-3 py-2 text-left font-medium text-gray-600">Customer</th>
                  <th className="px-3 py-2 text-left font-medium text-gray-600">Route</th>
                  <th className="px-3 py-2 text-left font-medium text-gray-600">Date</th>
                  <th className="px-3 py-2 text-left font-medium text-gray-600">Seats</th>
                  <th className="px-3 py-2 text-left font-medium text-gray-600">Amount</th>
                  <th className="px-3 py-2 text-left font-medium text-gray-600">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {stats?.recentBookings?.length > 0 ? (
                  stats.recentBookings.map((booking) => {
                    const bookingId = booking.id || booking._id || '';
                    const bookingDate = booking.bookingDate || booking.booking_date;
                    const totalAmount = booking.totalAmount || booking.total_amount;
                    const userName = booking.user?.name || 'N/A';
                    const busFrom = booking.bus?.from || 'N/A';
                    const busTo = booking.bus?.to || 'N/A';
                    const bookingStatus = booking.status || 'pending';
                    
                    return (
                      <tr key={bookingId} className="hover:bg-gray-50">
                        <td className="px-3 py-2">#{bookingId.toString().slice(-8)}</td>
                        <td className="px-3 py-2">{userName}</td>
                        <td className="px-3 py-2">
                          {busFrom} → {busTo}
                        </td>
                        <td className="px-3 py-2">
                          {bookingDate ? new Date(bookingDate).toLocaleDateString() : 'N/A'}
                        </td>
                        <td className="px-3 py-2">{booking.seats || 0}</td>
                        <td className="px-3 py-2">${totalAmount || 0}</td>
                        <td className="px-3 py-2">
                          <span
                            className={`px-2 py-1 rounded-sm text-xs font-medium
                              ${bookingStatus === 'confirmed'
                                ? 'bg-green-50 text-green-700 border border-green-200'
                                : bookingStatus === 'cancelled'
                                ? 'bg-red-50 text-red-700 border border-red-200'
                                : 'bg-yellow-50 text-yellow-700 border border-yellow-200'}
                            `}
                          >
                            {bookingStatus}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="7" className="px-3 py-4 text-center text-sm text-gray-500">
                      No recent bookings
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

      </main>
    </div>
  )
}

export default AdminDashboard
