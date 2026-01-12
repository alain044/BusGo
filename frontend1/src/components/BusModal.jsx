import React, { useState, useEffect } from 'react'
import { X, Save } from 'lucide-react'
import axios from 'axios'
import { apiBaseUrl } from '../config/api'

function BusModal({ bus, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    bus_number: '',
    from: '',
    to: '',
    departure_time: '',
    arrival_time: '',
    price: '',
    total_seats: 40,
    available_seats: 40,
    bus_type: 'AC',
    date: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (bus) {
      setFormData({
        bus_number: bus.bus_number || '',
        from: bus.from || '',
        to: bus.to || '',
        departure_time: bus.departure_time || '',
        arrival_time: bus.arrival_time || '',
        price: bus.price || '',
        total_seats: bus.total_seats || 40,
        available_seats: bus.available_seats || 40,
        bus_type: bus.bus_type || 'AC',
        date: bus.date || ''
      })
    }
  }, [bus])

  const handleChange = (e) => {
    const value = e.target.type === 'number' ? parseFloat(e.target.value) : e.target.value
    setFormData({ ...formData, [e.target.name]: value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const token = localStorage.getItem('adminToken')
      if (bus) {
        await axios.put(`${apiBaseUrl}/api/admin/buses/${bus.id}`, formData, {
          headers: { Authorization: `Bearer ${token}` }
        })
        alert('Bus updated successfully')
      } else {
        await axios.post(`${apiBaseUrl}/api/buses`, formData, {
          headers: { Authorization: `Bearer ${token}` }
        })
        alert('Bus added successfully')
      }
      onSuccess()
    } catch (err) {
      setError(err.response?.data?.message || 'Operation failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div
        className="bg-white rounded-lg w-full max-w-3xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <h2 className="text-lg font-semibold text-gray-900">
            {bus ? 'Edit Bus' : 'Add New Bus'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={20} className="text-gray-500" />
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="mx-6 mt-4 text-sm text-red-700 bg-red-50 border border-red-200 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            {/* Bus Number */}
            <div className="flex flex-col">
              <label htmlFor="bus_number" className="text-sm font-medium text-gray-700 mb-2">
                Bus Number <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="bus_number"
                name="bus_number"
                value={formData.bus_number}
                onChange={handleChange}
                placeholder="BUS001"
                required
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Bus Type */}
            <div className="flex flex-col">
              <label htmlFor="bus_type" className="text-sm font-medium text-gray-700 mb-2">
                Bus Type <span className="text-red-500">*</span>
              </label>
              <select
                id="bus_type"
                name="bus_type"
                value={formData.bus_type}
                onChange={handleChange}
                required
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="AC">AC</option>
                <option value="Non-AC">Non-AC</option>
                <option value="Sleeper">Sleeper</option>
                <option value="Semi-Sleeper">Semi-Sleeper</option>
              </select>
            </div>

            {/* From */}
            <div className="flex flex-col">
              <label htmlFor="from" className="text-sm font-medium text-gray-700 mb-2">
                From <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="from"
                name="from"
                value={formData.from}
                onChange={handleChange}
                placeholder="New York"
                required
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* To */}
            <div className="flex flex-col">
              <label htmlFor="to" className="text-sm font-medium text-gray-700 mb-2">
                To <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="to"
                name="to"
                value={formData.to}
                onChange={handleChange}
                placeholder="Boston"
                required
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Departure Time */}
            <div className="flex flex-col">
              <label htmlFor="departure_time" className="text-sm font-medium text-gray-700 mb-2">
                Departure Time <span className="text-red-500">*</span>
              </label>
              <input
                type="time"
                id="departure_time"
                name="departure_time"
                value={formData.departure_time}
                onChange={handleChange}
                required
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Arrival Time */}
            <div className="flex flex-col">
              <label htmlFor="arrival_time" className="text-sm font-medium text-gray-700 mb-2">
                Arrival Time <span className="text-red-500">*</span>
              </label>
              <input
                type="time"
                id="arrival_time"
                name="arrival_time"
                value={formData.arrival_time}
                onChange={handleChange}
                required
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Date */}
            <div className="flex flex-col">
              <label htmlFor="date" className="text-sm font-medium text-gray-700 mb-2">
                Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
                required
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Price */}
            <div className="flex flex-col">
              <label htmlFor="price" className="text-sm font-medium text-gray-700 mb-2">
                Price ($) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="45.00"
                min="0"
                step="0.01"
                required
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Total Seats */}
            <div className="flex flex-col">
              <label htmlFor="total_seats" className="text-sm font-medium text-gray-700 mb-2">
                Total Seats <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                id="total_seats"
                name="total_seats"
                value={formData.total_seats}
                onChange={handleChange}
                min="1"
                required
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Available Seats */}
            <div className="flex flex-col">
              <label htmlFor="available_seats" className="text-sm font-medium text-gray-700 mb-2">
                Available Seats <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                id="available_seats"
                name="available_seats"
                value={formData.available_seats}
                onChange={handleChange}
                min="0"
                max={formData.total_seats}
                required
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 mt-6 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors"
            >
              <Save size={16} />
              {loading ? 'Saving...' : bus ? 'Update Bus' : 'Add Bus'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default BusModal