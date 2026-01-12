import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Bus, Search, Ticket, Zap, Shield, TrendingDown } from 'lucide-react'
import Navbar from './Navbar'
import Footer from './Footer'

function Dashboard({ user, onLogout }) {
  const navigate = useNavigate()

  const quickActions = [
    {
      icon: Search,
      title: 'Search Buses',
      description: 'Discover routes and book your seat in seconds',
      action: () => navigate('/search'),
      highlight: 'Most Popular'
    },
    {
      icon: Ticket,
      title: 'My Bookings',
      description: 'Track your journeys and manage reservations',
      action: () => navigate('/my-bookings')
    }
  ]

  const features = [
    {
      icon: Zap,
      title: 'Lightning-Fast Booking',
      description: 'Reserve your seat in under 60 seconds. No hassle, no waiting.',
      stat: '< 1 min'
    },
    {
      icon: TrendingDown,
      title: 'Unbeatable Prices',
      description: 'Compare hundreds of routes to find the perfect fare for your budget.',
      stat: 'Save 30%'
    },
    {
      icon: Shield,
      title: 'Bank-Level Security',
      description: 'Your payment data is encrypted and never stored on our servers.',
      stat: '100% Safe'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={user} onLogout={onLogout} />

      <main className="max-w-7xl mx-auto px-4 py-8 space-y-10">

        {/* Hero Welcome */}
        <section className="bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-lg p-8 relative overflow-hidden">
          {/* Subtle pattern overlay */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
            }}></div>
          </div>

          <div className="relative flex items-center justify-between">
            <div>
              <div className="inline-block px-3 py-1 bg-white/10 border border-white/20 rounded-full text-xs text-white mb-3">
                Dashboard
              </div>
              <h1 className="text-2xl font-bold text-white mb-2">
                Hey {user?.name?.split(' ')[0]} 👋
              </h1>
              <p className="text-gray-300 text-sm max-w-md">
                Your next adventure is just a few clicks away. Where are you headed today?
              </p>
            </div>

            <div className="hidden md:flex items-center justify-center border-2 border-white/20 rounded-lg w-24 h-24 bg-white/5 backdrop-blur-sm">
              <Bus size={48} className="text-white" strokeWidth={1.5} />
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">
              Quick Actions
            </h2>
            <span className="text-xs text-gray-500">
              Get started in seconds
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {quickActions.map(({ icon: Icon, title, description, action, highlight }, index) => (
              <button
                key={index}
                onClick={action}
                className="group relative text-left bg-white border-2 border-gray-200 rounded-lg p-6 hover:border-gray-900 hover:shadow-lg transition-all duration-200"
              >
                {highlight && (
                  <div className="absolute -top-2 -right-2 px-2 py-1 bg-gray-900 text-white text-xs font-medium rounded-md shadow-sm">
                    {highlight}
                  </div>
                )}
                
                <div className="flex items-start gap-4">
                  <div className="p-3 border-2 border-gray-200 rounded-lg bg-gray-50 group-hover:border-gray-900 group-hover:bg-gray-900 transition-all duration-200">
                    <Icon size={24} className="text-gray-700 group-hover:text-white transition-colors duration-200" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base font-semibold text-gray-900 mb-1">
                      {title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {description}
                    </p>
                  </div>
                </div>

                {/* Subtle arrow indicator */}
                <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-gray-400">
                    <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="space-y-4">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Why travelers choose BusGo
            </h2>
            <p className="text-sm text-gray-600">
              Join thousands of satisfied passengers who trust us with their journeys
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, description, stat }, index) => (
              <div 
                key={index}
                className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow duration-200"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-2.5 border border-gray-200 rounded-lg bg-gray-50">
                    <Icon size={22} className="text-gray-700" strokeWidth={2} />
                  </div>
                  <span className="px-2.5 py-1 bg-gray-100 border border-gray-200 rounded-full text-xs font-semibold text-gray-700">
                    {stat}
                  </span>
                </div>

                <h3 className="text-base font-semibold text-gray-900 mb-2">
                  {title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Social Proof */}
        <section className="bg-white border border-gray-200 rounded-lg p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-gray-900 mb-1">10,000+</div>
              <div className="text-sm text-gray-600">Happy Travelers</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gray-900 mb-1">50+</div>
              <div className="text-sm text-gray-600">Routes Available</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gray-900 mb-1">24/7</div>
              <div className="text-sm text-gray-600">Customer Support</div>
            </div>
          </div>
        </section>

      </main>
            {/* <Footer /> */}
    </div>
  )
}

export default Dashboard