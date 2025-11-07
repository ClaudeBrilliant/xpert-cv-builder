import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext.jsx';
import { LogOut, User as UserIcon, Mail, Briefcase } from 'lucide-react';

export const ProfileCard = () => {
  const navigate = useNavigate();
  const { user, logout } = useContext(UserContext);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    user && (
      <div className="max-w-sm w-full mx-auto bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 sm:max-w-md md:max-w-lg">
        {/* Header section */}
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 h-32 sm:h-40 relative">
          <img
            src={user.profileImg || '/default-avatar.png'}
            alt="Profile"
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 border-white absolute left-1/2 transform -translate-x-1/2 top-16 sm:top-20 object-cover"
          />
        </div>

        {/* User Info */}
        <div className="pt-16 sm:pt-20 pb-6 px-6 text-center">
          <h2 className="text-lg sm:text-xl font-bold text-gray-800">
            {user.name ? user.name.charAt(0).toUpperCase() + user.name.slice(1) : ""}
          </h2>
          <p className="text-sm text-gray-500 mb-1 flex items-center justify-center gap-1">
            <Briefcase size={16} /> {user.designation || 'Job Title'}
          </p>
          <p className="text-sm text-gray-500 flex items-center justify-center gap-1">
            <Mail size={16} /> {user.email || ""}
          </p>

          {/* Buttons */}
          <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
            <button
              onClick={() => navigate('/dashboard')}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition text-sm sm:text-base"
            >
              Dashboard
            </button>
            <button
              onClick={handleLogout}
              className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 flex items-center justify-center gap-1 transition text-sm sm:text-base"
            >
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>
      </div>
    )
  );
};
