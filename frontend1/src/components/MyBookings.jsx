import React, { useState, useEffect } from 'react'
import {
  Ticket,
  Calendar,
  MapPin,
  Bus as BusIcon,
  Clock,
  DollarSign,
  XCircle,
  CheckCircle
} from 'lucide-react'
import axios from 'axios'
import Navbar from './Navbar'
import { apiBaseUrl } from '../config/api'

function MyBookings({ user, onLogout }) {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchBookings()
  }, [])

  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await axios.get(
        apiBaseUrl + '/api/bookings/my-bookings',
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      )
      setBookings(response.data)
    } catch {
      setError('Failed to fetch bookings')
    } finally {
      setLoading(false)
    }
  }

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return

    try {
      const token = localStorage.getItem('token')
      await axios.patch(apiBaseUrl +  
        `/api/bookings/${bookingId}/cancel`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      )
      fetchBookings()
      alert('Booking cancelled successfully')
    } catch {
      alert('Failed to cancel booking')
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar user={user} onLogout={onLogout} />

      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">

        {/* Header */}
        <section>
          <h1 className="text-base font-semibold text-gray-900">
            My Bookings
          </h1>
          <p className="text-sm text-gray-600">
            Manage your bus tickets
          </p>
        </section>

        {/* Loading */}
        {loading && (
          <div className="bg-white border border-gray-300 rounded-sm p-6 text-center">
            <p className="text-sm text-gray-600">
              Loading your bookings…
            </p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="text-sm text-red-700 bg-red-50 border border-red-200 px-3 py-2 rounded-sm">
            {error}
          </div>
        )}

        {/* Empty */}
        {!loading && bookings.length === 0 && (
          <div className="bg-white border border-gray-300 rounded-sm p-8 text-center">
            <Ticket size={36} className="mx-auto text-gray-400 mb-2" />
            <h2 className="text-sm font-medium text-gray-900">
              No bookings yet
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Book your first bus ticket to get started.
            </p>
          </div>
        )}

        {/* Bookings */}
        {!loading && bookings.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {bookings.map((booking) => {
              const confirmed = booking.status === 'confirmed'
              const bookingId = booking.id || booking._id || ''
              const bookingDate = booking.bookingDate || booking.booking_date
              const totalAmount = booking.totalAmount || booking.total_amount
              const passengerName = booking.passengerName || booking.passenger_name
              const passengerPhone = booking.passengerPhone || booking.passenger_phone
              const bus = booking.bus || {}
              const busNumber = bus.busNumber || bus.bus_number
              const busFrom = bus.from || 'N/A'
              const busTo = bus.to || 'N/A'
              const busDate = bus.date || 'N/A'
              const departureTime = bus.departureTime || bus.departure_time || 'N/A'

              return (
                <div
                  key={bookingId}
                  className="bg-white border border-gray-300 rounded-sm p-4 space-y-4"
                >
                  {/* Status */}
                  <div className="flex justify-between items-center">
                    <span
                      className={`flex items-center gap-1 text-xs font-medium px-2 py-1 border rounded-sm
                        ${confirmed
                          ? 'text-green-700 bg-green-50 border-green-200'
                          : 'text-red-700 bg-red-50 border-red-200'}
                      `}
                    >
                      {confirmed ? (
                        <CheckCircle size={14} />
                      ) : (
                        <XCircle size={14} />
                      )}
                      {confirmed ? 'Confirmed' : 'Cancelled'}
                    </span>

                    <span className="text-xs text-gray-500">
                      {bookingDate ? new Date(bookingDate).toLocaleDateString() : 'N/A'}
                    </span>
                  </div>

                  {/* Booking ID */}
                  <div className="flex items-center gap-2 text-xs text-gray-700">
                    <Ticket size={14} />
                    <span>
                      Booking #{bookingId.toString().slice(-8)}
                    </span>
                  </div>

                  {/* Route */}
                  <div className="flex items-center gap-2 text-sm text-gray-900">
                    <MapPin size={14} className="text-gray-600" />
                    <span className="font-medium">
                      {busFrom}
                    </span>
                    <span className="text-gray-400">→</span>
                    <span className="font-medium">
                      {busTo}
                    </span>
                  </div>

                  {/* Details */}
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="flex items-center gap-2">
                      <BusIcon size={14} className="text-gray-500" />
                      <div>
                        <div className="text-gray-500">Bus</div>
                        <div className="font-medium text-gray-900">
                          {busNumber || 'N/A'}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Calendar size={14} className="text-gray-500" />
                      <div>
                        <div className="text-gray-500">Date</div>
                        <div className="font-medium text-gray-900">
                          {busDate}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Clock size={14} className="text-gray-500" />
                      <div>
                        <div className="text-gray-500">Departure</div>
                        <div className="font-medium text-gray-900">
                          {departureTime}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Ticket size={14} className="text-gray-500" />
                      <div>
                        <div className="text-gray-500">Seats</div>
                        <div className="font-medium text-gray-900">
                          {booking.seats || 0}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Passenger */}
                  <div className="text-xs border-t border-gray-200 pt-3 space-y-1">
                    <div>
                      <span className="text-gray-500">Passenger:</span>{' '}
                      <span className="font-medium text-gray-900">
                        {passengerName || 'N/A'}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-500">Phone:</span>{' '}
                      <span className="font-medium text-gray-900">
                        {passengerPhone || 'N/A'}
                      </span>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex justify-between items-center border-t border-gray-200 pt-3">
                    <div className="flex items-center gap-1 text-sm font-medium text-gray-900">
                      <DollarSign size={14} />
                      ${totalAmount || 0}
                    </div>

                    {confirmed && (
                      <button
                        onClick={() => handleCancelBooking(bookingId)}
                        className="text-xs px-3 py-1 border border-red-300 text-red-700 rounded-sm hover:bg-red-50"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </main>
    </div>
  )
}
export default MyBookings
