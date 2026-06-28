import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Briefcase,
  DollarSign,
  Star,
  Users,
  Plus,
  Clock,
  CheckCircle,
  XCircle,
  TrendingUp,
  MessageSquare,
  Bell,
  Eye,
  Send,
  Award,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const DashboardPage = () => {
  const { user } = useAuth()
  const navigate = useNavigate()

  // Mock data
  const clientStats = [
    { label: 'Active Gigs', value: '4', icon: Briefcase, color: 'bg-indigo-50 text-indigo-600' },
    { label: 'Total Spent', value: '₹45,000', icon: DollarSign, color: 'bg-green-50 text-green-600' },
    { label: 'Hired Freelancers', value: '8', icon: Users, color: 'bg-purple-50 text-purple-600' },
    { label: 'Completed Projects', value: '12', icon: CheckCircle, color: 'bg-amber-50 text-amber-600' },
  ]

  const freelancerStats = [
    { label: 'Active Proposals', value: '6', icon: Send, color: 'bg-indigo-50 text-indigo-600' },
    { label: 'Total Earned', value: '₹82,000', icon: DollarSign, color: 'bg-green-50 text-green-600' },
    { label: 'Rating', value: '4.8', icon: Star, color: 'bg-amber-50 text-amber-600' },
    { label: 'Completed Jobs', value: '15', icon: Award, color: 'bg-purple-50 text-purple-600' },
  ]

  const mockGigs = [
    {
      _id: '1',
      title: 'Build a React E-commerce Website',
      status: 'open',
      proposals: 3,
      budget: { min: 15000, max: 25000 },
      deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
      category: 'Web Development',
    },
    {
      _id: '2',
      title: 'Design a Mobile App UI',
      status: 'in_progress',
      proposals: 1,
      budget: { min: 8000, max: 12000 },
      deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      category: 'UI/UX Design',
    },
    {
      _id: '3',
      title: 'Python Data Analysis',
      status: 'completed',
      proposals: 5,
      budget: { min: 10000, max: 18000 },
      deadline: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      category: 'Data Science',
    },
  ]

  const mockProposals = [
    {
      _id: '1',
      gig: { title: 'Build React E-commerce Website', budget: { min: 15000, max: 25000 } },
      bidAmount: 18000,
      estimatedDays: 12,
      status: 'pending',
      createdAt: new Date(),
    },
    {
      _id: '2',
      gig: { title: 'Flutter Mobile App Development', budget: { min: 20000, max: 35000 } },
      bidAmount: 28000,
      estimatedDays: 25,
      status: 'accepted',
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    },
    {
      _id: '3',
      gig: { title: 'Machine Learning Price Prediction', budget: { min: 25000, max: 40000 } },
      bidAmount: 32000,
      estimatedDays: 30,
      status: 'rejected',
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    },
  ]

  const mockNotifications = [
    { _id: '1', title: 'New Proposal', message: 'You received a new proposal for React E-commerce Website', type: 'new_proposal', isRead: false, createdAt: new Date() },
    { _id: '2', title: 'Proposal Accepted', message: 'Your proposal for Flutter App was accepted!', type: 'proposal_accepted', isRead: false, createdAt: new Date(Date.now() - 60 * 60 * 1000) },
    { _id: '3', title: 'Payment Received', message: 'Payment of ₹18,000 received for completed milestone', type: 'payment_received', isRead: true, createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000) },
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'open': return 'bg-green-50 text-green-700'
      case 'in_progress': return 'bg-blue-50 text-blue-700'
      case 'completed': return 'bg-gray-100 text-gray-600'
      case 'cancelled': return 'bg-red-50 text-red-600'
      case 'pending': return 'bg-amber-50 text-amber-700'
      case 'accepted': return 'bg-green-50 text-green-700'
      case 'rejected': return 'bg-red-50 text-red-600'
      default: return 'bg-gray-100 text-gray-600'
    }
  }

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'new_proposal': return '📋'
      case 'proposal_accepted': return '✅'
      case 'proposal_rejected': return '❌'
      case 'payment_received': return '💰'
      case 'new_message': return '💬'
      case 'review_added': return '⭐'
      default: return '🔔'
    }
  }

  const getDaysLeft = (deadline) => {
    return Math.ceil((new Date(deadline) - Date.now()) / (1000 * 60 * 60 * 24))
  }

  const stats = user?.role === 'freelancer' ? freelancerStats : clientStats

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-6 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Welcome back, {user?.name?.split(' ')[0]}! 👋
            </h1>
            <p className="text-gray-500 mt-1 capitalize">
              {user?.role} Dashboard
            </p>
          </div>

          {user?.role === 'client' && (
            <Link
              to="/gigs/create"
              className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-medium hover:bg-indigo-700 transition-colors flex items-center gap-2"
            >
              <Plus size={18} />
              Post a Gig
            </Link>
          )}
          {user?.role === 'freelancer' && (
            <Link
              to="/gigs"
              className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-medium hover:bg-indigo-700 transition-colors flex items-center gap-2"
            >
              <Briefcase size={18} />
              Browse Gigs
            </Link>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="bg-white rounded-2xl border border-gray-200 p-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${stat.color}`}>
                    <stat.icon size={20} />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-gray-500 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Client — My Gigs */}
            {user?.role === 'client' && (
              <div className="bg-white rounded-2xl border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-lg font-semibold text-gray-900">My Gigs</h2>
                  <Link to="/gigs/create" className="text-indigo-600 text-sm font-medium hover:underline">
                    + Post New
                  </Link>
                </div>
                <div className="space-y-4">
                  {mockGigs.map((gig) => (
                    <div
                      key={gig._id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100 hover:border-indigo-200 transition-colors"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-medium text-gray-900">{gig.title}</h3>
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getStatusColor(gig.status)}`}>
                            {gig.status.replace('_', ' ')}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span>{gig.category}</span>
                          <span>₹{gig.budget.min.toLocaleString()} - ₹{gig.budget.max.toLocaleString()}</span>
                          <span className="flex items-center gap-1">
                            <Users size={12} />
                            {gig.proposals} proposals
                          </span>
                          {getDaysLeft(gig.deadline) > 0 && (
                            <span className="flex items-center gap-1 text-amber-600">
                              <Clock size={12} />
                              {getDaysLeft(gig.deadline)} days left
                            </span>
                          )}
                        </div>
                      </div>
                      <Link
                        to={`/gigs/${gig._id}`}
                        className="ml-4 text-indigo-600 hover:text-indigo-700 p-2 hover:bg-indigo-50 rounded-lg transition-colors"
                      >
                        <Eye size={18} />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Freelancer — My Proposals */}
            {user?.role === 'freelancer' && (
              <div className="bg-white rounded-2xl border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-lg font-semibold text-gray-900">My Proposals</h2>
                  <Link to="/gigs" className="text-indigo-600 text-sm font-medium hover:underline">
                    Browse More
                  </Link>
                </div>
                <div className="space-y-4">
                  {mockProposals.map((proposal) => (
                    <div
                      key={proposal._id}
                      className="p-4 bg-gray-50 rounded-xl border border-gray-100"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-medium text-gray-900">{proposal.gig.title}</h3>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getStatusColor(proposal.status)}`}>
                          {proposal.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span className="text-green-600 font-medium">
                          Bid: ₹{proposal.bidAmount.toLocaleString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock size={12} />
                          {proposal.estimatedDays} days
                        </span>
                        <span>
                          {new Date(proposal.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Earnings Chart placeholder for freelancer */}
            {user?.role === 'freelancer' && (
              <div className="bg-white rounded-2xl border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Earnings Overview
                </h2>
                <div className="flex items-end gap-2 h-32">
                  {[40, 65, 45, 80, 55, 90, 70].map((height, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <div
                        className="w-full bg-indigo-500 rounded-t-lg transition-all hover:bg-indigo-600"
                        style={{ height: `${height}%` }}
                      ></div>
                      <span className="text-xs text-gray-400">
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">

            {/* Profile Card */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-3 text-2xl font-bold text-indigo-600">
                {user?.name?.charAt(0)}
              </div>
              <h3 className="font-semibold text-gray-900">{user?.name}</h3>
              <p className="text-gray-500 text-sm capitalize mb-1">{user?.role}</p>
              <p className="text-gray-400 text-xs mb-4">{user?.email}</p>

              <div className="flex items-center justify-center gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={14}
                    className={star <= 4 ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'}
                  />
                ))}
                <span className="text-sm text-gray-600 ml-1">4.8</span>
              </div>

              <Link
                to={`/profile/${user?.id}`}
                className="w-full block border border-indigo-200 text-indigo-600 py-2 rounded-xl text-sm font-medium hover:bg-indigo-50 transition-colors"
              >
                View My Profile
              </Link>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-2">
                {user?.role === 'client' ? (
                  <>
                    <Link to="/gigs/create" className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors text-gray-700">
                      <Plus size={18} className="text-indigo-600" />
                      Post a New Gig
                    </Link>
                    <Link to="/gigs" className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors text-gray-700">
                      <Eye size={18} className="text-indigo-600" />
                      Browse Freelancers
                    </Link>
                    <Link to="/chat" className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors text-gray-700">
                      <MessageSquare size={18} className="text-indigo-600" />
                      Messages
                    </Link>
                  </>
                ) : (
                  <>
                    <Link to="/gigs" className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors text-gray-700">
                      <Briefcase size={18} className="text-indigo-600" />
                      Find New Gigs
                    </Link>
                    <Link to="/chat" className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors text-gray-700">
                      <MessageSquare size={18} className="text-indigo-600" />
                      Messages
                    </Link>
                    <Link to={`/profile/${user?.id}`} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors text-gray-700">
                      <TrendingUp size={18} className="text-indigo-600" />
                      Update Profile
                    </Link>
                  </>
                )}
              </div>
            </div>

            {/* Notifications */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Notifications</h3>
                <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                  {mockNotifications.filter(n => !n.isRead).length}
                </span>
              </div>
              <div className="space-y-3">
                {mockNotifications.map((notif) => (
                  <div
                    key={notif._id}
                    className={`p-3 rounded-xl text-sm transition-colors ${
                      notif.isRead ? 'bg-gray-50' : 'bg-indigo-50 border border-indigo-100'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <span className="text-lg">{getNotificationIcon(notif.type)}</span>
                      <div>
                        <p className="font-medium text-gray-900">{notif.title}</p>
                        <p className="text-gray-500 text-xs mt-0.5">{notif.message}</p>
                        <p className="text-gray-400 text-xs mt-1">
                          {new Date(notif.createdAt).toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage