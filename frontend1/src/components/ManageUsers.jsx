import React, { useState, useEffect } from 'react'
import { Search, Mail, Phone, Calendar } from 'lucide-react'
import axios from 'axios'
import AdminNavbar from './AdminNavbar'
import { apiBaseUrl } from '../config/api'

function ManageUsers({ admin, onLogout }) {
  const [users, setUsers] = useState([])
  const [filteredUsers, setFilteredUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => { fetchUsers() }, [])

  useEffect(() => {
    const filtered = users.filter(u =>
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.phone.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredUsers(filtered)
  }, [searchTerm, users])

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('adminToken')
      const response = await axios.get(apiBaseUrl + '/api/admin/users', {
        headers: { Authorization: `Bearer ${token}` }
      })
      setUsers(response.data)
      setFilteredUsers(response.data)
    } catch (err) {
      console.error('Failed to fetch users')
    } finally {
      setLoading(false)
    }
  }

  const newThisMonthCount = filteredUsers.filter(u => {
    const userDate = new Date(u.createdAt)
    const now = new Date()
    return userDate.getMonth() === now.getMonth() && 
           userDate.getFullYear() === now.getFullYear()
  }).length

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminNavbar admin={admin} onLogout={onLogout} />

      <div className="container  px-4 py-6">
        {/* Header */}
        <div className="mb-4">
          <h1 className="text-lg font-semibold text-gray-900">Manage Users</h1>
          <p className="text-sm text-gray-600">View all registered customers</p>
        </div>

        {/* Search */}
        <div className="flex items-center gap-2 mb-4 border border-gray-300 rounded-sm px-2 py-1 bg-white w-full sm:w-1/2">
          <Search size={16} className="text-gray-500"/>
          <input
            type="text"
            placeholder="Search by name, email, or phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="outline-none text-sm w-full"
          />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4 text-xs text-gray-700">
          <div className="bg-white p-2 rounded-sm shadow flex flex-col items-center">
            <span>Total Users</span>
            <span className="font-semibold">{filteredUsers.length}</span>
          </div>
          <div className="bg-white p-2 rounded-sm shadow flex flex-col items-center">
            <span>New This Month</span>
            <span className="font-semibold">{newThisMonthCount}</span>
          </div>
        </div>

        {/* Users Grid */}
        {loading ? (
          <div className="flex justify-center py-10">
            <div className="animate-spin border-4 border-gray-300 border-t-gray-900 rounded-full w-8 h-8"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredUsers.map(user => (
              <div key={user._id} className="bg-white p-3 rounded-sm shadow flex flex-col items-center text-xs">
                <div className="w-12 h-12 rounded-full bg-gray-900 text-white flex items-center justify-center text-lg font-semibold mb-2">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <h3 className="font-medium">{user.name}</h3>
                <div className="flex items-center gap-1 text-gray-500 mt-1">
                  <Mail size={14} />
                  <span>{user.email}</span>
                </div>
                <div className="flex items-center gap-1 text-gray-500 mt-1">
                  <Phone size={14} />
                  <span>{user.phone}</span>
                </div>
                <div className="flex items-center gap-1 text-gray-500 mt-1">
                  <Calendar size={14} />
                  <span>Joined {new Date(user.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ManageUsers
