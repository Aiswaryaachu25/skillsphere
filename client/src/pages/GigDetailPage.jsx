import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import {
  MapPin,
  Clock,
  DollarSign,
  Eye,
  Users,
  Star,
  Calendar,
  CheckCircle,
  Send,
  ArrowLeft,
  Briefcase,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { getGig, submitProposal } from '../services/api'
import toast from 'react-hot-toast'

const GigDetailPage = () => {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()

  const [gig, setGig] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showProposalForm, setShowProposalForm] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [proposal, setProposal] = useState({
    coverLetter: '',
    bidAmount: '',
    estimatedDays: '',
  })

  // Mock gig data
  const mockGig = {
    _id: id,
    title: 'Build a React E-commerce Website',
    description: `We are looking for an experienced React developer to build a full featured e-commerce platform.

The project includes:
- Product listing and detail pages
- Shopping cart and checkout flow
- Payment integration with Razorpay
- Admin dashboard for managing products and orders
- Mobile responsive design
- User authentication and profiles

The ideal candidate should have strong experience with React, Node.js, and MongoDB. Knowledge of payment gateway integration is a plus.`,
    category: 'Web Development',
    skills: ['React', 'Node.js', 'MongoDB', 'Express', 'Razorpay'],
    budget: { min: 15000, max: 25000 },
    deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    location: 'Kochi, Kerala',
    status: 'open',
    views: 45,
    proposals: ['1', '2', '3'],
    milestones: [
      { title: 'UI Design & Frontend', amount: 8000, dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) },
      { title: 'Backend & API', amount: 10000, dueDate: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000) },
      { title: 'Testing & Deployment', amount: 7000, dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000) },
    ],
    client: {
      _id: 'client1',
      name: 'Rahul Menon',
      avatar: '',
      rating: 4.8,
      totalReviews: 12,
      location: 'Kochi, Kerala',
    },
    createdAt: new Date(),
  }

  useEffect(() => {
    fetchGig()
  }, [id])

  const fetchGig = async () => {
    setLoading(true)
    try {
      // Uncomment when backend is ready
      // const res = await getGig(id)
      // setGig(res.data.gig)
      setGig(mockGig)
    } catch (err) {
      toast.error('Gig not found')
      navigate('/gigs')
    } finally {
      setLoading(false)
    }
  }

  const handleProposalSubmit = async (e) => {
    e.preventDefault()
    if (!user) {
      toast.error('Please login to submit a proposal')
      navigate('/login')
      return
    }
    setSubmitting(true)
    try {
      // Uncomment when backend is ready
      // await submitProposal(id, proposal)
      toast.success('Proposal submitted successfully!')
      setShowProposalForm(false)
      setProposal({ coverLetter: '', bidAmount: '', estimatedDays: '' })
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit proposal')
    } finally {
      setSubmitting(false)
    }
  }

  const getDaysLeft = (deadline) => {
    return Math.ceil((new Date(deadline) - Date.now()) / (1000 * 60 * 60 * 24))
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  if (!gig) return null

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Back Button */}
        <button
          onClick={() => navigate('/gigs')}
          className="flex items-center gap-2 text-gray-600 hover:text-indigo-600 mb-6 transition-colors"
        >
          <ArrowLeft size={18} />
          Back to Gigs
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">

            {/* Gig Header */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="bg-indigo-50 text-indigo-700 text-xs font-medium px-3 py-1 rounded-full">
                  {gig.category}
                </span>
                <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                  gig.status === 'open'
                    ? 'bg-green-50 text-green-700'
                    : 'bg-gray-100 text-gray-600'
                }`}>
                  {gig.status.charAt(0).toUpperCase() + gig.status.slice(1)}
                </span>
              </div>

              <h1 className="text-2xl font-bold text-gray-900 mb-4">{gig.title}</h1>

              <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <MapPin size={16} className="text-indigo-500" />
                  {gig.location}
                </div>
                <div className="flex items-center gap-1">
                  <Clock size={16} className="text-amber-500" />
                  {getDaysLeft(gig.deadline)} days left
                </div>
                <div className="flex items-center gap-1">
                  <Eye size={16} />
                  {gig.views} views
                </div>
                <div className="flex items-center gap-1">
                  <Users size={16} />
                  {gig.proposals.length} proposals
                </div>
                <div className="flex items-center gap-1">
                  <Calendar size={16} />
                  Posted {new Date(gig.createdAt).toLocaleDateString()}
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Project Description</h2>
              <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                {gig.description}
              </p>
            </div>

            {/* Skills Required */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Skills Required</h2>
              <div className="flex flex-wrap gap-2">
                {gig.skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-xl text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Milestones */}
            {gig.milestones && gig.milestones.length > 0 && (
              <div className="bg-white rounded-2xl border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Project Milestones</h2>
                <div className="space-y-4">
                  {gig.milestones.map((milestone, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                          {index + 1}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{milestone.title}</p>
                          <p className="text-sm text-gray-500">
                            Due: {new Date(milestone.dueDate).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="text-green-600 font-semibold">
                        ₹{milestone.amount.toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Proposal Form */}
            {showProposalForm && (
              <div className="bg-white rounded-2xl border border-indigo-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Submit Your Proposal</h2>
                <form onSubmit={handleProposalSubmit} className="space-y-4">

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Your Bid Amount (₹)
                      </label>
                      <input
                        type="number"
                        placeholder="e.g. 18000"
                        value={proposal.bidAmount}
                        onChange={(e) => setProposal({ ...proposal, bidAmount: e.target.value })}
                        required
                        className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Estimated Days
                      </label>
                      <input
                        type="number"
                        placeholder="e.g. 12"
                        value={proposal.estimatedDays}
                        onChange={(e) => setProposal({ ...proposal, estimatedDays: e.target.value })}
                        required
                        className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Cover Letter
                    </label>
                    <textarea
                      rows={5}
                      placeholder="Describe why you're the best fit for this project. Mention relevant experience, your approach, and what makes you stand out..."
                      value={proposal.coverLetter}
                      onChange={(e) => setProposal({ ...proposal, coverLetter: e.target.value })}
                      required
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 resize-none"
                    />
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex-1 bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {submitting ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        <>
                          <Send size={18} />
                          Submit Proposal
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowProposalForm(false)}
                      className="px-6 py-3 border border-gray-200 rounded-xl text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">

            {/* Budget Card */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <div className="text-center mb-6">
                <div className="flex items-center justify-center gap-1 text-3xl font-bold text-gray-900 mb-1">
                  <DollarSign size={28} className="text-green-500" />
                  ₹{gig.budget.min.toLocaleString()}
                </div>
                <p className="text-gray-500 text-sm">
                  to ₹{gig.budget.max.toLocaleString()}
                </p>
                <p className="text-gray-400 text-xs mt-1">Budget Range</p>
              </div>

              {user?.role === 'freelancer' && gig.status === 'open' && (
                <button
                  onClick={() => setShowProposalForm(true)}
                  className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2 mb-3"
                >
                  <Send size={18} />
                  Submit Proposal
                </button>
              )}

              {!user && (
                <Link
                  to="/login"
                  className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2 mb-3"
                >
                  Login to Apply
                </Link>
              )}

              <div className="space-y-3 mt-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Deadline</span>
                  <span className="font-medium text-gray-900">
                    {new Date(gig.deadline).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Days Left</span>
                  <span className="font-medium text-amber-600">
                    {getDaysLeft(gig.deadline)} days
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Proposals</span>
                  <span className="font-medium text-gray-900">
                    {gig.proposals.length}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Status</span>
                  <span className="font-medium text-green-600 capitalize">
                    {gig.status}
                  </span>
                </div>
              </div>
            </div>

            {/* Client Card */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">About the Client</h3>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold text-lg">
                  {gig.client?.name?.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{gig.client?.name}</p>
                  <div className="flex items-center gap-1">
                    <Star size={14} className="text-amber-400 fill-amber-400" />
                    <span className="text-sm text-gray-600">
                      {gig.client?.rating} ({gig.client?.totalReviews} reviews)
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-gray-500">
                  <MapPin size={14} />
                  {gig.client?.location}
                </div>
                <div className="flex items-center gap-2 text-gray-500">
                  <CheckCircle size={14} className="text-green-500" />
                  Verified Client
                </div>
                <div className="flex items-center gap-2 text-gray-500">
                  <Briefcase size={14} />
                  Member since 2024
                </div>
              </div>

              <Link
                to={`/profile/${gig.client?._id}`}
                className="mt-4 w-full block text-center border border-indigo-200 text-indigo-600 py-2 rounded-xl text-sm font-medium hover:bg-indigo-50 transition-colors"
              >
                View Profile
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GigDetailPage