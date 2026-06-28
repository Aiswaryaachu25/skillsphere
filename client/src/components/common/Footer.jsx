import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">SS</span>
              </div>
              <span className="text-white font-bold text-lg">SkillSphere</span>
            </div>
            <p className="text-sm leading-relaxed">
              Connecting clients with talented freelancers in your local area and beyond.
            </p>
          </div>

          {/* For Clients */}
          <div>
            <h4 className="text-white font-semibold mb-4">For Clients</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/gigs" className="hover:text-white transition-colors">Post a Gig</Link></li>
              <li><Link to="/gigs?type=freelancers" className="hover:text-white transition-colors">Find Freelancers</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">How it Works</Link></li>
            </ul>
          </div>

          {/* For Freelancers */}
          <div>
            <h4 className="text-white font-semibold mb-4">For Freelancers</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/gigs" className="hover:text-white transition-colors">Browse Gigs</Link></li>
              <li><Link to="/register" className="hover:text-white transition-colors">Create Profile</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Skill Assessment</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <hr className="border-gray-800 my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm">© 2024 SkillSphere. All rights reserved.</p>
          <p className="text-sm">Built with ❤️ for the freelance community</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer