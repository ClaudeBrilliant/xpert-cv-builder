import React, { useState, useContext, useRef, useEffect } from 'react';
import { Menu, X, Target, TrendingUp, BarChart3, Users, FileText, Award, Zap, User } from 'lucide-react';
import Modal from '../components/Modal';
import Login from '../components/Login.jsx';
import SignUp from '../components/SignUp.jsx';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext.jsx'; 
import { ProfileCard } from '../components/Cards.jsx';
function LandingPage({ initialModal }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user } = useContext(UserContext);
  const [showProfile, setShowProfile] = useState(false);
  const profileRef = useRef(null);

  const [openModal, setOpenModal] = useState(Boolean(initialModal));
  const [currentPage, setCurrentPage] = useState(initialModal || 'login'); // 'login' or 'signup'

  useEffect(() => {
    if (initialModal) {
      setCurrentPage(initialModal);
      setOpenModal(true);
    }
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfile(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };

  }, [initialModal]);

  const stats = [
    {
      icon: <Users className="w-5 h-5 sm:w-6 sm:h-6 text-blue-500" />,
      label: 'Active Users',
      value: '12K+',
      gradient: 'from-blue-500 to-indigo-600',
      bg: 'bg-gradient-to-r',
    },
    {
      icon: <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-green-500" />,
      label: 'Resumes Created',
      value: '45K+',
      gradient: 'from-green-500 to-teal-600',

    },
    {
      icon: <Award className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-500" />,
      label: 'AI Templates',
      value: '25+',
      gradient: 'from-yellow-500 to-orange-600',
    },
    {
      icon: <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-purple-500" />,
      label: 'Faster Creation',
      value: '5x',
      gradient: 'from-purple-500 to-pink-600',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex justify-between items-center h-16 sm:h-20">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 sm:w-8 sm:h-8 bg-blue-500 rounded transform rotate-45"></div>
              <span className="text-xl sm:text-2xl font-bold">
                <span className="text-gray-900">Pro</span>
                <span className="text-blue-500">Resume</span>
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-6 lg:space-x-10 relative">
              <a href="#create" className="text-sm lg:text-base text-gray-700 hover:text-gray-900 font-medium transition">Create Resume</a>
              <a href="#analyzer" className="text-sm lg:text-base text-gray-700 hover:text-gray-900 font-medium transition">Analyzer</a>
              <a href="#jobs" className="text-sm lg:text-base text-gray-700 hover:text-gray-900 font-medium transition">Apply Jobs</a>

              {user ? (
                <div className="relative" ref={profileRef}>
                  <button
                    onClick={() => setShowProfile((prev) => !prev)}
                    className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition"
                  >
                    <User className="w-5 h-5 text-gray-700" />
                    <span className="text-sm font-medium text-gray-700">
                      {user.name || user.email}
                    </span>
                  </button>

                  {showProfile && (
                    <div className="absolute right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg w-56 z-50">
                      <ProfileCard user={user} onLogout={logout} />
                    </div>
                  )}
                </div>
              ) : (
                <button
                  className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition text-sm lg:text-base font-medium"
                  onClick={() => {
                    setOpenModal(true);
                    setCurrentPage("login");
                  }}
                >
                  Login
                </button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-gray-700 p-2 hover:bg-gray-100 rounded-lg transition"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 absolute w-full shadow-lg left-0 right-0 z-40">
            <div className="px-4 sm:px-6 py-4 space-y-3">
              <a href="#create" className="block text-gray-700 hover:text-gray-900 font-medium py-2 transition" onClick={() => setMobileMenuOpen(false)}>Create Resume</a>
              <a href="#analyzer" className="block text-gray-700 hover:text-gray-900 font-medium py-2 transition" onClick={() => setMobileMenuOpen(false)}>Analyzer</a>
              <a href="#jobs" className="block text-gray-700 hover:text-gray-900 font-medium py-2 transition" onClick={() => setMobileMenuOpen(false)}>Apply Jobs</a>
              {!user && (
                <>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setOpenModal(true);
                      setCurrentPage('login');
                    }}
                    className="block text-gray-700 hover:text-gray-900 font-medium py-2 transition w-full text-left"
                  >
                    Sign In
                  </button>
                  <button
                    className="w-full px-6 py-3 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setOpenModal(true);
                      setCurrentPage('signup');
                    }}
                  >
                    Start Free
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-8 sm:py-12 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="relative order-2 lg:order-1">
              {/* Background decoration circles - hidden on mobile */}
              <div className="hidden lg:block absolute -left-20 top-0 w-96 h-96 border-2 border-gray-200 rounded-full opacity-30"></div>
              <div className="hidden lg:block absolute -left-10 top-10 w-80 h-80 border-2 border-gray-200 rounded-full opacity-40"></div>
              <div className="hidden lg:block absolute left-0 top-20 w-64 h-64 border-2 border-gray-200 rounded-full opacity-50"></div>

              <div className="relative z-10 text-center lg:text-left">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight mb-4 sm:mb-6">
                  Create a job-winning resume in minutes with XpertCv
                </h1>

                <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0">
                  By employing the best practices and innovative tech, ProResume boosts your chances of landing a better job – completely for free.
                </p>

                <button className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition text-base sm:text-lg shadow-lg shadow-blue-500/30">
                  Build Resume
                </button>
              </div>
            </div>

            {/* Right Content - Illustration */}
            <div className="relative order-1 lg:order-2">
              <div className="relative h-64 sm:h-80 lg:h-96 rounded-2xl bg-cover bg-center overflow-hidden" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&auto=format&fit=crop)' }}>
                {/* Floating cards */}
                <div className="absolute top-4 sm:top-8 right-4 sm:right-8 bg-white rounded-lg sm:rounded-xl shadow-lg p-3 sm:p-4 flex items-center space-x-2 sm:space-x-3 animate-float max-w-[200px] sm:max-w-none">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-indigo-900 rounded-full flex items-center justify-center flex-shrink-0">
                    <Target className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-gray-900 truncate">Accurate results</p>
                    <p className="text-xs text-gray-500 truncate">Work faster 200%</p>
                  </div>
                </div>

                <div className="absolute bottom-8 sm:bottom-12 right-4 sm:right-8 bg-white rounded-lg sm:rounded-xl shadow-lg p-3 sm:p-4 animate-float-delay max-w-[180px] sm:max-w-none">
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="w-6 h-6 sm:w-8 sm:h-8 bg-indigo-900 rounded-full flex items-center justify-center flex-shrink-0">
                      <BarChart3 className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-gray-900 truncate">Analytics</p>
                      <p className="text-xs text-gray-500 truncate">Real time report</p>
                    </div>
                  </div>
                  <div className="flex items-end space-x-1 h-12 sm:h-16">
                    <div className="w-4 sm:w-6 bg-gray-300 rounded-t" style={{ height: '40%' }}></div>
                    <div className="w-4 sm:w-6 bg-gray-300 rounded-t" style={{ height: '60%' }}></div>
                    <div className="w-4 sm:w-6 bg-gray-300 rounded-t" style={{ height: '45%' }}></div>
                    <div className="w-4 sm:w-6 bg-gray-300 rounded-t" style={{ height: '70%' }}></div>
                    <div className="w-4 sm:w-6 bg-blue-500 rounded-t" style={{ height: '90%' }}></div>
                  </div>
                </div>

                {/* Icons decoration */}
                <div className="absolute top-8 sm:top-12 left-8 sm:left-12 space-y-1 sm:space-y-2 hidden sm:block">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="flex space-x-1 sm:space-x-2">
                      {[...Array(3)].map((_, j) => (
                        <div key={j} className="w-6 h-6 sm:w-8 sm:h-8 bg-blue-400 rounded-lg opacity-70"></div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-8 sm:py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl shadow-sm p-4 sm:p-6 hover:shadow-md transition-all duration-300"
              >
                <div className="flex justify-center mb-2 sm:mb-3">{stat.icon}</div>
                <h3 className="text-xl sm:text-2xl font-semibold text-gray-900">{stat.value}</h3>
                <p className="text-xs sm:text-sm text-gray-500 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 px-4">Why Choose ProResume?</h2>
            <p className="text-lg sm:text-xl text-gray-600 px-4">Professional tools trusted by thousands</p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-blue-500 rounded-xl flex items-center justify-center mb-4 sm:mb-6">
                <Target className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">AI-Powered</h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Advanced AI technology that creates compelling content tailored to your industry and experience level.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-blue-500 rounded-xl flex items-center justify-center mb-4 sm:mb-6">
                <TrendingUp className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">ATS Optimized</h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Resumes formatted to pass Applicant Tracking Systems with intelligent keyword optimization.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-md transition sm:col-span-2 md:col-span-1">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-blue-500 rounded-xl flex items-center justify-center mb-4 sm:mb-6">
                <Users className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Expert Templates</h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Professional templates designed by career experts and recruiters for maximum impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-12 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">Ready to Build Your Future?</h2>
          <p className="text-lg sm:text-xl text-gray-600 mb-6 sm:mb-8">Join thousands of professionals who landed their dream jobs</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="w-full sm:w-auto px-8 sm:px-10 py-3 sm:py-4 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition text-base sm:text-lg shadow-lg shadow-blue-500/30" onClick={() => setOpenModal(true)}>
              Start Building
            </button>
            <button className="w-full sm:w-auto px-8 sm:px-10 py-3 sm:py-4 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition text-base sm:text-lg shadow-lg shadow-gray-300/30" onClick={() => setOpenModal(true)}>
              View Templates
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-8 sm:py-12 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-3 sm:mb-4">
            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-blue-500 rounded transform rotate-45"></div>
            <span className="text-lg sm:text-xl font-bold text-white">
              Pro<span className="text-blue-500">Resume</span>
            </span>
          </div>
          <p className="text-sm sm:text-base text-gray-400 mb-4 sm:mb-6">Build your future, one resume at a time</p>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-8 text-xs sm:text-sm text-gray-400 mb-6 sm:mb-8">
            <a href="#" className="hover:text-white transition">Privacy</a>
            <a href="#" className="hover:text-white transition">Terms</a>
            <a href="#" className="hover:text-white transition">Contact</a>
          </div>
          <p className="text-gray-600 text-xs sm:text-sm">© 2025 ProResume. All rights reserved.</p>
        </div>
      </footer>

      {/*Modal for signing and login*/}
      <Modal isOpen={openModal} onClose={() => {
        setOpenModal(false)
        setCurrentPage('login')
      }} hideHeader>
        <div>
          {currentPage === 'login' && <Login setCurrentPage={setCurrentPage} />}
          {currentPage === 'signup' && <SignUp setCurrentPage={setCurrentPage} />}
        </div>
      </Modal>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes float-delay {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-float-delay {
          animation: float-delay 3s ease-in-out infinite 1s;
        }
      `}</style>
    </div>
  );
}

export default LandingPage;