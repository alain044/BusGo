import React, { useState, useEffect } from 'react'
import {
  MapPin,
  Calendar,
  Search,
  Bus as BusIcon,
  Clock,
  DollarSign
} from 'lucide-react'
import axios from 'axios'
import Navbar from './Navbar'
import BookingModal from './BookingModal'
import { apiBaseUrl } from '../config/api'

function SearchBuses({ user, onLogout }) {
  const [searchParams, setSearchParams] = useState({
    from: '',
    to: '',
    date: ''
  })
  const [buses, setBuses] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [selectedBus, setSelectedBus] = useState(null)
  const [showModal, setShowModal] = useState(false)

  // Fetch all buses on component mount to show sample buses
  useEffect(() => {
    fetchAllBuses()
  }, [])

  const fetchAllBuses = async () => {
    try {
      const response = await axios.get(apiBaseUrl + '/api/buses')
      setBuses(response.data)
    } catch (err) {
      console.error('Failed to fetch buses')
    }
  }
  const handleChange = (e) => {
    setSearchParams({
      ...searchParams,
      [e.target.name]: e.target.value
    })
  }

  const handleSearch = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await axios.get(apiBaseUrl + '/api/buses/search', {
        params: searchParams
      })
      setBuses(response.data)
      if (response.data.length === 0) {
        setError('No buses found for this route')
      }
    } catch (err) {
      setError('Failed to search buses')
    } finally {
      setLoading(false)
    }
  }

  const handleBookNow = (bus) => {
    setSelectedBus(bus)
    setShowModal(true)
  }

  const handleBookingSuccess = () => {
    setShowModal(false)
    handleSearch({ preventDefault: () => {} })
  }

  const handleClearSearch = () => {
    setSearchParams({
      from: '',
      to: '',
      date: ''
    })
    setError('')
    fetchAllBuses()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={user} onLogout={onLogout} />

      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* Header */}
        <section>
          <h1 className="text-2xl font-bold text-gray-900">
            Search Buses
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Find the perfect bus for your journey
          </p>
        </section>

        {/* Search Form */}
        <section className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* From */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  From
                </label>
                <div className="relative">
                  <MapPin size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    name="from"
                    value={searchParams.from}
                    onChange={handleChange}
                    placeholder="Departure city"
                    required
                    className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  />
                </div>
              </div>

              {/* To */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  To
                </label>
                <div className="relative">
                  <MapPin size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    name="to"
                    value={searchParams.to}
                    onChange={handleChange}
                    placeholder="Destination city"
                    required
                    className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  />
                </div>
              </div>

              {/* Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date
                </label>
                <div className="relative">
                  <Calendar size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="date"
                    name="date"
                    value={searchParams.date}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                    required
                    className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 sm:flex-none px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
              >
                <Search size={18} />
                {loading ? 'Searching...' : 'Search Buses'}
              </button>
              
              <button
                type="button"
                onClick={handleClearSearch}
                className="px-6 py-2.5 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors"
              >
                Clear
              </button>
            </div>
          </form>
        </section>

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        {/* Results */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">
              {searchParams.from || searchParams.to ? 'Search Results' : 'Available Buses'} ({buses.length})
            </h2>
          </div>

          {buses.length === 0 ? (
            <div className="bg-white border border-gray-200 rounded-lg p-12 text-center">
              <BusIcon size={48} className="mx-auto text-gray-300 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No buses found</h3>
              <p className="text-sm text-gray-600">Try adjusting your search criteria</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {buses.map((bus) => (
                <div
                  key={bus.id || bus._id}
                  className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-lg transition-shadow"
                >
                  {/* Header */}
                  <div className="flex justify-between items-start mb-4 pb-4 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                      <BusIcon size={20} className="text-blue-600" />
                      <span className="font-semibold text-gray-900">{bus.busNumber || bus.bus_number}</span>
                    </div>
                    <span className="px-2.5 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full">
                      {bus.busType || bus.bus_type}
                    </span>
                  </div>

                  {/* Route */}
                  <div className="space-y-3 mb-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900 mb-1">{bus.from}</div>
                        <div className="flex items-center gap-1.5 text-sm text-gray-600">
                          <Clock size={14} />
                          <span>{bus.departureTime || bus.departure_time}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-center px-3">
                        <div className="w-8 h-px bg-gray-300 relative">
                          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-l-4 border-l-gray-300 border-t-2 border-t-transparent border-b-2 border-b-transparent"></div>
                        </div>
                      </div>

                      <div className="flex-1 text-right">
                        <div className="font-semibold text-gray-900 mb-1">{bus.to}</div>
                        <div className="flex items-center gap-1.5 text-sm text-gray-600 justify-end">
                          <Clock size={14} />
                          <span>{bus.arrivalTime || bus.arrival_time}</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-sm text-gray-600 text-center">
                      {bus.date}
                    </div>
                  </div>

                  {/* Details */}
                  <div className="flex justify-between items-center bg-gray-50 rounded-lg p-3 mb-4">
                    <div>
                      <div className="text-xs text-gray-600 mb-1">Available Seats</div>
                      <div className="font-semibold text-gray-900">
                        {bus.availableSeats || bus.available_seats} / {bus.totalSeats || bus.total_seats}
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-xs text-gray-600 mb-1">Price</div>
                      <div className="flex items-center gap-0.5 font-bold text-green-600 text-lg">
                        <DollarSign size={16} />
                        {bus.price}
                      </div>
                    </div>
                  </div>

                  {/* Action */}
                  <button
                    onClick={() => handleBookNow(bus)}
                    disabled={(bus.availableSeats || bus.available_seats) === 0}
                    className="w-full py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                  >
                    {(bus.availableSeats || bus.available_seats) === 0 ? 'Sold Out' : 'Book Now'}
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {showModal && (
        <BookingModal
          bus={selectedBus}
          user={user}
          onClose={() => setShowModal(false)}
          onSuccess={handleBookingSuccess}
        />
      )}
    </div>
  )
}

export default SearchBuses