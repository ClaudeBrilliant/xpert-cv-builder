import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext.jsx';
import { LogOut, Mail, Briefcase, MapPin, Calendar, Award, FileText, Trash2, TrendingUp } from 'lucide-react';

export const ProfileCard = () => {
  const navigate = useNavigate();
  const { user, logout } = useContext(UserContext);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getInitials = (name) => {
    if (!name) return "U";
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    user && (
      <div className="w-80 bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100 transform transition-all duration-300 hover:shadow-3xl">
        {/* Header section with gradient */}
        <div className="bg-blue-600 h-24 relative">
          {/* Decorative circles */}
          <div className="absolute top-4 right-4 w-20 h-20 bg-white/10 rounded-full blur-2xl"></div>
          <div className="absolute bottom-2 left-6 w-16 h-16 bg-white/10 rounded-full blur-xl"></div>

          {/* Profile Image */}
          {user.profileImg ? (
            <img
              src={user.profileImg}
              alt="Profile"
              className="w-20 h-20 rounded-full border-4 border-white shadow-lg absolute left-1/2 transform -translate-x-1/2 top-16 object-cover ring-2 ring-blue-100"
            />
          ) : (
            <div className="w-20 h-20 rounded-full border-4 border-white shadow-lg absolute left-1/2 transform -translate-x-1/2 top-16 bg-blue-500 items-center justify-center text-white text-2xl font-bold ring-2 ring-blue-100">
              {getInitials(user.name)}
            </div>
          )}
        </div>

        {/* User Info */}
        <div className="pt-14 pb-6 px-6">
          {/* Name */}
          <div className="text-center mb-4">
            <h2 className="text-xl font-bold text-gray-900 mb-1">
              {user.name ? user.name.charAt(0).toUpperCase() + user.name.slice(1) : "User"}
            </h2>
            <p className="text-sm text-blue-600 font-medium">
              {user.role || 'Member'}
            </p>
          </div>

          {/* Info Cards */}
          <div className="space-y-2 mb-5">
            <div className="flex items-center gap-3 p-2.5 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex items-center justify-center w-8 h-8 bg-blue-100 rounded-lg">
                <Briefcase size={16} className="text-blue-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 font-medium">Designation</p>
                <p className="text-sm text-gray-800 font-medium truncate">
                  {user.designation || 'Job Title'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-2.5 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex items-center justify-center w-8 h-8 bg-indigo-100 rounded-lg">
                <Mail size={16} className="text-indigo-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 font-medium">Email</p>
                <p className="text-sm text-gray-800 font-medium truncate">
                  {user.email || "email@example.com"}
                </p>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-3 gap-2 mb-5 p-3 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
            <div className="text-center">
              <p className="text-lg font-bold text-gray-900">12</p>
              <p className="text-xs text-gray-600">Posts</p>
            </div>
            <div className="text-center border-x border-blue-200">
              <p className="text-lg font-bold text-gray-900">48</p>
              <p className="text-xs text-gray-600">Followers</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-gray-900">32</p>
              <p className="text-xs text-gray-600">Following</p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-2">
            <button
              onClick={() => navigate('/dashboard')}
              className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-2.5 rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 text-sm font-semibold shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Dashboard
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center justify-center gap-2 bg-gray-100 text-gray-700 px-4 py-2.5 rounded-xl hover:bg-red-50 hover:text-red-600 transition-all duration-200 text-sm font-semibold border border-gray-200 hover:border-red-200"
            >
              <LogOut size={16} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    )
  );
};

const ResumeSummaryCard = ({ resume, onClick, onDelete }) => {
  const handleDelete = (e) => {
    e.stopPropagation();
    onDelete(resume);
  };

  const generateDesign = () => {
    const colors = [
      { bg: "from-purple-500 to-pink-500", ring: "ring-purple-200" },
      { bg: "from-blue-500 to-cyan-500", ring: "ring-blue-200" },
      { bg: "from-green-500 to-emerald-500", ring: "ring-green-200" },
      { bg: "from-orange-500 to-red-500", ring: "ring-orange-200" },
      { bg: "from-indigo-500 to-purple-500", ring: "ring-indigo-200" },
      { bg: "from-pink-500 to-rose-500", ring: "ring-pink-200" },
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  const designColor = generateDesign();
  const completion = resume.completion || 0;
  
  const getCompletionStatus = () => {
    if (completion >= 80) return { text: "Excellent", color: "text-green-600" };
    if (completion >= 60) return { text: "Good", color: "text-blue-600" };
    if (completion >= 40) return { text: "Fair", color: "text-yellow-600" };
    return { text: "Needs Work", color: "text-red-600" };
  };

  const status = getCompletionStatus();

  return (
    <div
      className="group relative overflow-hidden bg-white border border-gray-200 rounded-2xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 cursor-pointer"
      onClick={onClick}
    >
      {/* Gradient Header */}
      <div className={`h-24 sm:h-28 bg-gradient-to-br ${designColor.bg} relative`}>
        <div className="absolute inset-0 bg-black/10"></div>
        
        {/* Delete Button - Top Right */}
        <button
          className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-white/90 backdrop-blur-sm text-red-500 hover:text-white hover:bg-red-500 p-2 sm:p-2.5 rounded-xl transition-all duration-200 shadow-lg hover:scale-110 z-10"
          onClick={handleDelete}
          aria-label="Delete resume"
        >
          <Trash2 className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        {/* Completion Badge - Top Left */}
        <div className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl shadow-lg">
          <p className={`text-xs sm:text-sm font-bold ${status.color}`}>
            {completion}% Complete
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-4 sm:p-6 space-y-4">
        {/* Title & Icon */}
        <div className="flex items-start gap-3">
          <div className={`p-2.5 sm:p-3 bg-gradient-to-br ${designColor.bg} rounded-xl shadow-md flex-shrink-0`}>
            <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-base sm:text-lg font-bold text-gray-900 truncate">
              {resume.profileInfo?.fullName || resume.fullName || resume.title || "Untitled Resume"}
            </h3>
            <p className={`text-xs sm:text-sm font-medium mt-0.5 ${status.color}`}>
              {status.text}
            </p>
          </div>
        </div>

        {/* Date Info */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-gray-600">
            <Calendar className="w-4 h-4 flex-shrink-0" />
            <p className="text-xs sm:text-sm">
              Updated: {new Date(resume.updatedAt || resume.updated_at).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </p>
          </div>

          {resume.deletedAt && (
            <div className="flex items-center gap-2 text-red-500 bg-red-50 p-2 rounded-lg">
              <Trash2 className="w-4 h-4 flex-shrink-0" />
              <p className="text-xs sm:text-sm">
                Deleted: {new Date(resume.deletedAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
            </div>
          )}
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs sm:text-sm">
            <span className="text-gray-600 font-medium flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              Progress
            </span>
            <span className="font-bold text-gray-900">{completion}%</span>
          </div>
          
          <div className="relative w-full h-3 sm:h-4 bg-gray-100 rounded-full overflow-hidden shadow-inner">
            <div
              className={`h-full bg-gradient-to-r ${designColor.bg} rounded-full transition-all duration-500 ease-out relative overflow-hidden`}
              style={{ width: `${completion}%` }}
            >
              {/* Animated shine effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Hover Effect Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl"></div>
    </div>
  );
};

export default ResumeSummaryCard;
export { ResumeSummaryCard };