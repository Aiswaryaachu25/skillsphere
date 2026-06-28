import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  MapPin,
  Star,
  Briefcase,
  Clock,
  CheckCircle,
  Edit,
  MessageSquare,
  Award,
  TrendingUp,
  DollarSign,
  Calendar,
  Shield,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const ProfilePage = () => {
  const { id } = useParams()
  const { user } = useAuth()
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')

  const mockProfile = {
    _id: id,
    name: 'Arjun Krishnan',
    email: 'arjun@example.com',
    role: 'freelancer',
    avatar: '',
    bio: 'Full Stack Developer with 4 years of experience building scalable web applications. Specialized in MERN stack, React Native, and cloud deployments. Passionate about clean code and great user experiences.',
    location: 'Kochi, Kerala',
    skills: ['React', 'Node.js', 'MongoDB', 'Express', 'React Native', 'AWS', 'Docker', 'TypeScript'],
    hourlyRate: 1500,
    rating: 4.9,
    totalReviews: 24,
    availability: true,
    isEmailVerified: true,
    completedJobs: 32,
    totalEarned: 485000,
    createdAt: new Date('2023-01-15'),
    portfolio: [
      {
        _id: '1',
        title: 'E-commerce Platform',
        description: 'Full stack e-commerce app with React and Node.js',
        image: '',
        tags: ['React', 'Node.js', 'MongoDB'],
      },
      {
        _id: '2',
        title: 'Fitness Tracking App',
        description: 'Mobile app built with React Native and Firebase',
        image: '',
        tags: ['React Native', 'Firebase'],
      },
      {
        _id: '3',
        title: 'AI Chatbot Dashboard',
        description: 'Admin dashboard with AI integration using OpenAI API',
        image: '',
        tags: ['React', 'Python', 'OpenAI'],
      },
    ],
    experience: [
      {
        _id: '1',
        title: 'Senior Frontend Developer',
        company: 'TechCorp Kochi',
        duration: '2022 - Present',
        description: 'Led frontend development for 3 major products',
      },
      {
        _id: '2',
        title: 'Full Stack Developer',
        company: 'Startup Hub',
        duration: '2020 - 2022',
        description: 'Built and deployed multiple client projects',
      },
    ],
    certifications: [
      { title: 'AWS Certified Developer', issuer: 'Amazon', year: '2023' },
      { title: 'MongoDB Developer', issuer: 'MongoDB University', year: '2022' },
      { title: 'React Advanced', issuer: 'Meta', year: '2021' },
    ],
    reviews: [
      {
        _id: '1',
        reviewer: { name: 'Rahul Menon', avatar: '' },
        rating: 5,
        comment: 'Exceptional work! Arjun delivered the project ahead of schedule with great quality.',
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      },
      {
        _id: '2',
        reviewer: { name: 'Priya Nair', avatar: '' },
        rating: 5,
        comment: 'Very professional and skilled developer. Would definitely hire again.',
        createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
      },
      {
        _id: '3',
        reviewer: { name: 'Arun Kumar', avatar: '' },
        rating: 4,
        comment: 'Good communication and solid technical skills. Delivered as promised.',
        createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
      },
    ],
  }

  useEffect(() => {
    setLoading(true)
    setTimeout(() => {
      setProfile(mockProfile)
      setLoading(false)
    }, 500)
  }, [id])

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'experience', label: 'Experience' },
    { id: 'reviews', label: `Reviews (${mockProfile.totalReviews})` },
  ]

  const isOwnProfile = user?._id === id || user?.id === id

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-5xl mx-auto space-y-6">

        {/* Profile Header */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          {/* Cover */}
          <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600"></div>

          <div className="px-6 pb-6">
            <div className="flex items-end justify-between -mt-12 mb-4">
              <div className="w-24 h-24 bg-white rounded-2xl border-4 border-white shadow-md flex items-center justify-center text-4xl font-bold text-indigo-600 bg-indigo-50">
                {profile.name.charAt(0)}
              </div>
              <div className="flex gap-3 mt-14">
                {isOwnProfile ? (
                  <button className="flex items-center gap-2 border border-gray-200 text-gray-700 px-4 py-2 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors">
                    <Edit size={16} />
                    Edit Profile
                  </button>
                ) : (
                  <>
                    <Link
                      to="/chat"
                      className="flex items-center gap-2 border border-indigo-200 text-indigo-600 px-4 py-2 rounded-xl text-sm font-medium hover:bg-indigo-50 transition-colors"
                    >
                      <MessageSquare size={16} />
                      Message
                    </Link>
                    <button className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors">
                      Hire Now
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h1 className="text-2xl font-bold text-gray-900">{profile.name}</h1>
                  {profile.isEmailVerified && (
                    <Shield size={18} className="text-indigo-500" />
                  )}
                  {profile.availability && (
                    <span className="bg-green-50 text-green-700 text-xs px-2 py-0.5 rounded-full font-medium">
                      Available
                    </span>
                  )}
                </div>
                <p className="text-gray-500 capitalize mb-2">{profile.role}</p>
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <MapPin size={14} />
                    {profile.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar size={14} />
                    Member since {new Date(profile.createdAt).getFullYear()}
                  </span>
                  <span className="flex items-center gap-1 text-amber-500">
                    <Star size={14} className="fill-amber-400" />
                    {profile.rating} ({profile.totalReviews} reviews)
                  </span>
                  <span className="flex items-center gap-1 text-green-600 font-medium">
                    <DollarSign size={14} />
                    ₹{profile.hourlyRate}/hr
                  </span>
                </div>
              </div>

              {/* Stats */}
              <div className="flex gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">{profile.completedJobs}</div>
                  <div className="text-xs text-gray-500">Jobs Done</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">{profile.rating}</div>
                  <div className="text-xs text-gray-500">Rating</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">
                    ₹{(profile.totalEarned / 1000).toFixed(0)}K
                  </div>
                  <div className="text-xs text-gray-500">Earned</div>
                </div>
              </div>
            </div>

            {/* Bio */}
            <p className="text-gray-600 mt-4 leading-relaxed">{profile.bio}</p>

            {/* Skills */}
            <div className="flex flex-wrap gap-2 mt-4">
              {profile.skills.map((skill) => (
                <span
                  key={skill}
                  className="bg-indigo-50 text-indigo-700 text-sm px-3 py-1 rounded-full font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl border border-gray-200">
          <div className="flex border-b border-gray-200 px-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-4 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-indigo-600 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-6">

            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Certifications</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {profile.certifications.map((cert, i) => (
                      <div key={i} className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                        <Award size={20} className="text-indigo-500 mt-0.5" />
                        <div>
                          <p className="font-medium text-gray-900 text-sm">{cert.title}</p>
                          <p className="text-gray-500 text-xs">{cert.issuer}</p>
                          <p className="text-gray-400 text-xs">{cert.year}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Portfolio Tab */}
            {activeTab === 'portfolio' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {profile.portfolio.map((item) => (
                  <div key={item._id} className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                    <div className="h-36 bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center">
                      <Briefcase size={40} className="text-indigo-300" />
                    </div>
                    <div className="p-4">
                      <h4 className="font-semibold text-gray-900 mb-1">{item.title}</h4>
                      <p className="text-gray-500 text-sm mb-3">{item.description}</p>
                      <div className="flex flex-wrap gap-1">
                        {item.tags.map((tag) => (
                          <span key={tag} className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Experience Tab */}
            {activeTab === 'experience' && (
              <div className="space-y-4">
                {profile.experience.map((exp) => (
                  <div key={exp._id} className="flex gap-4 p-4 bg-gray-50 rounded-xl">
                    <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Briefcase size={18} className="text-indigo-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{exp.title}</h4>
                      <p className="text-indigo-600 text-sm">{exp.company}</p>
                      <p className="text-gray-400 text-xs mb-2 flex items-center gap-1">
                        <Clock size={12} />
                        {exp.duration}
                      </p>
                      <p className="text-gray-500 text-sm">{exp.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Reviews Tab */}
            {activeTab === 'reviews' && (
              <div className="space-y-4">
                {/* Rating Summary */}
                <div className="flex items-center gap-6 p-4 bg-indigo-50 rounded-xl mb-6">
                  <div className="text-center">
                    <div className="text-5xl font-bold text-indigo-600">{profile.rating}</div>
                    <div className="flex items-center justify-center gap-0.5 mt-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={16}
                          className={star <= Math.round(profile.rating)
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-gray-200 fill-gray-200'
                          }
                        />
                      ))}
                    </div>
                    <p className="text-gray-500 text-sm mt-1">{profile.totalReviews} reviews</p>
                  </div>
                  <div className="flex-1 space-y-2">
                    {[5, 4, 3, 2, 1].map((star) => (
                      <div key={star} className="flex items-center gap-2">
                        <span className="text-xs text-gray-500 w-4">{star}</span>
                        <Star size={12} className="text-amber-400 fill-amber-400" />
                        <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-amber-400 rounded-full"
                            style={{ width: star === 5 ? '80%' : star === 4 ? '15%' : '5%' }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Review List */}
                {profile.reviews.map((review) => (
                  <div key={review._id} className="p-4 border border-gray-100 rounded-xl">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-9 h-9 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-semibold text-sm">
                        {review.reviewer.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 text-sm">{review.reviewer.name}</p>
                        <p className="text-gray-400 text-xs">
                          {new Date(review.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="ml-auto flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            size={14}
                            className={star <= review.rating
                              ? 'text-amber-400 fill-amber-400'
                              : 'text-gray-200 fill-gray-200'
                            }
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">{review.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfilePage