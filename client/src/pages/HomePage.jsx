import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Search,
  ArrowRight,
  Star,
  Shield,
  Zap,
  Users,
  Briefcase,
  TrendingUp,
  CheckCircle,
  MapPin,
} from 'lucide-react'
import { getTrendingSkills, getCategories } from '../services/api'

const HomePage = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [trendingSkills, setTrendingSkills] = useState([])
  const [categories, setCategories] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    // Use mock data if backend not connected
    setTrendingSkills([
      { skill: 'React', count: 45 },
      { skill: 'Node.js', count: 38 },
      { skill: 'Python', count: 32 },
      { skill: 'UI/UX Design', count: 28 },
      { skill: 'MongoDB', count: 24 },
      { skill: 'Flutter', count: 20 },
    ])

    setCategories([
      { category: 'Web Development', count: 120 },
      { category: 'Mobile Development', count: 85 },
      { category: 'UI/UX Design', count: 67 },
      { category: 'Data Science', count: 54 },
      { category: 'Content Writing', count: 43 },
      { category: 'Digital Marketing', count: 38 },
    ])

    // Uncomment when backend is ready
    // getTrendingSkills().then(res => setTrendingSkills(res.data.trendingSkills))
    // getCategories().then(res => setCategories(res.data.categories))
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/gigs?q=${searchQuery}`)
    }
  }

  const stats = [
    { label: 'Active Freelancers', value: '10,000+', icon: Users },
    { label: 'Projects Completed', value: '25,000+', icon: Briefcase },
    { label: 'Client Satisfaction', value: '98%', icon: Star },
    { label: 'Cities Covered', value: '50+', icon: MapPin },
  ]

  const features = [
    {
      icon: Zap,
      title: 'AI-Powered Matching',
      description: 'Our AI instantly matches your project with the best freelancers based on skills, location, and rating.',
    },
    {
      icon: Shield,
      title: 'Secure Payments',
      description: 'Escrow payment system ensures your money is safe. Pay only when work is completed and approved.',
    },
    {
      icon: Star,
      title: 'Verified Professionals',
      description: 'Every freelancer is verified with portfolio checks, skill assessments and identity verification.',
    },
    {
      icon: TrendingUp,
      title: 'Real-Time Collaboration',
      description: 'Built-in chat, file sharing, and project tracking tools keep your project moving forward.',
    },
  ]

  const howItWorks = [
    {
      step: '01',
      title: 'Post Your Project',
      description: 'Describe your project, set your budget and timeline. It takes less than 2 minutes.',
    },
    {
      step: '02',
      title: 'Receive Proposals',
      description: 'Get proposals from verified freelancers. Our AI highlights the best matches for you.',
    },
    {
      step: '03',
      title: 'Collaborate & Track',
      description: 'Work together using our built-in tools. Track progress with milestone updates.',
    },
    {
      step: '04',
      title: 'Pay Securely',
      description: 'Release payment only when you are satisfied. Dispute resolution available if needed.',
    },
  ]

  const testimonials = [
    {
      name: 'Rahul Menon',
      role: 'Startup Founder, Kochi',
      avatar: 'R',
      rating: 5,
      comment: 'Found an amazing React developer within 24 hours. The AI matching is incredibly accurate.',
    },
    {
      name: 'Priya Nair',
      role: 'Freelance Designer, Trivandrum',
      avatar: 'P',
      rating: 5,
      comment: 'SkillSphere helped me grow my freelance income by 3x. The platform is clean and professional.',
    },
    {
      name: 'Arun Kumar',
      role: 'Product Manager, Bangalore',
      avatar: 'A',
      rating: 5,
      comment: 'Best freelance platform for finding local talent. Secure payments and great support.',
    },
  ]

  const categoryIcons = {
    'Web Development': '🌐',
    'Mobile Development': '📱',
    'UI/UX Design': '🎨',
    'Data Science': '📊',
    'Content Writing': '✍️',
    'Digital Marketing': '📣',
    'AI/ML': '🤖',
    'Video Editing': '🎬',
  }

  return (
    <div className="w-full">

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Zap size={14} />
            AI-Powered Hyperlocal Freelance Platform
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
            Find Top Freelancers
            <span className="text-indigo-600"> Near You</span>
          </h1>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
            Connect with verified local professionals, post projects, and grow your business with AI-powered matching and secure payments.
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-8">
            <div className="flex gap-3 bg-white border border-gray-200 rounded-2xl p-2 shadow-lg">
              <div className="flex items-center gap-2 flex-1 px-3">
                <Search size={20} className="text-gray-400" />
                <input
                  type="text"
                  placeholder="Search for React developer, UI designer, writer..."
                  className="flex-1 outline-none text-gray-700 placeholder-gray-400"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <button
                type="submit"
                className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-indigo-700 transition-colors flex items-center gap-2"
              >
                Search
                <ArrowRight size={16} />
              </button>
            </div>
          </form>

          {/* Trending Skills */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            <span className="text-gray-500 text-sm">Trending:</span>
            {trendingSkills.map((item) => (
              <button
                key={item.skill}
                onClick={() => navigate(`/gigs?skills=${item.skill}`)}
                className="bg-white border border-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm hover:border-indigo-400 hover:text-indigo-600 transition-colors"
              >
                {item.skill}
              </button>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
            >
              Post a Project
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/gigs"
              className="bg-white text-indigo-600 border-2 border-indigo-200 px-8 py-4 rounded-xl font-semibold hover:border-indigo-400 transition-colors"
            >
              Browse Gigs
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="flex justify-center mb-3">
                  <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center">
                    <stat.icon size={24} className="text-indigo-600" />
                  </div>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-gray-500 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Browse by Category</h2>
            <p className="text-gray-600">Find the right professional for every type of project</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <button
                key={cat.category}
                onClick={() => navigate(`/gigs?category=${cat.category}`)}
                className="bg-white border border-gray-200 rounded-2xl p-6 text-left hover:border-indigo-300 hover:shadow-md transition-all group"
              >
                <div className="text-3xl mb-3">
                  {categoryIcons[cat.category] || '💼'}
                </div>
                <h3 className="font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">
                  {cat.category}
                </h3>
                <p className="text-gray-500 text-sm mt-1">{cat.count} open gigs</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose SkillSphere?</h2>
            <p className="text-gray-600">Everything you need to hire or get hired, in one platform</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => (
              <div key={feature.title} className="text-center p-6">
                <div className="flex justify-center mb-4">
                  <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center">
                    <feature.icon size={28} className="text-indigo-600" />
                  </div>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-gray-600">Get started in minutes, not hours</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {howItWorks.map((step, index) => (
              <div key={step.step} className="relative text-center">
                {index < howItWorks.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-indigo-100 z-0"></div>
                )}
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-indigo-600 text-white rounded-2xl flex items-center justify-center text-xl font-bold mx-auto mb-4">
                    {step.step}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What People Say</h2>
            <p className="text-gray-600">Trusted by thousands of clients and freelancers</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-gray-50 border border-gray-100 rounded-2xl p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={16} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed">"{t.comment}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-semibold">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">{t.name}</div>
                    <div className="text-gray-500 text-xs">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 px-4 bg-indigo-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-indigo-200 text-lg mb-8">
            Join thousands of clients and freelancers already using SkillSphere
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="bg-white text-indigo-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
            >
              <CheckCircle size={18} />
              Join as Client
            </Link>
            <Link
              to="/register?role=freelancer"
              className="bg-indigo-500 text-white border-2 border-indigo-400 px-8 py-4 rounded-xl font-semibold hover:bg-indigo-400 transition-colors"
            >
              Join as Freelancer
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}

export default HomePage