import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  Search,
  Filter,
  MapPin,
  Clock,
  DollarSign,
  Star,
  Briefcase,
  ChevronDown,
  X,
} from 'lucide-react'
import { getGigs, getCategories } from '../services/api'

const GigsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [gigs, setGigs] = useState([])
  const [loading, setLoading] = useState(true)
  const [totalPages, setTotalPages] = useState(1)
  const [currentPage, setCurrentPage] = useState(1)
  const [showFilters, setShowFilters] = useState(false)
  const [categories, setCategories] = useState([])

  const [filters, setFilters] = useState({
    q: searchParams.get('q') || '',
    category: searchParams.get('category') || '',
    location: '',
    minBudget: '',
    maxBudget: '',
    skills: searchParams.get('skills') || '',
    sort: '-createdAt',
  })

  // Mock gigs data for when backend is not connected
  const mockGigs = [
    {
      _id: '1',
      title: 'Build a React E-commerce Website',
      description: 'Looking for an experienced React developer to build a full featured e-commerce platform with cart, payments and admin dashboard.',
      category: 'Web Development',
      skills: ['React', 'Node.js', 'MongoDB'],
      budget: { min: 15000, max: 25000 },
      deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
      location: 'Kochi, Kerala',
      status: 'open',
      views: 45,
      proposals: ['1', '2', '3'],
      client: { name: 'Rahul Menon', avatar: '', rating: 4.8 },
      createdAt: new Date(),
    },
    {
      _id: '2',
      title: 'Design a Mobile App UI for Fitness Tracker',
      description: 'Need a talented UI/UX designer to create beautiful and intuitive screens for our fitness tracking mobile application.',
      category: 'UI/UX Design',
      skills: ['Figma', 'UI Design', 'Mobile Design'],
      budget: { min: 8000, max: 12000 },
      deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      location: 'Remote',
      status: 'open',
      views: 32,
      proposals: ['1'],
      client: { name: 'Priya Nair', avatar: '', rating: 4.5 },
      createdAt: new Date(),
    },
    {
      _id: '3',
      title: 'Python Data Analysis and Visualization',
      description: 'Require a data scientist to analyze our sales data and create interactive dashboards using Python and visualization libraries.',
      category: 'Data Science',
      skills: ['Python', 'Pandas', 'Matplotlib', 'Power BI'],
      budget: { min: 10000, max: 18000 },
      deadline: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000),
      location: 'Bangalore',
      status: 'open',
      views: 28,
      proposals: ['1', '2'],
      client: { name: 'Arun Kumar', avatar: '', rating: 4.9 },
      createdAt: new Date(),
    },
    {
      _id: '4',
      title: 'Flutter Mobile App Development',
      description: 'Build a cross-platform mobile app for our delivery service using Flutter. Should work on both iOS and Android.',
      category: 'Mobile Development',
      skills: ['Flutter', 'Dart', 'Firebase'],
      budget: { min: 20000, max: 35000 },
      deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      location: 'Trivandrum, Kerala',
      status: 'open',
      views: 67,
      proposals: ['1', '2', '3', '4'],
      client: { name: 'Sneha Pillai', avatar: '', rating: 4.7 },
      createdAt: new Date(),
    },
    {
      _id: '5',
      title: 'Content Writer for Tech Blog',
      description: 'Looking for an experienced tech content writer to produce 10 high quality articles per month on AI, web development and cloud computing.',
      category: 'Content Writing',
      skills: ['Content Writing', 'SEO', 'Technical Writing'],
      budget: { min: 5000, max: 8000 },
      deadline: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
      location: 'Remote',
      status: 'open',
      views: 19,
      proposals: ['1'],
      client: { name: 'Vikram Singh', avatar: '', rating: 4.3 },
      createdAt: new Date(),
    },
    {
      _id: '6',
      title: 'Machine Learning Model for Price Prediction',
      description: 'Need an ML engineer to build and deploy a house price prediction model using Python and scikit-learn.',
      category: 'AI/ML',
      skills: ['Python', 'Machine Learning', 'scikit-learn', 'TensorFlow'],
      budget: { min: 25000, max: 40000 },
      deadline: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000),
      location: 'Remote',
      status: 'open',
      views: 54,
      proposals: ['1', '2', '3'],
      client: { name: 'Deepa Thomas', avatar: '', rating: 5.0 },
      createdAt: new Date(),
    },
  ]

  useEffect(() => {
    fetchGigs()
  }, [currentPage, filters])

  const fetchGigs = async () => {
    setLoading(true)
    try {
      // Uncomment when backend is ready
      // const res = await getGigs({ ...filters, page: currentPage })
      // setGigs(res.data.gigs)
      // setTotalPages(res.data.pages)

      // Mock data filter
      let filtered = mockGigs
      if (filters.q) {
        filtered = filtered.filter(g =>
          g.title.toLowerCase().includes(filters.q.toLowerCase()) ||
          g.description.toLowerCase().includes(filters.q.toLowerCase())
        )
      }
      if (filters.category) {
        filtered = filtered.filter(g => g.category === filters.category)
      }
      if (filters.skills) {
        filtered = filtered.filter(g =>
          g.skills.some(s => s.toLowerCase().includes(filters.skills.toLowerCase()))
        )
      }
      setGigs(filtered)
      setTotalPages(1)
    } catch (err) {
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value })
    setCurrentPage(1)
  }

  const clearFilters = () => {
    setFilters({
      q: '',
      category: '',
      location: '',
      minBudget: '',
      maxBudget: '',
      skills: '',
      sort: '-createdAt',
    })
  }

  const getDaysLeft = (deadline) => {
    const days = Math.ceil((new Date(deadline) - Date.now()) / (1000 * 60 * 60 * 24))
    return days
  }

  const categoryList = [
    'Web Development',
    'Mobile Development',
    'UI/UX Design',
    'Graphic Design',
    'Content Writing',
    'Digital Marketing',
    'Data Science',
    'AI/ML',
    'Video Editing',
  ]

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Browse Gigs</h1>

          {/* Search Bar */}
          <div className="flex gap-3">
            <div className="flex-1 flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3">
              <Search size={18} className="text-gray-400" />
              <input
                type="text"
                name="q"
                placeholder="Search gigs by title, skill, or keyword..."
                value={filters.q}
                onChange={handleFilterChange}
                className="flex-1 bg-transparent outline-none text-gray-700 placeholder-gray-400"
              />
              {filters.q && (
                <button onClick={() => setFilters({ ...filters, q: '' })}>
                  <X size={16} className="text-gray-400 hover:text-gray-600" />
                </button>
              )}
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl border font-medium transition-colors ${
                showFilters
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-indigo-300'
              }`}
            >
              <Filter size={18} />
              Filters
              <ChevronDown size={16} className={`transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="mt-4 p-4 bg-gray-50 rounded-xl border border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

                {/* Category */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <select
                    name="category"
                    value={filters.category}
                    onChange={handleFilterChange}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-gray-700 outline-none focus:border-indigo-400"
                  >
                    <option value="">All Categories</option>
                    {categoryList.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                {/* Location */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                  <input
                    type="text"
                    name="location"
                    placeholder="e.g. Kochi, Remote"
                    value={filters.location}
                    onChange={handleFilterChange}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-gray-700 outline-none focus:border-indigo-400"
                  />
                </div>

                {/* Min Budget */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Min Budget (₹)</label>
                  <input
                    type="number"
                    name="minBudget"
                    placeholder="e.g. 5000"
                    value={filters.minBudget}
                    onChange={handleFilterChange}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-gray-700 outline-none focus:border-indigo-400"
                  />
                </div>

                {/* Max Budget */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Max Budget (₹)</label>
                  <input
                    type="number"
                    name="maxBudget"
                    placeholder="e.g. 50000"
                    value={filters.maxBudget}
                    onChange={handleFilterChange}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-gray-700 outline-none focus:border-indigo-400"
                  />
                </div>
              </div>

              {/* Sort and Clear */}
              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center gap-2">
                  <label className="text-sm font-medium text-gray-700">Sort by:</label>
                  <select
                    name="sort"
                    value={filters.sort}
                    onChange={handleFilterChange}
                    className="border border-gray-200 rounded-lg px-3 py-1.5 text-gray-700 outline-none focus:border-indigo-400 text-sm"
                  >
                    <option value="-createdAt">Newest First</option>
                    <option value="createdAt">Oldest First</option>
                    <option value="budget.min">Lowest Budget</option>
                    <option value="-budget.max">Highest Budget</option>
                  </select>
                </div>
                <button
                  onClick={clearFilters}
                  className="text-sm text-red-500 hover:text-red-700 font-medium"
                >
                  Clear All Filters
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Results count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-600">
            <span className="font-semibold text-gray-900">{gigs.length}</span> gigs found
          </p>
        </div>

        {/* Gig Cards */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-200 p-6 animate-pulse">
                <div className="h-4 bg-gray-200 rounded mb-3 w-3/4"></div>
                <div className="h-3 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-200 rounded mb-4 w-2/3"></div>
                <div className="flex gap-2 mb-4">
                  <div className="h-6 w-16 bg-gray-200 rounded-full"></div>
                  <div className="h-6 w-16 bg-gray-200 rounded-full"></div>
                </div>
                <div className="h-8 bg-gray-200 rounded-lg"></div>
              </div>
            ))}
          </div>
        ) : gigs.length === 0 ? (
          <div className="text-center py-20">
            <Briefcase size={48} className="text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No gigs found</h3>
            <p className="text-gray-500">Try adjusting your filters or search query</p>
            <button
              onClick={clearFilters}
              className="mt-4 text-indigo-600 font-medium hover:underline"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gigs.map((gig) => (
              <Link
                key={gig._id}
                to={`/gigs/${gig._id}`}
                className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-md hover:border-indigo-200 transition-all group"
              >
                {/* Category Badge */}
                <div className="flex items-center justify-between mb-3">
                  <span className="bg-indigo-50 text-indigo-700 text-xs font-medium px-3 py-1 rounded-full">
                    {gig.category}
                  </span>
                  <span className="text-gray-400 text-xs flex items-center gap-1">
                    <Clock size={12} />
                    {getDaysLeft(gig.deadline)} days left
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors line-clamp-2">
                  {gig.title}
                </h3>

                {/* Description */}
                <p className="text-gray-500 text-sm mb-4 line-clamp-2">
                  {gig.description}
                </p>

                {/* Skills */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {gig.skills.slice(0, 3).map((skill) => (
                    <span
                      key={skill}
                      className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                  {gig.skills.length > 3 && (
                    <span className="text-gray-400 text-xs py-1">
                      +{gig.skills.length - 3} more
                    </span>
                  )}
                </div>

                {/* Budget and Location */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-green-600 font-semibold">
                    <DollarSign size={16} />
                    <span>₹{gig.budget.min.toLocaleString()} - ₹{gig.budget.max.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-500 text-sm">
                    <MapPin size={14} />
                    {gig.location}
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 bg-indigo-100 rounded-full flex items-center justify-center text-xs font-semibold text-indigo-600">
                      {gig.client?.name?.charAt(0)}
                    </div>
                    <span className="text-gray-600 text-sm">{gig.client?.name}</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-gray-400">
                    <span>{gig.proposals?.length} proposals</span>
                    <span>{gig.views} views</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-10">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 border border-gray-200 rounded-lg text-gray-700 hover:border-indigo-300 disabled:opacity-50"
            >
              Previous
            </button>
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  currentPage === i + 1
                    ? 'bg-indigo-600 text-white'
                    : 'border border-gray-200 text-gray-700 hover:border-indigo-300'
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-4 py-2 border border-gray-200 rounded-lg text-gray-700 hover:border-indigo-300 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default GigsPage