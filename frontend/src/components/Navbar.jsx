import React, { useState, useContext, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { UserCircle, Settings, LogOut, LayoutTemplate, Menu, X, ChevronDown } from "lucide-react";
import { UserContext } from '../context/UserContext.jsx';
import { ProfileCard } from './Cards'; // Import your ProfileCard

const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useContext(UserContext);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const getInitials = (name) => {
    if (!name) return "U";
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo / Title */}
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center rounded-xl overflow-hidden w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg">
              <LayoutTemplate size={24} className="text-white" />
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-800">
              My <span className="text-blue-600">Dashboard</span>
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-3">
            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-all duration-200 text-sm font-medium group"
            >
              <LayoutTemplate size={18} className="text-gray-500 group-hover:text-blue-600 transition-colors" />
              <span className="group-hover:text-blue-600">Home</span>
            </button>

            <button
              onClick={() => navigate("/settings")}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-all duration-200 text-sm font-medium group"
            >
              <Settings size={18} className="text-gray-500 group-hover:text-blue-600 transition-colors" />
              <span className="group-hover:text-blue-600">Settings</span>
            </button>

            <div className="h-6 w-px bg-gray-300 mx-2"></div>

            {/* Profile Dropdown with ProfileCard */}
            {user && (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-all duration-200 group"
                >
                  {user.profileImg ? (
                    <img
                      src={user.profileImg}
                      alt="Profile"
                      className="w-8 h-8 rounded-full object-cover border-2 border-gray-200"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-sm font-semibold">
                      {getInitials(user.name)}
                    </div>
                  )}
                  <span className="text-sm font-medium text-gray-700 group-hover:text-blue-600">
                    {user.name?.split(' ')[0] || "User"}
                  </span>
                  <ChevronDown 
                    size={16} 
                    className={`text-gray-500 transition-transform duration-200 ${isProfileOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {/* Dropdown with ProfileCard */}
                {isProfileOpen && (
                  <div className="absolute right-0 mt-2 z-50">
                    <ProfileCard />
                  </div>
                )}
              </div>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {isMobileMenuOpen ? (
              <X size={24} className="text-gray-700" />
            ) : (
              <Menu size={24} className="text-gray-700" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4 space-y-2">
            {/* Mobile Profile Card */}
            {user && (
              <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl p-4 mx-2 mb-4">
                <div className="flex items-center gap-3">
                  {user.profileImg ? (
                    <img
                      src={user.profileImg}
                      alt="Profile"
                      className="w-12 h-12 rounded-full object-cover border-2 border-white"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm border-2 border-white flex items-center justify-center text-white text-lg font-bold">
                      {getInitials(user.name)}
                    </div>
                  )}
                  <div className="flex-1 text-white">
                    <h3 className="font-semibold text-base">
                      {user.name ? user.name.charAt(0).toUpperCase() + user.name.slice(1) : "User"}
                    </h3>
                    <p className="text-xs text-white/80">{user.email || "email@example.com"}</p>
                  </div>
                </div>
              </div>
            )}

            <button
              onClick={() => {
                navigate("/");
                setIsMobileMenuOpen(false);
              }}
              className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors text-sm font-medium"
            >
              <LayoutTemplate size={20} className="text-gray-500" />
              <span>Home</span>
            </button>

            <button
              onClick={() => {
                navigate("/profile");
                setIsMobileMenuOpen(false);
              }}
              className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors text-sm font-medium"
            >
              <UserCircle size={20} className="text-gray-500" />
              <span>Profile</span>
            </button>

            <button
              onClick={() => {
                navigate("/settings");
                setIsMobileMenuOpen(false);
              }}
              className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors text-sm font-medium"
            >
              <Settings size={20} className="text-gray-500" />
              <span>Settings</span>
            </button>

            <div className="pt-2 border-t border-gray-200">
              <button
                onClick={() => {
                  handleLogout();
                  setIsMobileMenuOpen(false);
                }}
                className="flex items-center gap-3 w-full px-4 py-3 rounded-lg bg-red-500 hover:bg-red-600 text-white text-sm font-medium shadow-sm transition-colors"
              >
                <LogOut size={20} />
                <span>Logout</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;