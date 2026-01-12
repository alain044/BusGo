import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Login from './components/Login'
import Register from './components/Register'
import Dashboard from './components/Dashboard'
import SearchBuses from './components/SearchBuses'
import MyBookings from './components/MyBookings'
import AdminLogin from './components/AdminLogin'
import AdminDashboard from './components/AdminDashboard'
import ManageBuses from './components/ManageBuses'
import ManageBookings from './components/ManageBookings'
import ManageUsers from './components/ManageUsers'
import ManageStaff from './components/ManageStaff'
import './App.css'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false)
  const [admin, setAdmin] = useState(null)

  useEffect(() => {
    // Check user authentication
    const token = localStorage.getItem('token')
    const userData = localStorage.getItem('user')
    
    if (token && userData) {
      setIsAuthenticated(true)
      setUser(JSON.parse(userData))
    }

    // Check admin authentication
    const adminToken = localStorage.getItem('adminToken')
    const adminData = localStorage.getItem('admin')
    
    if (adminToken && adminData) {
      setIsAdminAuthenticated(true)
      setAdmin(JSON.parse(adminData))
    }
  }, [])

  const handleLogin = (token, userData) => {
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(userData))
    setIsAuthenticated(true)
    setUser(userData)
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setIsAuthenticated(false)
    setUser(null)
  }

  const handleAdminLogin = (token, adminData) => {
    localStorage.setItem('adminToken', token)
    localStorage.setItem('admin', JSON.stringify(adminData))
    setIsAdminAuthenticated(true)
    setAdmin(adminData)
  }

  const handleAdminLogout = () => {
    localStorage.removeItem('adminToken')
    localStorage.removeItem('admin')
    setIsAdminAuthenticated(false)
    setAdmin(null)
  }

  return (
    <Router>
      <Routes>
        {/* User Routes */}
        <Route 
          path="/login" 
          element={
            isAuthenticated ? 
            <Navigate to="/dashboard" /> : 
            <Login onLogin={handleLogin} />
          } 
        />
        <Route 
          path="/register" 
          element={
            isAuthenticated ? 
            <Navigate to="/dashboard" /> : 
            <Register onLogin={handleLogin} />
          } 
        />
        <Route 
          path="/dashboard" 
          element={
            isAuthenticated ? 
            <Dashboard user={user} onLogout={handleLogout} /> : 
            <Navigate to="/login" />
          } 
        />
        <Route 
          path="/search" 
          element={
            isAuthenticated ? 
            <SearchBuses user={user} onLogout={handleLogout} /> : 
            <Navigate to="/login" />
          } 
        />
        <Route 
          path="/my-bookings" 
          element={
            isAuthenticated ? 
            <MyBookings user={user} onLogout={handleLogout} /> : 
            <Navigate to="/login" />
          } 
        />

        {/* Admin Routes */}
        <Route 
          path="/admin/login" 
          element={
            isAdminAuthenticated ? 
            <Navigate to="/admin/dashboard" /> : 
            <AdminLogin onLogin={handleAdminLogin} />
          } 
        />
        <Route 
          path="/admin/dashboard" 
          element={
            isAdminAuthenticated ? 
            <AdminDashboard admin={admin} onLogout={handleAdminLogout} /> : 
            <Navigate to="/admin/login" />
          } 
        />
        <Route 
          path="/admin/buses" 
          element={
            isAdminAuthenticated ? 
            <ManageBuses admin={admin} onLogout={handleAdminLogout} /> : 
            <Navigate to="/admin/login" />
          } 
        />
        <Route 
          path="/admin/bookings" 
          element={
            isAdminAuthenticated ? 
            <ManageBookings admin={admin} onLogout={handleAdminLogout} /> : 
            <Navigate to="/admin/login" />
          } 
        />
        <Route 
          path="/admin/users" 
          element={
            isAdminAuthenticated ? 
            <ManageUsers admin={admin} onLogout={handleAdminLogout} /> : 
            <Navigate to="/admin/login" />
          } 
        />
        <Route 
          path="/admin/staff" 
          element={
            isAdminAuthenticated ? 
            <ManageStaff admin={admin} onLogout={handleAdminLogout} /> : 
            <Navigate to="/admin/login" />
          } 
        />

        {/* Default Routes */}
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="/admin" element={<Navigate to="/admin/dashboard" />} />
      </Routes>
    </Router>
  )
}

export default App