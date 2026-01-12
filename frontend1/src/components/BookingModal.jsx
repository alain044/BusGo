import React, { useState } from 'react'
import { X, User, Phone, CreditCard } from 'lucide-react'
import axios from 'axios'
import { apiBaseUrl } from '../config/api'
import './BookingModal.css'

function BookingModal({ bus, user, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    seats: 1,
    passengerName: user?.name || '',
    passengerPhone: user?.phone || ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const value = e.target.type === 'number' ? parseInt(e.target.value) : e.target.value
    setFormData({
      ...formData,
      [e.target.name]: value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const token = localStorage.getItem('token')
      await axios.post(apiBaseUrl + '/api/bookings', {
        busId: bus.id || bus._id,
        ...formData
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      
      onSuccess()
      alert('Booking confirmed successfully!')
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed')
    } finally {
      setLoading(false)
    }
  }

  const totalAmount = bus.price * formData.seats

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Complete Your Booking</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className="booking-summary">
          <h3>Journey Details</h3>
          <div className="summary-item">
            <span>Route:</span>
            <strong>{bus.from} → {bus.to}</strong>
          </div>
          <div className="summary-item">
            <span>Bus Number:</span>
            <strong>{bus.busNumber || bus.bus_number}</strong>
          </div>
          <div className="summary-item">
            <span>Date:</span>
            <strong>{bus.date}</strong>
          </div>
          <div className="summary-item">
            <span>Departure:</span>
            <strong>{bus.departureTime || bus.departure_time}</strong>
          </div>
          <div className="summary-item">
            <span>Bus Type:</span>
            <strong>{bus.busType || bus.bus_type}</strong>
          </div>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit} className="booking-form">
          <div className="input-group">
            <label htmlFor="seats">Number of Seats</label>
            <input
              type="number"
              id="seats"
              name="seats"
              value={formData.seats}
              onChange={handleChange}
              min="1"
              max={bus.availableSeats || bus.available_seats}
              required
            />
            <small>Available: {bus.availableSeats || bus.available_seats} seats</small>
          </div>

          <div className="input-group">
            <label htmlFor="passengerName">Passenger Name</label>
            <div className="input-with-icon">
              <User size={20} />
              <input
                type="text"
                id="passengerName"
                name="passengerName"
                value={formData.passengerName}
                onChange={handleChange}
                placeholder="Full name"
                required
              />
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="passengerPhone">Phone Number</label>
            <div className="input-with-icon">
              <Phone size={20} />
              <input
                type="tel"
                id="passengerPhone"
                name="passengerPhone"
                value={formData.passengerPhone}
                onChange={handleChange}
                placeholder="Contact number"
                required
              />
            </div>
          </div>

          <div className="payment-summary">
            <div className="summary-row">
              <span>Price per seat:</span>
              <span>${bus.price}</span>
            </div>
            <div className="summary-row">
              <span>Number of seats:</span>
              <span>{formData.seats}</span>
            </div>
            <div className="summary-row total">
              <span>Total Amount:</span>
              <span>${totalAmount}</span>
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              <CreditCard size={20} />
              {loading ? 'Processing...' : `Pay $${totalAmount}`}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default BookingModal