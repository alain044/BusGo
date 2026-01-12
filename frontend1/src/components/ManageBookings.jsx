import React, { useState, useEffect } from 'react'
import { Search, Filter, Download } from 'lucide-react'
import axios from 'axios'
import AdminNavbar from './AdminNavbar'
import { apiBaseUrl } from '../config/api'

function ManageBookings({ admin, onLogout }) {
  const [bookings, setBookings] = useState([])
  const [filteredBookings, setFilteredBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  useEffect(() => { fetchBookings() }, [])

  useEffect(() => {
    let filtered = bookings
    if (searchTerm) {
      filtered = filtered.filter(b => {
        const bookingId = (b.id || b._id || '').toString().toLowerCase()
        const userName = (b.user?.name || '').toLowerCase()
        const userEmail = (b.user?.email || '').toLowerCase()
        const busNumber = (b.bus?.busNumber || b.bus?.bus_number || '').toLowerCase()
        const searchLower = searchTerm.toLowerCase()
        
        return bookingId.includes(searchLower) ||
          userName.includes(searchLower) ||
          userEmail.includes(searchLower) ||
          busNumber.includes(searchLower)
      })
    }
    if (statusFilter !== 'all') filtered = filtered.filter(b => b.status === statusFilter)
    setFilteredBookings(filtered)
  }, [searchTerm, statusFilter, bookings])

  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem('adminToken')
      const response = await axios.get(apiBaseUrl + '/api/admin/bookings', {
        headers: { Authorization: `Bearer ${token}` }
      })
      setBookings(response.data)
      setFilteredBookings(response.data)
    } catch (err) {
      console.error('Failed to fetch bookings')
    } finally {
      setLoading(false)
    }
  }

  const exportToCSV = () => {
    const headers = ['Booking ID','Customer Name','Email','Phone','Bus Number','Route','Date','Seats','Amount','Status','Booking Date']
    const rows = filteredBookings.map(b => {
      const bookingId = b.id || b._id || 'N/A'
      const bookingDate = b.bookingDate || b.booking_date
      const totalAmount = b.totalAmount || b.total_amount
      const passengerPhone = b.passengerPhone || b.passenger_phone
      const busNumber = b.bus?.busNumber || b.bus?.bus_number || 'N/A'
      const busFrom = b.bus?.from || 'N/A'
      const busTo = b.bus?.to || 'N/A'
      const busDate = b.bus?.date || 'N/A'
      
      return [
        bookingId,
        b.user?.name || 'N/A',
        b.user?.email || 'N/A',
        passengerPhone || 'N/A',
        busNumber,
        `${busFrom} → ${busTo}`,
        busDate,
        b.seats || 0,
        totalAmount || 0,
        b.status || 'pending',
        bookingDate ? new Date(bookingDate).toLocaleDateString() : 'N/A'
      ]
    })
    const csvContent = [headers,...rows].map(r=>r.map(c=>`"${c}"`).join(',')).join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `bookings_${new Date().toISOString().split('T')[0]}.csv`
    a.click()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminNavbar admin={admin} onLogout={onLogout} />

      <div className="container mx-auto px-4 py-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 gap-4">
          <div>
            <h1 className="text-lg font-semibold text-gray-900">Manage Bookings</h1>
            <p className="text-sm text-gray-600">View and manage all customer bookings</p>
          </div>
          <button
            onClick={exportToCSV}
            className="flex items-center gap-2 px-3 py-1 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 rounded-sm"
          >
            <Download size={16} />
            Export CSV
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 gap-4">
          <div className="flex items-center gap-2 border border-gray-300 rounded-sm px-2 py-1 bg-white">
            <Search size={16} className="text-gray-500"/>
            <input
              type="text"
              placeholder="Search booking ID, name, email, bus..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="outline-none text-sm w-full"
            />
          </div>

          <div className="flex items-center gap-2 border border-gray-300 rounded-sm px-2 py-1 bg-white">
            <Filter size={16} className="text-gray-500"/>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="outline-none text-sm bg-white"
            >
              <option value="all">All Status</option>
              <option value="confirmed">Confirmed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4 text-xs text-gray-700">
          <div className="bg-white p-2 rounded-sm shadow flex flex-col items-center">
            <span>Total Bookings</span>
            <span className="font-semibold">{filteredBookings.length}</span>
          </div>
          <div className="bg-white p-2 rounded-sm shadow flex flex-col items-center">
            <span>Confirmed</span>
            <span className="font-semibold">{filteredBookings.filter(b => b.status==='confirmed').length}</span>
          </div>
          <div className="bg-white p-2 rounded-sm shadow flex flex-col items-center">
            <span>Cancelled</span>
            <span className="font-semibold">{filteredBookings.filter(b => b.status==='cancelled').length}</span>
          </div>
          <div className="bg-white p-2 rounded-sm shadow flex flex-col items-center">
            <span>Total Revenue</span>
            <span className="font-semibold">
              ${filteredBookings.filter(b=>b.status==='confirmed').reduce((sum,b)=>sum+(b.totalAmount || b.total_amount || 0),0)}
            </span>
          </div>
        </div>

        {/* Table */}
        {loading ? (
          <div className="flex justify-center py-10">
            <div className="animate-spin border-4 border-gray-300 border-t-gray-900 rounded-full w-8 h-8"></div>
          </div>
        ) : (
          <div className="overflow-x-auto bg-white rounded-sm shadow">
            <table className="min-w-full divide-y divide-gray-200 text-xs">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-2 py-2 text-left">Booking ID</th>
                  <th className="px-2 py-2 text-left">Customer</th>
                  <th className="px-2 py-2 text-left">Contact</th>
                  <th className="px-2 py-2 text-left">Bus</th>
                  <th className="px-2 py-2 text-left">Route</th>
                  <th className="px-2 py-2 text-left">Journey Date</th>
                  <th className="px-2 py-2 text-left">Seats</th>
                  <th className="px-2 py-2 text-left">Amount</th>
                  <th className="px-2 py-2 text-left">Status</th>
                  <th className="px-2 py-2 text-left">Booked On</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredBookings.length > 0 ? (
                  filteredBookings.map(b => {
                    const bookingId = b.id || b._id || ''
                    const bookingDate = b.bookingDate || b.booking_date
                    const totalAmount = b.totalAmount || b.total_amount
                    const passengerPhone = b.passengerPhone || b.passenger_phone
                    const busNumber = b.bus?.busNumber || b.bus?.bus_number || 'N/A'
                    const busFrom = b.bus?.from || 'N/A'
                    const busTo = b.bus?.to || 'N/A'
                    const busDate = b.bus?.date || 'N/A'
                    const bookingStatus = b.status || 'pending'
                    
                    return (
                      <tr key={bookingId} className="hover:bg-gray-50">
                        <td className="px-2 py-1 font-medium">#{bookingId.toString().slice(-8)}</td>
                        <td className="px-2 py-1 flex flex-col">
                          <span className="font-medium">{b.user?.name || 'N/A'}</span>
                          <span className="text-gray-500">{b.user?.email || 'N/A'}</span>
                        </td>
                        <td className="px-2 py-1">{passengerPhone || 'N/A'}</td>
                        <td className="px-2 py-1 font-medium">{busNumber}</td>
                        <td className="px-2 py-1">{busFrom} → {busTo}</td>
                        <td className="px-2 py-1">{busDate}</td>
                        <td className="px-2 py-1 text-center">{b.seats || 0}</td>
                        <td className="px-2 py-1 font-medium">${totalAmount || 0}</td>
                        <td className={`px-2 py-1 text-center font-medium ${
                          bookingStatus === 'confirmed' ? 'text-green-600' : 
                          bookingStatus === 'cancelled' ? 'text-red-600' : 
                          'text-yellow-600'
                        }`}>
                          {bookingStatus}
                        </td>
                        <td className="px-2 py-1">
                          {bookingDate ? new Date(bookingDate).toLocaleDateString() : 'N/A'}
                        </td>
                      </tr>
                    )
                  })
                ) : (
                  <tr>
                    <td colSpan="10" className="px-2 py-4 text-center text-xs text-gray-500">
                      No bookings found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default ManageBookings
