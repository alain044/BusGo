import React, { useState, useEffect } from 'react'
import { Plus, Trash2, Shield, UserCog } from 'lucide-react'
import axios from 'axios'
import AdminNavbar from './AdminNavbar'
import StaffModal from './StaffModal'
import { apiBaseUrl } from '../config/api'

function ManageStaff({ admin, onLogout }) {
  const [staff, setStaff] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)

  useEffect(() => { fetchStaff() }, [])

  const fetchStaff = async () => {
    try {
      const token = localStorage.getItem('adminToken')
      const response = await axios.get(apiBaseUrl + '/api/admin/staff', {
        headers: { Authorization: `Bearer ${token}` }
      })
      setStaff(response.data)
    } catch (err) {
      console.error('Failed to fetch staff')
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteStaff = async (id) => {
    if (!window.confirm('Are you sure you want to delete this staff member?')) return
    try {
      const token = localStorage.getItem('adminToken')
      await axios.delete(`${apiBaseUrl}/api/admin/staff/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      fetchStaff()
      alert('Staff deleted successfully')
    } catch (err) {
      alert('Failed to delete staff')
    }
  }

  const handleModalSuccess = () => {
    setShowModal(false)
    fetchStaff()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminNavbar admin={admin} onLogout={onLogout} />

      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
          <div>
            <h1 className="text-lg font-semibold text-gray-900">Manage Staff</h1>
            <p className="text-sm text-gray-600">Add and manage admin staff members</p>
          </div>
          <button
            className="mt-2 sm:mt-0 flex items-center gap-1 bg-blue-600 text-white text-sm px-3 py-1 rounded shadow hover:bg-blue-700 transition"
            onClick={() => setShowModal(true)}
          >
            <Plus size={16} />
            Add Staff Member
          </button>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex justify-center py-10">
            <div className="animate-spin border-4 border-gray-300 border-t-gray-900 rounded-full w-8 h-8"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {staff.map(member => (
              <div key={member._id} className="bg-white p-3 rounded shadow flex flex-col items-center text-xs">
                {/* Avatar + Role */}
                <div className="flex items-center gap-2 w-full mb-2">
                  <div className="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center text-lg font-semibold">
                    {member.name.charAt(0).toUpperCase()}
                  </div>
                  <div className={`flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded ${member.role === 'admin' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                    {member.role === 'admin' ? <Shield size={12} /> : <UserCog size={12} />}
                    {member.role}
                  </div>
                </div>

                {/* Info */}
                <h3 className="font-medium text-gray-900">{member.name}</h3>
                <p className="text-gray-500 truncate text-ellipsis">{member.email}</p>
                <p className="text-gray-400 text-xs">Joined {new Date(member.createdAt).toLocaleDateString()}</p>

                {/* Delete Button */}
                {member.role !== 'admin' && (
                  <button
                    onClick={() => handleDeleteStaff(member._id)}
                    className="mt-2 flex items-center gap-1 text-red-600 text-xs px-2 py-1 border border-red-200 rounded hover:bg-red-50 transition"
                  >
                    <Trash2 size={12} />
                    Remove
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {showModal && (
        <StaffModal
          onClose={() => setShowModal(false)}
          onSuccess={handleModalSuccess}
        />
      )}
    </div>
  )
}

export default ManageStaff
