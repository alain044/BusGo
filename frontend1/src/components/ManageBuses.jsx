import React, { useState, useEffect } from 'react'
import { Plus, Edit, Trash2, Search } from 'lucide-react'
import axios from 'axios'
import AdminNavbar from './AdminNavbar'
import BusModal from './BusModal'
import { apiBaseUrl } from '../config/api'

function ManageBuses({ admin, onLogout }) {
  const [buses, setBuses] = useState([])
  const [filteredBuses, setFilteredBuses] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingBus, setEditingBus] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    fetchBuses()
  }, [])

  useEffect(() => {
    const filtered = buses.filter(bus =>
      bus?.bus_number?.toLowerCase()?.includes(searchTerm.toLowerCase()) ||
      bus?.from?.toLowerCase()?.includes(searchTerm.toLowerCase()) ||
      bus?.to?.toLowerCase()?.includes(searchTerm.toLowerCase())
    )
    setFilteredBuses(filtered)
  }, [searchTerm, buses])

  const fetchBuses = async () => {
    try {
      const response = await axios.get(apiBaseUrl + '/api/buses')
      setBuses(response.data)
      setFilteredBuses(response.data)
    } catch (error) {
      console.error('Failed to fetch buses:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddBus = () => {
    setEditingBus(null)
    setShowModal(true)
  }

  const handleEditBus = (bus) => {
    setEditingBus(bus)
    setShowModal(true)
  }

  const handleDeleteBus = async (busId) => {
    if (!window.confirm('Are you sure you want to delete this bus?')) return
    try {
      const token = localStorage.getItem('adminToken')
      await axios.delete(`${apiBaseUrl}/api/admin/buses/${busId}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      fetchBuses()
      alert('Bus deleted successfully')
    } catch (error) {
      console.error('Delete failed:', error)
      alert('Failed to delete bus')
    }
  }

  const handleModalSuccess = () => {
    setShowModal(false)
    fetchBuses()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminNavbar admin={admin} onLogout={onLogout} />

      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Manage Buses</h1>
            <p className="text-sm text-gray-600 mt-1">Add, edit, or remove bus routes</p>
          </div>
          <button
            onClick={handleAddBus}
            className="flex items-center gap-2 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 px-4 py-2.5 rounded-lg transition-colors"
          >
            <Plus size={18} />
            Add New Bus
          </button>
        </div>

        {/* Search Bar */}
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-4">
          <div className="flex items-center gap-3 max-w-md">
            <Search size={20} className="text-gray-400" />
            <input
              type="text"
              placeholder="Search by bus number, from, or to..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 text-sm outline-none bg-transparent"
            />
          </div>
        </div>

        {/* Table */}
        {loading ? (
          <div className="bg-white border border-gray-200 rounded-lg p-12 text-center">
            <div className="inline-block w-8 h-8 border-4 border-gray-200 border-t-gray-900 rounded-full animate-spin mb-4"></div>
            <p className="text-sm text-gray-600">Loading buses...</p>
          </div>
        ) : filteredBuses.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-lg p-12 text-center">
            <p className="text-sm text-gray-600">No buses found</p>
          </div>
        ) : (
          <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Bus Number</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Route</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Departure</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Arrival</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Date</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Type</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Price</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Seats</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Available</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredBuses.map(bus => (
                    <tr key={bus.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 text-sm font-medium text-gray-900">{bus.bus_number}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{bus.from} → {bus.to}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{bus.departure_time}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{bus.arrival_time}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{bus.date}</td>
                      <td className="px-4 py-3">
                        <span className="inline-block px-2.5 py-1 text-xs font-medium bg-gray-100 text-gray-800 rounded-full">
                          {bus.bus_type}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm font-medium text-gray-900">${bus.price}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{bus.total_seats}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-block px-2.5 py-1 text-xs font-semibold rounded-full ${
                          bus.available_seats > 10
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {bus.available_seats}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleEditBus(bus)}
                            className="p-2 rounded-lg text-blue-600 hover:bg-blue-50 transition-colors"
                            title="Edit Bus"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            onClick={() => handleDeleteBus(bus.id)}
                            className="p-2 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                            title="Delete Bus"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </main>

      {showModal && (
        <BusModal
          bus={editingBus}
          onClose={() => setShowModal(false)}
          onSuccess={handleModalSuccess}
        />
      )}
    </div>
  )
}

export default ManageBuses